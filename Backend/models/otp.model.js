import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
    email : {
        type: String,
        required: true,
    },
    otp : {
        type: Number,
        required: true,
    },
    action: {
        type: String,
        enum: ['email_verification', 'event_booking'],
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 300 // OTP will expire after 5 minutes (300 seconds)
    },
},
    {timestamps: true})

export const OTP = mongoose.model("OTP", otpSchema);