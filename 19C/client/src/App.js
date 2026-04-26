import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: ""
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
      <h3>Contact Management</h3>

      <input placeholder="Name"
        onChange={e => setForm({...form, name: e.target.value})} />

      <input placeholder="Phone"
        onChange={e => setForm({...form, phone: e.target.value})} />

      <input placeholder="Email"
        onChange={e => setForm({...form, email: e.target.value})} />

      <button onClick={add}>Add</button>

      {data.map((d,i)=>(
        <p key={i}>{d.name} - {d.phone}</p>
      ))}
    </div>
  );
}

export default App;