import { useState, useEffect } from "react";
import { getProposals, addProposal, deleteProposal } from "../api/proposalAPI";

export default function Proposals() {
  const [proposals, setProposals] = useState([]);
  const [freelancerId, setFreelancerId] = useState("");
  const [projectId, setProjectId] = useState("");
  const [coverLetter, setCoverLetter] = useState("");

  useEffect(() => {
    getProposals().then(setProposals);
  }, []);

  const handleAdd = async () => {
    if (!freelancerId || !projectId) return;
    const newProposal = await addProposal({ freelancerId, projectId, coverLetter });
    setProposals([...proposals, newProposal]);
    setFreelancerId("");
    setProjectId("");
    setCoverLetter("");
  };

  const handleDelete = async (id) => {
    await deleteProposal(id);
    setProposals(proposals.filter((p) => p._id !== id));
  };

  return (
    <div>
      <h2>Proposals</h2>
      <input
        placeholder="Freelancer ID"
        value={freelancerId}
        onChange={(e) => setFreelancerId(e.target.value)}
      />
      <input
        placeholder="Project ID"
        value={projectId}
        onChange={(e) => setProjectId(e.target.value)}
      />
      <input
        placeholder="Cover Letter"
        value={coverLetter}
        onChange={(e) => setCoverLetter(e.target.value)}
      />
      <button onClick={handleAdd}>Submit Proposal</button>

      <ul>
        {proposals.map((p) => (
          <li key={p._id}>
            Freelancer: {p.freelancerId?.name || p.freelancerId} — Project:{" "}
            {p.projectId?.title || p.projectId} — Cover Letter: {p.coverLetter}
            <button onClick={() => handleDelete(p._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
