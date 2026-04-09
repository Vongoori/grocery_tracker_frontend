import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.1.209:5050",
  timeout: 10000,
});

export default api;