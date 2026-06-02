import { useState } from "react";
import axios from "axios";

export default function FacultyAttendance() {
  const token = localStorage.getItem("token");

  const [data, setData] = useState({
    studentId: "",
    subject: "",
    status: "Present",
  });

  const handleSubmit = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:5000/api/faculty/attendance",
        data,
        {
          headers: { Authorization: token },
        }
      );

      alert("Attendance marked");
    } catch (err) {
      alert("Error");
    }
  };

  return (
    <div>
      <h2>Mark Attendance</h2>

      <input
        placeholder="Student ID"
        onChange={(e) =>
          setData({ ...data, studentId: e.target.value })
        }
      />

      <input
        placeholder="Subject"
        onChange={(e) =>
          setData({ ...data, subject: e.target.value })
        }
      />

      <select
        onChange={(e) =>
          setData({ ...data, status: e.target.value })
        }
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}