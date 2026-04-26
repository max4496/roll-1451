import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: "",
    subject: "",
    message: ""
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
      <h3>Feedback System</h3>

      <input placeholder="Name"
        onChange={e => setForm({...form, name: e.target.value})} />

      <input placeholder="Subject"
        onChange={e => setForm({...form, subject: e.target.value})} />

      <input placeholder="Feedback"
        onChange={e => setForm({...form, message: e.target.value})} />

      <button onClick={add}>Submit</button>

      {data.map((d,i)=>(
        <p key={i}>{d.name} - {d.subject}</p>
      ))}
    </div>
  );
}

export default App;