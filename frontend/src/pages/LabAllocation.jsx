import { useState } from "react";
import axios from "axios";

export default function LabAllocation() {
  const token = localStorage.getItem("token");

  const [data, setData] = useState({
    studentId: "",
    systemNumber: "",
    lab: "",
  });

  const handleSubmit = async () => {
    await axios.post(
      "http://127.0.0.1:5000/api/lab/allocate",
      data,
      { headers: { Authorization: token } }
    );
    alert("Allocated");
  };

  return (
    <div>
      <h2>Lab Allocation</h2>

      <input placeholder="Student ID"
        onChange={(e)=>setData({...data, studentId:e.target.value})} />

      <input placeholder="System (PC1)"
        onChange={(e)=>setData({...data, systemNumber:e.target.value})} />

      <input placeholder="Lab"
        onChange={(e)=>setData({...data, lab:e.target.value})} />

      <button onClick={handleSubmit}>Allocate</button>
    </div>
  );
}