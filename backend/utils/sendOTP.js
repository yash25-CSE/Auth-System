import transporter from "../config/mailConfig.js";

const sendOTP = async (email, otp) => {

    try {

        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: email,

            subject: "OTP Verification",

            html: `
                <h2>Email Verification</h2>
                <p>Your OTP is:</p>
                <h1>${otp}</h1>
                <p>This OTP is valid for 5 minutes.</p>
            `

        });

        console.log("Email Sent Successfully");

    } catch (error) {

        console.log(error);

    }

};

export default sendOTP;