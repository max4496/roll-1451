import { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState([]);
  const [task, setTask] = useState("");

  // ADD
  const add = () => {
    fetch("http://localhost:3001/add", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ title: task, status: "pending" })
    }).then(() => load());
  };

  // GET
  const load = () => {
    fetch("http://localhost:3001/get")
      .then(r => r.json())
      .then(d => setData(d));
  };

  // MARK DONE
  const done = (id) => {
    fetch("http://localhost:3001/update", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ id })
    }).then(() => load());
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h3>To-Do List</h3>

      <input placeholder="Task"
        onChange={e => setTask(e.target.value)} />

      <button onClick={add}>Add</button>

      {data.map((d,i)=>(
        <p key={i}>
          {d.title} - {d.status}
          <button onClick={() => done(d._id)}>Done</button>
        </p>
      ))}
    </div>
  );
}

export default App;