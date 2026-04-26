// LINE CHART (Daily Steps)
new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [{
      label: "Steps",
      data: [3000, 5000, 4000, 7000, 6000],
      borderColor: "blue",
      fill: false
    }]
  }
});

// PIE CHART (Activity)
new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: ["Walking", "Running", "Cycling"],
    datasets: [{
      data: [50, 30, 20]
    }]
  }
});

// BAR CHART (Weekly Calories)
new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: ["Week1", "Week2", "Week3"],
    datasets: [{
      label: "Calories",
      data: [200, 300, 250],
      backgroundColor: "green"
    }]
  }
});