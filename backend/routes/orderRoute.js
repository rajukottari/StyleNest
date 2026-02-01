import express from "express"
import { allOrders, placeOrder, updateStatus, userOrders,placeOrderStripe,verifyStripe } from "../controllers/orderController.js"
import adminAuth from "../middleware/adminAuth.js"
import authUser from "../middleware/auth.js"

const orderRouter = express.Router()

// For admin
orderRouter.post('/list', adminAuth, allOrders)
orderRouter.post('/status', adminAuth, updateStatus)

// For Payment (since you removed Stripe, remove this route)
orderRouter.post('/place', authUser, placeOrder)
orderRouter.post("/stripe", authUser, placeOrderStripe);
// orderRouter.post('/stripe', authUser, placeOrderStripe) // REMOVE this line

// For user
orderRouter.post('/userorders', authUser, userOrders)

orderRouter.post("/verifystripe", authUser, verifyStripe);

export default orderRouter
