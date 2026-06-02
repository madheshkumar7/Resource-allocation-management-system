import { useEffect, useState } from "react";
import axios from "axios";
import { getUser } from "../utils/getUser";

export default function StudentDashboard() {
  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const token = localStorage.getItem("token");
  const user = getUser();
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;

    // Fetch Marks
    axios
      .get(`http://127.0.0.1:5000/api/student/marks/${userId}`, {
        headers: { Authorization: token },
      })
      .then((res) => setMarks(res.data));

    // Fetch Attendance
    axios
      .get(`http://127.0.0.1:5000/api/student/attendance/${userId}`, {
        headers: { Authorization: token },
      })
      .then((res) => setAttendance(res.data));
  }, [userId]);

  // Calculate stats
  const totalMarks =
    marks.reduce((sum, m) => sum + m.marks, 0) || 0;

  const attendancePercent =
    attendance.length > 0
      ? (
          (attendance.filter((a) => a.status === "Present").length /
            attendance.length) *
          100
        ).toFixed(0)
      : 0;

  return (
    <div>
      <h1>Student Dashboard</h1>

      {/* Cards */}
      <div className="cards">
        <div className="card-box">
          <h3>Total Marks</h3>
          <p>{totalMarks}</p>
        </div>

        <div className="card-box">
          <h3>Attendance %</h3>
          <p>{attendancePercent}%</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="chart">
        <h3>Performance Overview</h3>

        {marks.map((m, i) => (
          <p key={i}>
            {m.subject}: {m.marks}
          </p>
        ))}
      </div>
    </div>
  );
}