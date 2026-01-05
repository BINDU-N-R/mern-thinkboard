import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

// const express = require("express");

const app = express();
const PORT = process.env.PORT || 5001

// middleware
app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(express.json());  // this middleware is used to parse JSON request bodies
app.use(rateLimiter);

// // our simple logging custom middleware
// app.use((req, res, next) => {
//     console.log(`Request method: ${req.method}, Request URL: ${req.url}`);
//     next();
//  })

app.use('/api/notes',notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT);
    });
});
