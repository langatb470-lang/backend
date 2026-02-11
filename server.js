const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Server is running!");
});

// Receive form data
app.post("/apply", (req, res) => {
    console.log("Form data received:", req.body);
    res.json({ message: "Application received!" });
});

// Start server on all network interfaces
const PORT = 5000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
