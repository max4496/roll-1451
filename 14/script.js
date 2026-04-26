// BAR CHART (Subject Marks)
new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: ["Math", "Science", "English", "DBMS"],
    datasets: [{
      label: "Marks",
      data: [80, 70, 85, 90],
      backgroundColor: "blue"
    }]
  }
});

// PIE CHART (Attendance)
new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: ["Present", "Absent"],
    datasets: [{
      data: [90, 10]
    }]
  }
});

// LINE CHART (Progress)
new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: ["Test1", "Test2", "Test3"],
    datasets: [{
      label: "Performance",
      data: [60, 75, 85],
      borderColor: "green",
      fill: false
    }]
  }
});