import axios from "axios";

const baseURL = `${import.meta.env.VITE_SERVER_API_URL}`;
console.log("baseURL", baseURL);

export const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});
