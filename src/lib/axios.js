import axios from "axios";

const axiosPublic = axios.create({
  baseURL: "https://pawfect-adopt-server.vercel.app", 
});

export default axiosPublic;