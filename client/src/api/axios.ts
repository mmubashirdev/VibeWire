import axios from "axios";

// Create axios instance with baseURL
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  withCredentials: true, // This automatically sends cookies with every request
});

export default API;
