import { useEffect } from "react";

export default function AdminDashboard() {
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      window.location.href = "/admin/login";
    }
  }, []);

  return <h1>Admin Dashboard</h1>;
}
