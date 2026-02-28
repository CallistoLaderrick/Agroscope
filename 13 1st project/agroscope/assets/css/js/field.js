console.log("Field Management Loaded");

// Animate zone progress bars
window.addEventListener("load", () => {
  document.querySelectorAll(".zone-card .progress-fill").forEach(bar => {
    const width = bar.style.width;
    bar.style.width = "0";
    setTimeout(() => {
      bar.style.width = width;
    }, 300);
  });
});

const irrigationToggle = document.getElementById("irrigationToggle");
const autoToggle = document.getElementById("autoToggle");
const startManual = document.getElementById("startManual");
const stopAll = document.getElementById("stopAll");
const systemStatus = document.getElementById("systemStatus");

// START MANUAL
startManual.addEventListener("click", () => {

  irrigationToggle.disabled = false;
  autoToggle.disabled = false;

  systemStatus.innerHTML =
    'System Status: <span style="color:#00ff8c;">MANUAL MODE</span>';
});

// STOP ALL
stopAll.addEventListener("click", () => {

  irrigationToggle.checked = false;
  autoToggle.checked = false;

  irrigationToggle.disabled = true;
  autoToggle.disabled = true;

  systemStatus.innerHTML =
    'System Status: <span style="color:#ff4d4d;">OFF</span>';
});