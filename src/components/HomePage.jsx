import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();



    const handleLogout = () => {

    // Remove JWT Token
    localStorage.removeItem("token");

    // Redirect to Login Page
    navigate("/login");

    };

    return (
<div className="relative flex items-center justify-center mb-8">

  <h1 className="text-3xl font-bold text-gray-800">
    Home Page
  </h1>

  <button
    onClick={handleLogout}
    className="absolute right-20 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold transition mt-7"
  >
    Logout
  </button>

</div>
    );

}

export default HomePage;