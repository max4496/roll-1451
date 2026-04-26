import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    item: "",
    name: "",
    days: ""
  });

  // ADD
  const add = () => {
    fetch("http://localhost:3001/add", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(form)
    }).then(() => fetchData());
  };

  // GET
  const fetchData = () => {
    fetch("http://localhost:3001/get")
      .then(r => r.json())
      .then(d => setData(d));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h3>Rental Booking</h3>

      <input placeholder="Item (Bike/Laptop)"
        onChange={e => setForm({...form, item: e.target.value})} />

      <input placeholder="Your Name"
        onChange={e => setForm({...form, name: e.target.value})} />

      <input placeholder="Days"
        onChange={e => setForm({...form, days: e.target.value})} />

      <button onClick={add}>Book</button>

      {data.map((d,i) => (
        <p key={i}>{d.item} - {d.name} ({d.days} days)</p>
      ))}
    </div>
  );
}

export default App;