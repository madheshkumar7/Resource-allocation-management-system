import { useEffect, useState } from "react";
import axios from "axios";
import { getUser } from "../utils/getUser";

export default function ViewAttendance() {
  const [attendance, setAttendance] = useState([]);
  const token = localStorage.getItem("token");

  const user = getUser();
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://127.0.0.1:5000/api/student/attendance/${userId}`, {
        headers: { Authorization: token },
      })
      .then((res) => setAttendance(res.data))
      .catch((err) => console.log(err));
  }, [userId]);

  return (
    <div>
      <h2>Attendance</h2>

      {attendance.length === 0 ? (
        <p>No attendance data</p>
      ) : (
        attendance.map((a, i) => (
          <div key={i} className="card">
            <p>Subject: {a.subject}</p>
            <p>Status: {a.status}</p>
          </div>
        ))
      )}
    </div>
  );
}