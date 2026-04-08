import sendOTPEmail from "../utils/sendOTPMail.js";
import OTP from "../models/otp.model.js";
import Event from "../models/event.model.js";
import { Booking } from "../models/booking.model.js";
import { sendBookingEmail } from "../utils/email.js";

export const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendBookingOTP = async (req, res) => {
    const otp = generateOTP();
    await OTP.findOneAndDelete({
        email: req.user.email, otp, action: 'event-booking'
    })
    await OTP.create({
        email: req.user.email,
        otp,
        action: 'event-booking'
    });
    await sendOTPEmail(req.user.email, otp);
    res.json({ message: "OTP sent to email" });
};

export const bookEvent = async (req, res) => {
    try {
        const { eventId } = req.body;
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ success: false, message: "Event not found" });
        }
        if (event.totalSeats <= 0) {
            return res.status(400).json({ success: false, message: "No seats available" });
        }
        // Create a booking record (not implemented here)
        // Decrease available seats
        if(existingBooking) {
            return res.status(400).json({ success: false, message: "You have already booked this event" });
        }
        const booking = await Booking.create({
            user: req.user._id,
            event: eventId,
            status: 'pending',
            paymentStatus: 'non_paid',
            amount: event.ticketPrice,
        });

        await OTP.deleteMany({email: req.user.email, action: 'event-booking'});
        res.status(201).json({ success: true, message: "Booking initiated. Please verify OTP sent to your email." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const confirmBooking = async (req, res) => {
    try {
        const paymentStatus = req.body.paymentStatus;
        if(!['paid', 'non_paid'].includes(paymentStatus)){
            return res.status(400).json({ success: false, message: "Invalid payment status" });
        }
        const bookingId = req.params.id;
        const booking = await Booking.findById(bookingId).populate('event');
        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }
        if(booking.status === 'confirmed'){
            return res.status(400).json({ success: false, message: "Booking is already confirmed" });
        }
        const event = await Event.findById(booking.event._id);
        if (event.totalSeats <= 0) {
            return res.status(400).json({ success: false, message: "No seats available" });
        }
        
        booking.status = 'confirmed';
        if(paymentStatus){
            booking.paymentStatus = paymentStatus;
        }
        await booking.save();
        // Send confirmation email (not implemented here)
        event.totalSeats -= 1;
        await event.save();
        await sendBookingEmail(booking.user.email, booking.user.name, event.title);
        res.status(200).json({ success: true, message: "Booking confirmed successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('event');
        res.status(200).json({ success: true, bookings });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const cancelBooking = async (req, res) => {
    try {
        const bookingId = req.params.id;
        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }
        if (booking.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }
        if (booking.status === 'confirmed') {
            const event = await Event.findById(booking.event);
            event.totalSeats += 1;
            await event.save();
            return res.status(400).json({ success: false, message: "Booking is already confirmed" });
        }
       await booking.remove();
        
        res.status(200).json({ success: true, message: "Booking cancelled successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};                