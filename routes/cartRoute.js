import express from 'express';
import {getCart,addToCart,updateCartItem,removeCartItem,clearCart}  from '../controllers/cartController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import validate,{ addToCartSchema,updateCartSchema } from '../validation/cartValidation.js';
 

const cartRoutes = express.Router();


cartRoutes.get('/currentCart',authMiddleware,getCart);
cartRoutes.post('/add', authMiddleware, validate(addToCartSchema),addToCart);
cartRoutes.patch('/update/:itemId', authMiddleware, validate(updateCartSchema), updateCartItem);
cartRoutes.delete('/remove/:itemId', authMiddleware, removeCartItem);
cartRoutes.delete('/clear', authMiddleware, clearCart);

export default cartRoutes;