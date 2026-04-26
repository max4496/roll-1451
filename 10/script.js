function book() {
  let name = document.getElementById("name").value;
  let service = document.getElementById("service").value;
  let date = document.getElementById("date").value;

  document.getElementById("msg").innerText =
    name + " booked " + service + " on " + date;
}