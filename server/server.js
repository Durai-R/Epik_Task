import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);
app.use(express.json());

// Database
connectDB();

// Routes
app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
  res.send("Epik Student Management API is running...");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Epik server running on http://localhost:${PORT}`);
});
