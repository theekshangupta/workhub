import { useEffect, useState } from "react";
import { getFreelancers, addFreelancer, deleteFreelancer } from "../api/freelancerAPI";

export default function Freelancers() {
  const [freelancers, setFreelancers] = useState([]);
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadFreelancers();
  }, []);

  const loadFreelancers = async () => {
    try {
      setLoading(true);
      const data = await getFreelancers();
      console.log("Loaded freelancers:", data); // Debug log
      setFreelancers(data);
      setError("");
    } catch (err) {
      console.error("Error loading freelancers:", err);
      setError("Failed to load freelancers");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    try {
      setLoading(true);
      const skillsArray = skills.split(",").map(s => s.trim()).filter(s => s);
      console.log("Adding freelancer:", { name, skills: skillsArray }); // Debug log
      
      const newFreelancer = await addFreelancer({ name, skills: skillsArray });
      console.log("Added freelancer:", newFreelancer); // Debug log
      
      // Clear form first
      setName("");
      setSkills("");
      setError("");
      
      // Reload the entire list from server to ensure we have the latest data
      await loadFreelancers();
      
    } catch (err) {
      console.error("Error adding freelancer:", err);
      setError("Failed to add freelancer");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteFreelancer(id);
      setFreelancers(freelancers.filter(f => f._id !== id));
    } catch (err) {
      console.error("Error deleting freelancer:", err);
      setError("Failed to delete freelancer");
    }
  };

  return (
    <div>
      <h2>Freelancers</h2>
      
      {error && <div style={{color: 'red', margin: '10px 0'}}>{error}</div>}
      
      <div style={{marginBottom: '20px'}}>
        <input 
          placeholder="Name" 
          value={name} 
          onChange={e => setName(e.target.value)}
          disabled={loading}
        />
        <input 
          placeholder="Skills (comma separated)" 
          value={skills} 
          onChange={e => setSkills(e.target.value)}
          disabled={loading}
        />
        <button onClick={handleAdd} disabled={loading || !name.trim()}>
          {loading ? "Adding..." : "Add"}
        </button>
        <button onClick={loadFreelancers} disabled={loading} style={{marginLeft: '10px'}}>
          Refresh
        </button>
      </div>

      <div style={{marginTop: '20px'}}>
        <p><strong>Total Freelancers: {freelancers.length}</strong></p>
        {loading && freelancers.length === 0 ? (
          <div>Loading freelancers...</div>
        ) : (
          <ul>
            {freelancers.length === 0 ? (
              <li>No freelancers found. Add one above!</li>
            ) : (
              freelancers.map(f => {
                console.log("Rendering freelancer:", f); // Debug log
                return (
                  <li key={f._id || f.id}>
                    <strong>{f.name || 'No name'}</strong> 
                    {f.skills && f.skills.length > 0 && (
                      <span> - Skills: {f.skills.join(", ")}</span>
                    )}
                    <span style={{fontSize: '12px', color: '#666'}}> (ID: {f._id || f.id})</span>
                    <button onClick={() => handleDelete(f._id || f.id)}>Delete</button>
                  </li>
                );
              })
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
