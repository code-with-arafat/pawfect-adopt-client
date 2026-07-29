import axios from "axios";

const axiosPublic = axios.create({
  baseURL: "https://pawfect-adopt-server.vercel.app", // Localhost সরিয়ে লাইভ URL
});

export default axiosPublic;