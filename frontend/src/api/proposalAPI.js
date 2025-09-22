import axios from "axios";

const API_URL = "http://localhost:5000/api/proposals";

// Get all proposals
export const getProposals = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Add proposal
export const addProposal = async (proposal) => {
  const res = await axios.post(API_URL, proposal);
  return res.data;
};

// Update proposal
export const updateProposal = async (id, updatedData) => {
  const res = await axios.put(`${API_URL}/${id}`, updatedData);
  return res.data;
};

// Delete proposal
export const deleteProposal = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
