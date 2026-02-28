const express = require("express");
const cors = require("cors");
const path = require("path");
const axios = require("axios");

const roverRoutes = require("./routes/roverroute"); // ⚠ make sure filename matches EXACTLY

const app = express();

console.log("SERVER FILE IS RUNNING ✅");

app.use(cors());
app.use(express.json());

/* =========================
   TEST ROUTE (for debugging)
========================= */
app.get("/test-route", (req, res) => {
    res.send("Test route working ✅");
});

/* =========================
   WEATHER API ROUTE
========================= */



app.get("/api/weather", async (req, res) => {
    try {
        // Ramanathapuram, Coimbatore coordinates: lat=10.9975, lon=76.9916
        const response = await axios.get(
            `https://api.open-meteo.com/v1/forecast?latitude=10.9975&longitude=76.9916&current_weather=true&hourly=relative_humidity_2m`
        );

        const current = response.data.current_weather;
        const humidity = response.data.hourly.relative_humidity_2m[0]; // Simplified: taking first hourly value

        res.json({
            temperature: current.temperature,
            humidity: humidity,
            time: current.time
        });

    } catch (error) {
        console.log("WEATHER ERROR:", error.message);
        res.status(500).json({ error: "Failed to fetch weather" });
    }
});

/* =========================
   ROVER ROUTES
========================= */
app.use("/api/rover", roverRoutes);

/* =========================
   STATIC FRONTEND (MUST BE LAST)
========================= */
app.use(express.static(path.join(__dirname, "../agroscope")));

/* =========================
   START SERVER
========================= */
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});