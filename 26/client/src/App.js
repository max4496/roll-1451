import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    subject: "",
    title: "",
    link: ""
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
      <h3>Notes Sharing</h3>

      <input placeholder="Subject"
        onChange={e => setForm({...form, subject: e.target.value})} />

      <input placeholder="Title"
        onChange={e => setForm({...form, title: e.target.value})} />

      <input placeholder="Link"
        onChange={e => setForm({...form, link: e.target.value})} />

      <button onClick={add}>Add</button>

      {data.map((d,i) => (
        <p key={i}>{d.subject} - {d.title}</p>
      ))}
    </div>
  );
}

export default App;