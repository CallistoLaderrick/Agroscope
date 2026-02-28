// Dashboard initialization
console.log("Dashboard Loaded");

function updateDashboard() {
  // Fetch Soil data from Rover API
  fetch("/api/rover/latest")
    .then(res => res.json())
    .then(response => {
      if (response.status === "success") {
        const data = response.data;

        // Update Soil specifically
        if (document.getElementById("soil")) {
          document.getElementById("soil").innerText = data.soil || "0";
        }

        const soilBar = document.getElementById("soilprogress");
        if (soilBar) {
          soilBar.style.width = (data.soil || 0) + "%";
        }

        // Update Toggle Switch appearance based on data
        const soilToggle = document.getElementById("soilToggle");
        const soilStatus = document.getElementById("soilStatus");
        if (soilToggle && soilStatus) {
          let statusText = "Wet";
          if (data.soil < 40) statusText = "Dry";
          else if (data.soil < 70) statusText = "Damp";

          soilToggle.checked = data.soil < 40; // Only check slider for Dry state
          soilStatus.innerText = statusText;
        }
      }
    })
    .catch(err => console.error("ROVER FETCH ERROR:", err));

  // Fetch Weather data from API
  fetch("/api/weather")
    .then(res => res.json())
    .then(data => {
      // Update Temperature Card
      if (document.getElementById("temp")) {
        document.getElementById("temp").innerText = data.temperature || "--";
      }
      const tempBar = document.getElementById("temppercentage");
      if (tempBar) {
        const tempPercent = Math.min(100, Math.max(0, (data.temperature / 50) * 100));
        tempBar.style.width = tempPercent + "%";
      }

      // Update Humidity Card
      if (document.getElementById("humidity")) {
        document.getElementById("humidity").innerText = data.humidity || "--";
      }
      const humidityBar = document.getElementById("humiditypercentage");
      if (humidityBar) {
        humidityBar.style.width = (data.humidity || 0) + "%";
      }

      // Update Forecast/High if exists
      if (document.getElementById("todayHigh")) {
        document.getElementById("todayHigh").innerText = (data.temperature || "--") + "°C";
      }
    })
    .catch(err => console.error("WEATHER FETCH ERROR:", err));
}

window.addEventListener("DOMContentLoaded", function () {

  // Initial load
  updateDashboard();

  // Auto refresh every 5 minutes
  setInterval(updateDashboard, 5 * 60 * 1000);

  // Toggle switch logic
  const toggleBtn = document.getElementById("soilToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("change", () => {
      fetch("/api/rover/toggle-soil", { method: "POST" })
        .then(res => res.json())
        .then(response => {
          console.log("STATE CHANGED:", response.message);
          updateDashboard();
        })
        .catch(err => console.error("TOGGLE ERROR:", err));
    });
  }
});

// KEEP FORECAST UNTOUCHED AS PER USER REQUEST
fetch("api/weather/forecast")
  .then(res => res.json())
  .then(data => {

    const days = data.daily.time;
    const maxTemp = data.daily.temperature_2m_max;
    const minTemp = data.daily.temperature_2m_min;

    let forecastHtml = "";

    for (let i = 0; i < days.length; i++) {
      forecastHtml += `
        <div class="forecast-day">
          <h4>${days[i]}</h4><br>
          <p>${maxTemp[i]}°C </p>
          <p>${minTemp[i]}°C</p>
        </div>
      `;
    }

    document.getElementById("forecast").innerHTML = forecastHtml;
    console.log("FORECAST RESPONSE:", data);
  })
  .catch(err => console.error("FORECAST ERROR:", err));
