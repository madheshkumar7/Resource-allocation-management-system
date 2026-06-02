import { Link } from "react-router-dom";

export default function Sidebar() {
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="sidebar">
      <h2>RAMS</h2>

      {/* Dashboard */}
      <Link to="/dashboard">Dashboard</Link>

      {/* ================= ADMIN ================= */}
      {role === "admin" && (
        <>
          <Link to="/add-user">Add User</Link>
          <Link to="/add-department">Department</Link>
          <Link to="/add-subject">Subject</Link>

          {/* ✅ NEW */}
          <Link to="/projector-requests">Projector Requests</Link>
        </>
      )}

      {/* ================= FACULTY ================= */}
      {role === "faculty" && (
        <>
          <Link to="/attendance">Attendance</Link>
          <Link to="/marks">Marks</Link>
          <Link to="/lab">Lab Allocation</Link>

          {/* ✅ NEW */}
          <Link to="/projector">Projector Request</Link>
        </>
      )}

      {/* ================= STUDENT ================= */}
      {role === "student" && (
        <>
          <Link to="/view-marks">Marks</Link>
          <Link to="/view-attendance">Attendance</Link>
        </>
      )}

      {/* Logout */}
      <button onClick={logout}>Logout</button>
    </div>
  );
}