import { Routes, Route } from "react-router-dom";

import Signup from "./components/Signup";
import Login from "./components/Login";
import HomePage from "./components/HomePage";
import ForgotPassword from "./components/ForgotPassword";

function App() {

    const isLoggedIn = false;

    return (

        <Routes>

            <Route
                path="/"
                element={isLoggedIn ? <HomePage /> : <Signup />}
            />

            <Route path="/signup" element={<Signup />} />

            <Route path="/login" element={<Login />} />

            <Route path="/home" element={<HomePage />} />

            <Route path="/forgot-password" element={<ForgotPassword />} />

        </Routes>

    );

}

export default App;