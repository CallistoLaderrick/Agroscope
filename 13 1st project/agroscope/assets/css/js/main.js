// Auto active nav link
document.querySelectorAll(".nav-link").forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

// Fade-in animation on load
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card").forEach((card, i) => {
    card.style.animationDelay = `${i * 0.1}s`;
    card.classList.add("fade-in");
  });
});

{
  const updateMetrics = (data) => {
    // Update text values
    document.getElementById("soil").innerText = data.soil;
    document.getElementById("temp").innerText = data.temperature;
    document.getElementById("humidity").innerText = data.humidity;

    // Calculate percentages (ensuring they are numbers)
    const soilPercentage = parseFloat(data.soil) || 0;
    const tempPercentage = Math.min(100, Math.max(0, (parseFloat(data.temperature) / 50) * 100)) || 0;
    const humidityPercentage = parseFloat(data.humidity) || 0;

    // Animate progress bars
    const soilBar = document.getElementById("soilprogress");
    const tempBar = document.getElementById("temppercentage");
    const humidityBar = document.getElementById("humiditypercentage");

    if (soilBar) soilBar.style.width = soilPercentage + "%";
    if (tempBar) tempBar.style.width = tempPercentage + "%";
    if (humidityBar) humidityBar.style.width = humidityPercentage + "%";
  };

  const fetchData = () => {
    console.log("Fetching from:", window.location.origin + "/api/rover/latest");
    fetch("/api/rover/latest")
      .then(res => {
        console.log("Response status:", res.status);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(response => {
        console.log("SERVER RESPONSE:", response);
        if (response.status === "success" && response.data) {
          updateMetrics(response.data);
        } else {
          console.warn("No data yet or unsuccessful response:", response.message);
          // Set defaults if no data
          document.querySelectorAll('.metric h2 span').forEach(span => {
            if (!span.innerText || span.innerText === "") span.innerText = "--";
          });
        }
      })
      .catch(err => {
        console.error("FETCH ERROR:", err);
        // Alert for debugging (only for troubleshooting)
        // alert("Fetch failed! Check console for details.");
      });
  };

  console.log("AgriSense Dashboard Script Initialized");

  // Initial fetch
  fetchData();

  // Refresh data every 5 seconds
  setInterval(fetchData, 5000);
}

function loadForecast() {

  const lat = 11.0168;   // Coimbatore
  const lon = 76.9558;

  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max&timezone=auto`)
    .then(res => res.json())
    .then(data => {

      // ✅ Set Today's High
      const todayHigh = Math.round(data.daily.temperature_2m_max[0]);
      document.getElementById("todayHigh").innerText = todayHigh + "°C";

      // (Optional) Update 7-day forecast cards too
      const container = document.getElementById("forecastContainer");
      if (!container) return;

      container.innerHTML = "";

      const days = data.daily.time;
      const temps = data.daily.temperature_2m_max;

      for (let i = 0; i < 7; i++) {
        const date = new Date(days[i]);
        const dayName = date.toLocaleDateString("en-US", { weekday: "short" });

        const div = document.createElement("div");
        div.className = "day";
        div.innerHTML = `
          ${dayName}<br>
          ${Math.round(temps[i])}°C
        `;

        container.appendChild(div);
      }

    })
    .catch(err => {
      console.error("Weather error:", err);
    });
}

loadForecast();