import nodemailer from 'nodemailer';
import dotenv from "dotenv"
dotenv.config()

    export const transporter = nodemailer.createTransport({
        service: 'gmail',
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    })

    export const sendBookingEmail = async(userEmail, userName, eventTitle) => {
        try{
            const mailOptions = {
                from: process.env.SMTP_USER,
                to: userEmail,
                subject: `Event Booking Confirmation ${eventTitle}`,
                html: `<p>Dear ${userName},</p>
                       <p>Your booking for the event <strong>${eventTitle}</strong> has been confirmed!</p>
                       <p>Thank you for using our service.</p>`
            }
            await transporter.sendMail(mailOptions);
            console.log(`Booking confirmation email sent to ${userEmail}`);
        } catch (error) {
            console.error(`Error sending booking confirmation email to ${userEmail}:`, error);
        }
    };

    export const sendOTPEmail = async (userEmail, otp, type) => {
        try{
            const title = type === 'account_verification' ? 'Your OTP for Email Verification' : 'Your OTP for Password Reset';
            const msg = type === 'account_verification' ? 'Please use the following OTP to verify your new EventMan account' : 'Please use the following OTP to verify and confirm your event booking';
            const mailOptions = {
                from: process.env.SMTP_USER,
                to: userEmail,
                subject: title,
                html: `<p>${msg}</p>
                       <p>Your OTP is: <strong>${otp}</strong></p>`
                    };
                    await transporter.sendMail(mailOptions);
                    console.log(`OTP email sent to ${userEmail}`);
        }
     catch (error) {
        console.error(`Error sending OTP email to ${userEmail}:`, error);
    }
    };
    