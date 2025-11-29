import axios from "axios";

const BASE_URL = "http://localhost:5000/api/admin/auth";

export const adminLogin = async (email: string, password: string) => {
  const res = await axios.post(`${BASE_URL}/login`, {
    email,
    password,
  });

  localStorage.setItem("adminToken", res.data.token);

  return res.data;
};
