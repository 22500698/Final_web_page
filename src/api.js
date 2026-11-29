import axios from "axios";
import { mockAdapter } from "./mock";

export const USE_MOCK = true;

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

if (USE_MOCK) {
  api.defaults.adapter = mockAdapter;
}

export default api;
