import axios from "axios";

const API = axios.create({
  baseURL: "https://radison-hotel-system-production.up.railway.app/api"
});

export default API;
