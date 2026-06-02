import { useState } from "react";
import axios from "axios";

export default function AddDepartment() {
  const token = localStorage.getItem("token");
  const [name, setName] = useState("");

  const handleSubmit = async () => {
    await axios.post(
      "http://localhost:5000/api/admin/add-department",
      { name },
      { headers: { Authorization: token } }
    );

    alert("Department Added");
  };

  return (
    <div>
      <h2>Add Department</h2>
      <input onChange={e => setName(e.target.value)} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}