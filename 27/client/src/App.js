import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [form, setForm] = useState({ name:"", type:"Lost", contact:"" });

  // ADD DATA
  const add = () => {
    fetch("http://localhost:3001/add", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(form)
    })
    .then(() => {
      // reload data after adding
      fetchData();
    });
  };

  // GET DATA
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
      <h3>Lost & Found</h3>

      <input placeholder="Item"
        onChange={e => setForm({...form, name: e.target.value})} />

      <select onChange={e => setForm({...form, type: e.target.value})}>
        <option>Lost</option>
        <option>Found</option>
      </select>

      <input placeholder="Contact"
        onChange={e => setForm({...form, contact: e.target.value})} />

      <button onClick={add}>Add</button>

      {data.map((d, i) => (
        <p key={i}>{d.name} - {d.type}</p>
      ))}
    </div>
  );
}

export default App;