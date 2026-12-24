const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const connectDB = require("./config/db");
const eventRoutes = require("./routes/event.routes");
const registrationRoutes = require("./routes/registration.routes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);

// Serve React frontend
app.use(express.static(path.join(__dirname, "../frontend/dist")));

// Handle frontend routes
app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api/")) {
        return res.sendFile(
            path.join(__dirname, "../frontend/dist/index.html")
        );
    }
    next();
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});