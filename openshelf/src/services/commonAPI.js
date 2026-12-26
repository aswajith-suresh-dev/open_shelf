import axios from "axios";

const commonAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export default commonAPI;