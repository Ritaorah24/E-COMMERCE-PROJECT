import express from 'express';
import { 
  placeOrder,
  getUserOrders,
  getSingleOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import validate, { placeOrderSchema, updateOrderStatusSchema } from '../validation/orderValidation.js';
import authMiddleware, { customerOnly, adminOnly } from '../middleware/authMiddleware.js';

const orderRoutes = express.Router();

// ✅ SPECIFIC ROUTES FIRST
orderRoutes.post('/placeorder', authMiddleware, customerOnly, validate(placeOrderSchema), placeOrder);
orderRoutes.get('/userorder', authMiddleware, customerOnly, getUserOrders);
orderRoutes.get('/allorders', authMiddleware, adminOnly, getAllOrders);                                    // ✅ moved up
orderRoutes.patch('/allorders/:id/status', authMiddleware, adminOnly, validate(updateOrderStatusSchema), updateOrderStatus); // ✅ fixed

// ✅ DYNAMIC ROUTES LAST
orderRoutes.get('/:id', authMiddleware, customerOnly, getSingleOrder);      // ✅ moved down
orderRoutes.patch('/:id/cancel', authMiddleware, customerOnly, cancelOrder); // ✅ moved down

export default orderRoutes;