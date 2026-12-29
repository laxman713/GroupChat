import axios from "axios";

async function signInUser(formData) {
  const response = await axios.post("/api/signin", formData);

  return response.data;
}

export default signInUser;
