import Cart from '../models/cartModel.js';
import Product from '../models/productModel.js';



// GET LOGGED IN USER'S CART
export const getCart = async (req, res) => {
  try {
    
    const cart = await Cart.findOne({ user: req.user.id })
      .populate('items.product', 'name price images stock'); 

    
    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Cart is empty",
        data: {
          items: [],
          totalAmount: 0
        }
      });
    }

    return res.status(200).json({
      success: true,
      data: cart
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while fetching cart"
    });
  }
};



// ADDING A PRODUCT TO CART
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // checking if the product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    //checking if product is out of stock
    if (product.stock === 0) {
      return res.status(400).json({
       success: false,
      message: 'Product is out of stock'
     })
   }

    // checking if i have the product in stock
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} items left in stock`
      });
    }

    //finding the logged in user's cart or create one if it does'nt exist
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: [],
        totalAmount: 0
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product: productId,
        name: product.name,     
        price: product.price,    
        image: product.images[0], 
        quantity
      });
    }

    cart.totalAmount = cart.items.reduce(
      (total, item) => total + item.price * item.quantity, 0
    );

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      data: cart
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while adding product to cart"
    });
  }
};


// UPDATE ITEM QUANTITY IN CART
export const updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    // finding the logged in user's cart
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    // finding the item inside the cart
    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart"
      });
    }

    // check if product has enough stock
    const product = await Product.findById(item.product);
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} items left in stock`
      });
    }

    // update the quantity
    item.quantity = quantity;

    // recalculate total amount
    cart.totalAmount = cart.items.reduce(
      (total, item) => total + item.price * item.quantity, 0
    );

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      data: cart
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while updating cart"
    });
  }
};


// DELETE ITEM FROM CART
export const removeCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;

    // find the logged in user's cart
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    // check if item exists in cart
    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart"
      });
    }

    // remove the item from the cart
    item.deleteOne();

    // recalculate total amount after removing item
    cart.totalAmount = cart.items.reduce(
      (total, item) => total + item.price * item.quantity, 0
    );

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Item removed from cart successfully",
      data: cart
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while removing item from cart"
    });
  }
};


// DELETE CART
export const clearCart = async (req, res) => {
  try {
    // find the logged in user's cart
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    // empty the items array and reset total amount
    cart.items = [];
    cart.totalAmount = 0;

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      data: {
        items: [],
        totalAmount: 0
      }
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occurred while clearing cart"
    });
  }
};