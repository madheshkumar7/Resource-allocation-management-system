import { useState } from "react";
import axios from "axios";

export default function AddSubject() {
  const token = localStorage.getItem("token");

  const [data, setData] = useState({
    name: "",
    department: ""
  });

  const handleSubmit = async () => {
    await axios.post(
      "http://localhost:5000/api/admin/add-subject",
      data,
      { headers: { Authorization: token } }
    );

    alert("Subject Added");
  };

  return (
    <div>
      <h2>Add Subject</h2>

      <input placeholder="Subject" onChange={e => setData({...data, name: e.target.value})}/>
      <input placeholder="Department" onChange={e => setData({...data, department: e.target.value})}/>

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}