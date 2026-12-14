
import axios from "axios";

export const Base_url =  "http://localhost:8080";
const clientServer = axios.create({
  baseURL: Base_url,
});

export default clientServer;
