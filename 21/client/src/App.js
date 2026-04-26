import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    service: "",
    name: "",
    date: "",
    time: ""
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
      <h3>Appointment Booking</h3>

      <input placeholder="Service (Doctor/Salon)"
        onChange={e => setForm({...form, service: e.target.value})} />

      <input placeholder="Name"
        onChange={e => setForm({...form, name: e.target.value})} />

      <input placeholder="Date"
        onChange={e => setForm({...form, date: e.target.value})} />

      <input placeholder="Time"
        onChange={e => setForm({...form, time: e.target.value})} />

      <button onClick={add}>Book</button>

      {data.map((d,i)=>(
        <p key={i}>{d.service} - {d.name} ({d.date} {d.time})</p>
      ))}
    </div>
  );
}

export default App;