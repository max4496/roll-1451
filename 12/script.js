const seats = document.querySelectorAll(".seat");
let count = 0;

seats.forEach(seat => {
  seat.addEventListener("click", () => {

    seat.classList.toggle("selected");

    if (seat.classList.contains("selected")) {
      count++;
    } else {
      count--;
    }

    document.getElementById("count").innerText = count;
    document.getElementById("price").innerText = count * 200;
  });
});