
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const itemRoutes = require("./routes/itemRoutes");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/items", itemRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("Welcome to findIT API!");
});

// Server and MongoDB connection
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        console.log("Attempting MongoDB connection...");
        console.log("MongoDB URI loaded:", !!process.env.MONGO_URI);

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`findIT server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

startServer();
