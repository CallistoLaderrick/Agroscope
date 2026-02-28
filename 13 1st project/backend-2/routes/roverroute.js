const express = require("express");
const router = express.Router();

// latestRoverData will be initialized below

// TEST ROUTE
router.get("/test", (req, res) => {
    res.json({ message: "The rover is working ✅" });
});

// POST DATA FROM ESP32 / POSTMAN
router.post("/data", (req, res) => {

    const { deviceId, soil, temperature, humidity } = req.body;

    // validation
    if (!deviceId || soil == null || temperature == null || humidity == null) {
        return res.status(400).json({
            status: "error",
            message: "Missing data"
        });
    }

    console.log("📡 Data received:");
    console.log("Device:", deviceId);
    console.log("Soil:", soil);
    console.log("Temperature:", temperature);
    console.log("Humidity:", humidity);

    let waterStatus;
    let reason;

    if (soil < 40) {
        waterStatus = "ON";
        reason = "Water level is below threshold";
    } else {
        waterStatus = "OFF";
        reason = "Water level is sufficient";
    }

    // SAVE DATA
    latestRoverData = {
        deviceId,
        soil,
        temperature,
        humidity,
        water: waterStatus,
        time: new Date().toLocaleString()
    };

    res.json({
        status: "Online",
        decision: waterStatus,
        reason: reason

    });
});

// Initial data
let latestRoverData = {
    deviceId: "SIM-001",
    soil: 45,
    temperature: 28,
    humidity: 60,
    water: "OFF",
    time: new Date().toLocaleString()
};

// ... existing code ...

// TOGGLE SOIL MOISTURE (FOR REMANIPULATION)
router.post("/toggle-soil", (req, res) => {
    const readings = [
        { soil: 85, temp: 24, hum: 75, status: "WET" },
        { soil: 55, temp: 27, hum: 65, status: "DAMP" },
        { soil: 15, temp: 32, hum: 45, status: "DRY" }
    ];

    // Find current state index or default to -1
    let currentIndex = readings.findIndex(r => Math.abs(r.soil - latestRoverData.soil) < 5);

    // Cycle to next reading (0 -> 1 -> 2 -> 0)
    const nextIndex = (currentIndex + 1) % readings.length;
    const nextReading = readings[nextIndex];

    latestRoverData = {
        ...latestRoverData,
        soil: nextReading.soil,
        temperature: nextReading.temp,
        humidity: nextReading.hum,
        water: nextReading.soil < 40 ? "ON" : "OFF",
        time: new Date().toLocaleString()
    };

    console.log(`🚜 Soil manipulated to: ${nextReading.status} (${nextReading.soil}%)`);

    res.json({
        status: "success",
        message: `Soil manipulated to ${nextReading.status}`,
        data: latestRoverData
    });
});
// GET LATEST DATA
router.get("/latest", (req, res) => {
    res.json({
        status: "success",
        data: latestRoverData
    });
});

module.exports = router;
