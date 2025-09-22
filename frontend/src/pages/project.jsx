import { useState, useEffect } from "react";
import { getProjects, addProject, deleteProject } from "../api/projectAPI";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [client, setClient] = useState("");

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  const handleAdd = async () => {
    if (!title || !description) return;
    const newProject = await addProject({
      title,
      description,
      budget: Number(budget),
      client,
    });
    setProjects([...projects, newProject]);
    setTitle("");
    setDescription("");
    setBudget("");
    setClient("");
  };

  const handleDelete = async (id) => {
    await deleteProject(id);
    setProjects(projects.filter((p) => p._id !== id));
  };

  return (
    <div>
      <h2>Projects</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Budget"
        type="number"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
      />
      <input
        placeholder="Client"
        value={client}
        onChange={(e) => setClient(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {projects.map((p) => (
          <li key={p._id}>
            <strong>{p.title}</strong> — {p.description} — ${p.budget} —{" "}
            {p.client}
            <button onClick={() => handleDelete(p._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
