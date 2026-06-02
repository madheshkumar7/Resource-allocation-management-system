import { useEffect, useState } from "react";
import axios from "axios";
import { getUser } from "../utils/getUser";

export default function ViewMarks() {
  const [marks, setMarks] = useState([]);
  const token = localStorage.getItem("token");

  const user = getUser();
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://127.0.0.1:5000/api/student/marks/${userId}`, {
        headers: { Authorization: token },
      })
      .then((res) => setMarks(res.data))
      .catch((err) => console.log(err));
  }, [userId]);

  return (
    <div>
      <h2>Marks</h2>

      {marks.length === 0 ? (
        <p>No marks available</p>
      ) : (
        marks.map((m, i) => (
          <div key={i} className="card">
            <p>Subject: {m.subject}</p>
            <p>Marks: {m.marks}</p>
          </div>
        ))
      )}
    </div>
  );
}