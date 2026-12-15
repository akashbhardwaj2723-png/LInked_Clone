import axios from "axios";

export const Base_url = "https://linked-clone-rhob.onrender.com";

const clientServer = axios.create({
  baseURL: Base_url,
});

console.log("API BASE URL:", clientServer.defaults.baseURL);
export default clientServer;