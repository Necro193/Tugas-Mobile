import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:8000",   // ⬅ PORT BACKEND
  headers: {
    "Content-Type": "application/json"
  }
});
