// server.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./Config/db.js";
import AdminRouter from './Router/AdminRouter.js'

const app = express();

/* ===== BASIC CONFIG ===== */
const PORT = process.env.PORT || 5000;


/* CONNECT DATABASE */
connectDB();

/* ===== MIDDLEWARE ===== */
app.use(cors());
app.use(express.json());

/* ===== TEST ROUTE ===== */
app.use("/api", AdminRouter )

/* ===== START SERVER ===== */
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
