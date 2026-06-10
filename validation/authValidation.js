import Joi from 'joi';

// REGISTER SCHEMA
export const registerSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'string.empty': 'Name is required',
      'any.required': 'Name is required'
    }),

  email: Joi.string().email().lowercase().required().messages({
      'string.email': 'Please provide a valid email',
      'string.empty': 'Email is required',
      'any.required': 'Email is required'
    }),

  password: Joi.string().min(6).max(15).trim().required().messages({
      'string.min': 'Password must be at least 6 characters',
      'string.max': 'passowrd must not be more than 15 characters',
      'string.empty': 'Password is required',
      'any.required': 'Password is required'
    }),

  role: Joi.string().valid('customer', 'admin').default('customer').messages({
      'any.only': 'Role must be either customer or admin',
      'any.required': 'Password is required'
    }),
    address: Joi.object({
        street: Joi.string().trim().required().messages({
            'string.empty': 'Street cannot be empty',
            'any.required': 'Password is required'
        }),
        city: Joi.string().trim().required().messages({
            'string.empty': 'City cannot be empty',
            'any.required': 'Password is required'
        }),
        state: Joi.string().trim().required().messages({
            'string.empty': 'State cannot be empty',
            'any.required': 'Password is required'
        }),
        country: Joi.string().trim().required().messages({
            'string.empty': 'Country cannot be empty',
            'any.required': 'Password is required'
        })
    })
});


// LOGIN SCHEMA
export const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().required().messages({
      'string.email': 'Please provide a valid email',
      'string.empty': 'Email is required',
      'any.required': 'Email is required'
    }),

  password: Joi.string().trim().required().messages({
      'string.empty': 'Password is required',
      'any.required': 'Password is required'
    }),
});

//UPDATE USER 
 export const updateProfileSchema = Joi.object({
    name: Joi.string().trim().required().messages({
        'string.empty': 'Name is required',
        'any.required': 'Name is required'
    }),
    address: Joi.object({
        street: Joi.string().trim().required().messages({
            'string.empty': 'Street cannot be empty',
            'any.required': 'Password is required'
        }),
        city: Joi.string().trim().required().messages({
            'string.empty': 'City cannot be empty',
            'any.required': 'Password is required'
        }),
        state: Joi.string().trim().required().messages({
            'string.empty': 'State cannot be empty',
            'any.required': 'Password is required'
        }),
        country: Joi.string().trim().required().messages({
            'string.empty': 'Country cannot be empty',
            'any.required': 'Password is required'
        })
    })
 });

 //CHANGE PASSWORD
 export const changePasswordSchema = Joi.object({
    currentPassword: Joi.string().required().messages({
        'string.empty': 'Current password is required',
        'any.required': 'Current password is required'
    }),
    newPassword: Joi.string().min(6).max(15).trim().required().messages({
        'string.min': 'New password must be at least 6 characters long',
        'string.min':'New password must not be more than 15 characters',
        'string.empty': 'New password is required',
        'any.required': 'New password is required'
    })
});

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details.map(d => d.message)
    });
  }
  next();
};

export default validate;

