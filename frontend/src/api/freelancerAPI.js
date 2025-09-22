import axios from "axios";

const API_URL = "http://localhost:5000/api/freelancers";

// Get all freelancers
export const getFreelancers = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Add freelancer
export const addFreelancer = async (freelancer) => {
  const res = await axios.post(API_URL, freelancer);
  return res.data;
};

// Update freelancer
export const updateFreelancer = async (id, updatedData) => {
  const res = await axios.put(`${API_URL}/${id}`, updatedData);
  return res.data;
};

// Delete freelancer
export const deleteFreelancer = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
