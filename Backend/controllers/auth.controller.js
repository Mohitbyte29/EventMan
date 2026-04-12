import { User } from "../models/user.model.js";
import argon from "argon2"
import { sendOTPEmail } from "../utils/email.js";
import { OTP } from "../models/otp.model.js";
import jwt from "jsonwebtoken";

export const generateToken = (id, role) => {
    return jwt.sign({id, role}, process.env.JWT_SECRET, {expiresIn: '7d'})
}

export const registerUser = async(req, res) => {
    const {name, email, password} = req.body;
    const userEmail = await User.findOne({email});
    try{
        if(userEmail){
            return res.status(409).json({success: false, message: "User already Exists!"})
        }
        if(!name || !email || !password){
            return res.status(401).json({success: false, message: "All fields required"});
        }
        const hashedPassword = await argon.hash(password, 10);
        const user = await User.create({name, email, password: hashedPassword, role: 'user', isVerified: false});

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        console.log(`OTP for ${email}: ${otp}`);
        await OTP.create({email, otp, action: 'email_verification'});
        await sendOTPEmail(email, otp, 'account_verification');
        
        res.status(201).json({success: true, message: "User Registered Successfully! Please verify your email to activate your account.",
            email: user.email
        })
    }
    catch(err){
        console.log(err);
        res.status(500)
        .json({message: "Internal Server Error",
            success: false
        })
    }
}

export const loginUser = async(req, res) => {
    const {email, password} = req.body;
    try{
        if(!email || !password){
            return res.status(401).json({success: false, message: "All fields required"});
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({success: false, message: "User not found!"})
        }
        const isPasswordValid = await argon.verify(user.password, password);
        if(!isPasswordValid){
            return res.status(401).json({success: false, message: "Invalid Credentials!"})
        }
        if(!user.isVerified && user.role !== 'admin'){
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            await OTP.deleteMany({email, action: 'email_verification'});
            await OTP.create({email, otp, action: 'email_verification'});
            await sendOTPEmail(email, otp, 'account_verification');
            // return res.status(403).json({success: false, message: "Please verify your email to activate your account."})
            return res.status(200).json({success: true, message: "Login Successful!", user: {id: user._id, name: user.name, email: user.email, role: user.role}})
        }

        res.json({
            message: "Login Successful!",
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role)
        })
    }
    catch(err){
        res.status(500)
        .json({message: "Internal Server Error",
            success: false
        })
    }
}

export const verifyOtp = async(req, res) => {
    const {email, otp} = req.body;
    const otpRecord = await OTP.findOne({email, otp, action: 'email_verification'});
    try{
        if(!otpRecord){
            return res.status(400).json({success: false, message: "Invalid OTP or expired OTP!"})
        }

        await User.findOneAndUpdate({email}, {isVerified: true});
        await OTP.deleteMany({email, action: 'email_verification'});
        res.status(200).json({success: true, message: "Email verified successfully! You can now login to your account."})
    }
    catch(err){
        res.status(500)
        .json({message: "Internal Server Error",
            success: false
        })
    }
}