import { Router } from "express"
import { admin, protect } from "../middlewares/auth.middleware.js";
import { cancelBooking, bookEvent, confirmBooking,getMyBookings, sendBookingOTP } from "../controllers/booking.controller.js";

const router = Router()

router.get('/book/event', protect, bookEvent);
router.post('/verify-otp', protect, sendBookingOTP);
router.get('/my', protect, getMyBookings);
router.post('/events/:id/confirm', protect, admin, confirmBooking);
router.delete('/events/:id', protect, cancelBooking);

export const bookingRouter = router;