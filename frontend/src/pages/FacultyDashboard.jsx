import axios from "axios";

export default function FacultyDashboard() {
  const token = localStorage.getItem("token");

  const markAttendance = async () => {
    await axios.post(
      "http://localhost:5000/api/faculty/attendance",
      {
        studentId: "123",
        subject: "DBMS",
        status: "Present"
      },
      {
        headers: { Authorization: token }
      }
    );

    alert("Attendance Marked");
  };

  return (
    <div>
      <h1>Faculty Dashboard</h1>

      <button onClick={markAttendance}>
        Mark Attendance
      </button>
    </div>
  );
}