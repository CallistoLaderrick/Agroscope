// SOIL MOISTURE CHART
new Chart(document.getElementById("soilChart"), {
  type: "line",
  data: {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [
      {
        label: "Actual",
        data: [65,70,62,72,68,66,71],
        borderColor: "#22c55e",
        tension: 0.4
      },
      {
        label: "Optimal",
        data: [70,72,71,73,72,71,73],
        borderColor: "#94a3b8",
        borderDash: [5,5],
        tension: 0.4
      }
    ]
  },
  options: {
    responsive: true,
    animation: {
      duration: 1200
    }
  }
});

// YIELD BAR CHART
new Chart(document.getElementById("yieldChart"), {
  type: "bar",
  data: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun"],
    datasets: [
      {
        label: "Actual",
        data: [4.5,4.8,5.2,5.5,5.8,6],
        backgroundColor: "#22c55e"
      },
      {
        label: "Target",
        data: [5,5,5,5,5,5],
        backgroundColor: "#475569"
      }
    ]
  },
  options: {
    animation: {
      duration: 1200
    }
  }
});

// WATER USAGE
new Chart(document.getElementById("waterChart"), {
  type: "line",
  data: {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [
      {
        label: "Usage (L)",
        data: [450, 480, 420, 500, 440, 410, 430],
        tension: 0.5,
        borderColor: "#06b6d4",
        yAxisID: "y"
        
      },
      {
        label: "Efficiency %",
        data: [80, 78, 85, 76, 83, 88, 86],
        tension:0.5,
        borderColor: "#8b5cf6",
        yAxisID: "y1"
      }
    ]
  },
  options: {
    responsive: true,
    scales: {
      y: { position: "left" },
      y1: { position: "right" }
    },
    animation: {
      duration: 1200
    }
  }
});
