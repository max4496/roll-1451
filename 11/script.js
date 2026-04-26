let total = 0;

function add(name, price) {
  total = total + price;

  document.getElementById("total").innerText = total;

  document.getElementById("cart").innerHTML +=
    "<li>" + name + " - ₹" + price + "</li>";
}

function checkout() {
  alert("Total = ₹" + total);
}