import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import generateOTP from "../utils/generateOTP.js";
import sendOTP from "../utils/sendOTP.js";
import OTP from "../models/Otp.js";

export const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: "User already exists"
            });

        }

        const otp = generateOTP();

        await OTP.deleteMany({ email });

        await OTP.create({

            email,
            otp

        });

        await sendOTP(email, otp);

        res.status(200).json({

            success: true,
            message: "OTP Sent Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


export const loginUser = async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password"
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({

        success: true,

        message: "Login Successful",

        token,

        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


export const verifyOtp = async (req, res) => {

    try {

        const { name, email, password, otp } = req.body;

        const otpRecord = await OTP.findOne({ email });

        if (!otpRecord) {

            return res.status(400).json({
                success: false,
                message: "OTP Expired or Not Found"
            });

        }


        if (otpRecord.otp !== otp) {

            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });

        }


        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: "User already exists"
            });

        }


        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({

            name,
            email,
            password: hashedPassword

        });

        await OTP.deleteOne({ email });

        res.status(201).json({

            success: true,
            message: "Registration Successful",
            user

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};




export const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const otp = generateOTP();

        await OTP.deleteMany({ email });

        await OTP.create({
            email,
            otp
        });

        await sendOTP(email, otp);

        res.status(200).json({
            success: true,
            message: "OTP Sent Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

export const resetPassword = async (req, res) => {

    try {

        const { email, otp, password } = req.body;

        const otpRecord = await OTP.findOne({ email });

        if (!otpRecord) {
            return res.status(400).json({
                success: false,
                message: "OTP Expired"
            });
        }

        if (otpRecord.otp !== otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.findOneAndUpdate(
            { email },
            {
                password: hashedPassword
            }
        );

        await OTP.deleteOne({ email });

        res.status(200).json({
            success: true,
            message: "Password Reset Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};