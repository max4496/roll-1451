import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: "",
    issue: "",
    category: ""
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
      <h3>Complaint System</h3>

      <input placeholder="Name"
        onChange={e => setForm({...form, name: e.target.value})} />

      <input placeholder="Issue"
        onChange={e => setForm({...form, issue: e.target.value})} />

      <input placeholder="Category"
        onChange={e => setForm({...form, category: e.target.value})} />

      <button onClick={add}>Submit</button>

      {data.map((d,i) => (
        <p key={i}>{d.name} - {d.issue}</p>
      ))}
    </div>
  );
}

export default App;