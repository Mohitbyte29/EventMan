import express from "express"

import { Router } from "express"
import { createBooking, deleteBooking, getAllBookings, getBookingById, updateBooking } from "../controllers/booking.controller.js";
import { admin, protect } from "../middlewares/auth.middleware.js";
import { cancelBooking, bookEvent, confirmBooking,getMyBookings, sendBookingOTP } from "../controllers/booking.controller.js";

const router = Router()

router.get('/', protect, bookEvent);
router.post('/verify-otp', protect, sendBookingOTP);
router.get('/my', protect, getMyBookings);
router.post('/:id/confirm', protect, admin, confirmBooking);
router.delete('/:id', protect, cancelBooking);

export const bookingRouter = router;