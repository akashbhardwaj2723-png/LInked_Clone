
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";

import postRoutes from "./routes/post.route.js";
import userRoute from "./routes/user.route.js";

dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// image path
app.use("/uplodes",express.static("uplodes"));



// Routes
app.use( postRoutes);
app.use(userRoute)

// Home route
app.get("/", (req, res) => {
    res.redirect("https://l-inked-clone.vercel.app/");
});

// // Home route
// app.get("/", (req, res) => {
//     res.status(200).send("Server Started Successfully!");
// });

const Port = process.env.Port || 3000;
const mongo_url = process.env.Mongo_Url;

const start = async () => {
    app.listen(Port, () => {
        console.log(`Server Started Successfully Port Number: ${Port}`);
    });

    try {
        await mongoose.connect(mongo_url);
        console.log("MongoDB Connected!");
    } catch (error) {
        console.log("Database Connection Error:", error.message);
    }
};

start();
