// LINE CHART (Monthly Sales)
new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: ["Jan","Feb","Mar","Apr","May"],
    datasets: [{
      label: "Sales",
      data: [100, 200, 150, 300, 250],
      borderColor: "blue",
      fill: false
    }]
  }
});

// BAR CHART (Category Sales)
new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: ["Electronics","Clothing","Food"],
    datasets: [{
      label: "Sales",
      data: [300, 200, 150],
      backgroundColor: "orange"
    }]
  }
});

// PIE CHART (Revenue Distribution)
new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: ["Online","Store","Wholesale"],
    datasets: [{
      data: [40, 35, 25]
    }]
  }
});