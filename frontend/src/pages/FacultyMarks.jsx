import { useState } from "react";
import axios from "axios";

export default function FacultyMarks() {
  const token = localStorage.getItem("token");

  const [data, setData] = useState({
    studentId: "",
    subject: "",
    marks: "",
  });

  const handleSubmit = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:5000/api/faculty/marks",
        data,
        {
          headers: { Authorization: token },
        }
      );

      alert("Marks uploaded");
    } catch (err) {
      alert("Error");
    }
  };

  return (
    <div>
      <h2>Upload Marks</h2>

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

      <input
        type="number"
        placeholder="Marks"
        onChange={(e) =>
          setData({ ...data, marks: e.target.value })
        }
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}