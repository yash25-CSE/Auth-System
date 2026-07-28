import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

const app = express();

app.use(express.json());

dotenv.config();

connectDB();

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL,
];

app.use(cors({
    origin: true,
    credentials: true
}));





app.get("/", (req, res) => {
  res.send("Server Running");
});

import authRoutes from "./routes/authRoutes.js";

app.use("/api/auth",authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});