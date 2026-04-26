import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    details: ""
  });

  // ADD
  const add = () => {
    fetch("http://localhost:3001/add", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(form)
    }).then(() => load());
  };

  // GET
  const load = () => {
    fetch("http://localhost:3001/get")
      .then(r => r.json())
      .then(d => setData(d));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h3>Used Vehicles</h3>

      <input placeholder="Vehicle Name"
        onChange={e => setForm({...form, name: e.target.value})} />

      <input placeholder="Price"
        onChange={e => setForm({...form, price: e.target.value})} />

      <input placeholder="Details"
        onChange={e => setForm({...form, details: e.target.value})} />

      <button onClick={add}>Add Vehicle</button>

      {data.map((d,i)=>(
        <p key={i}>{d.name} - ₹{d.price}</p>
      ))}
    </div>
  );
}

export default App;