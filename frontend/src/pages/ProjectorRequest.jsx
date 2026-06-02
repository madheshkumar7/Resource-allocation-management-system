import { useState } from "react";
import axios from "axios";

export default function ProjectorRequest() {
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("No token found. Please login again.");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/projector/request",
        {
          topic,
          date,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // 🔥 VERY IMPORTANT
          },
        }
      );

      alert("Request Sent Successfully");
      console.log(res.data);

    } catch (err) {
      console.error(err);

      // 🔥 SHOW REAL ERROR
      alert(
        err.response?.data?.msg ||
        err.message ||
        "Error sending request"
      );
    }
  };

  return (
    <div>
      <h2>Projector Request</h2>

      <input
        type="text"
        placeholder="Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={handleSubmit}>Send Request</button>
    </div>
  );
}