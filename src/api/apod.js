import axios from "axios";

const API_BASE = "http://localhost:8080/api/apod";

export const getToday = () => axios.get(`${API_BASE}/today`);

export const getByDate = (date) =>
  axios.get(`${API_BASE}/${date}`);
