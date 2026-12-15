import axios from "axios";

export const Base_url = "https://linked-clone-rhob.onrender.com";

const clientServer = axios.create({
  baseURL: Base_url,
});

export default clientServer;