import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [password, setPassword] = useState("");
    const [showOtpBox, setShowOtpBox] = useState(false);
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
    const sendOtp = async () => {

        const response = await fetch(
            `${API_URL}/api/auth/forgot-password`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email
                })
            }
        );

        const data = await response.json();

        alert(data.message);

        if (data.success) {
            setShowOtpBox(true);
        }

    };

    const resetPassword = async () => {

        const response = await fetch(
            `${API_URL}/api/auth/reset-password`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    otp,
                    password
                })
            }
        );

        const data = await response.json();

        alert(data.message);

        if (data.success) {
            navigate("/login");
        }

    };

    return (

        <div className="flex justify-center items-center h-screen bg-gray-100">

            <div className="bg-white p-8 rounded-lg shadow-lg w-96">

                <h1 className="text-3xl font-bold text-center mb-6">
                    Forgot Password
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    className="border w-full p-2 mb-4 rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    className="bg-blue-600 text-white w-full p-2 rounded"
                    onClick={sendOtp}
                >
                    Send OTP
                </button>

                {showOtpBox && (

                    <>

                        <input
                            type="text"
                            placeholder="Enter OTP"
                            className="border w-full p-2 mt-5 rounded"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}/>

                        <input
                            type="password"
                            placeholder="Enter New Password"
                            className="border w-full p-2 mt-4 rounded"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}/>

                        <button
                            className="bg-green-600 text-white w-full p-2 mt-5 rounded"
                            onClick={resetPassword}
                        >
                            Reset Password
                        </button>

                    </>

                )}

            </div>

        </div>

    );

}

export default ForgotPassword;