import axios from "axios";

const API_URL = "http://localhost:5000/api/projects";

// Get all projects
export const getProjects = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Add project
export const addProject = async (project) => {
  const res = await axios.post(API_URL, project);
  return res.data;
};

// Update project
export const updateProject = async (id, updatedData) => {
  const res = await axios.put(`${API_URL}/${id}`, updatedData);
  return res.data;
};

// Delete project
export const deleteProject = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
