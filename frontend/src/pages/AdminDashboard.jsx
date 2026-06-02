import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const token = localStorage.getItem("token");

  const [stats, setStats] = useState({
    users: 0,
    departments: 0,
    subjects: 0,
    notices: 0,
  });

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/admin/stats", {
        headers: { Authorization: token },
      })
      .then((res) => setStats(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <div className="cards">
        <div className="card-box">
          <h3>Total Users</h3>
          <p>{stats.users}</p>
        </div>

        <div className="card-box">
          <h3>Departments</h3>
          <p>{stats.departments}</p>
        </div>

        <div className="card-box">
          <h3>Subjects</h3>
          <p>{stats.subjects}</p>
        </div>

        <div className="card-box">
          <h3>Notices</h3>
          <p>{stats.notices}</p>
        </div>
      </div>
    </div>
  );
}