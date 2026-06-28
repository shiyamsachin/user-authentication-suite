const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log("Request Body:", req.body);
    next();
});

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("🚀 User Authentication Server is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});