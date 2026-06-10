import User from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import generateToken from '../utils/generateToken.js';


//REGISTER USER
export const regUser = async (req, res) => {
  try {
    const { name, email, password, address } = req.body; 
     if(!name || !email || !password || !address) {
        res.status(400).json({
            success: false,
            message: "Enter all required fields",
        })
    }
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: `User with email ${email} already exists`,
      });
    }

    // create new user
    const newUser = new User({
      name,
      email,
      password,
      address
    });

    await newUser.save();

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
    });

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success: false,
      message: "Error occurred while registering user",
    });
  }
};


//LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(409).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const correctPassword = await bcrypt.compare(password, existingUser.password);
    if (!correctPassword) {
      return res.status(401).json({ 
        success: false,
        message: "Invalid email or password"
      });
    }

    // generate token
    const payload = {
      id: existingUser._id,
      email: existingUser.email,
      role: existingUser.role  
    };

    const token = await generateToken(payload, '1h');

    return res.status(200).json({
      success: true,  
      message: "Logged in successfully",
      token
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong, try again later"
    });
  }
};


// GET CURRENT USER PROFILE
export const getProfile = async (req, res) => {
  try {
    // req.user is already attached by authMiddleware
    const user = await User.findById(req.user.id).select('-password');

    return res.status(200).json({
      success: true,
      data: user
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while fetching profile"
    });
  }
};


// UPDATE PROFILE (name and address)
export const updateProfile = async (req, res) => {
  try {
    const { name, address } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name, address },
      { new: true } 
    ).select('-password');

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while updating profile"
    });
  }
};


// CHANGE PASSWORD
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect"
      });
    }

    // update password 
    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully"
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while changing password"
    });
  }
};
