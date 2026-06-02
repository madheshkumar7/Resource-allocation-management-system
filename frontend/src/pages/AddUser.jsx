import { useState } from "react";
import axios from "axios";

export default function AddUser() {
  const token = localStorage.getItem("token");

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleSubmit = async () => {
    await axios.post(
      "http://localhost:5000/api/admin/add-user",
      data,
      { headers: { Authorization: token } }
    );

    alert("User Added");
  };

  return (
    <div>
      <h2>Add User</h2>

      <input placeholder="Name" onChange={e => setData({...data, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})}/>
      <input placeholder="Password" onChange={e => setData({...data, password: e.target.value})}/>

      <select onChange={e => setData({...data, role: e.target.value})}>
        <option value="student">Student</option>
        <option value="faculty">Faculty</option>
        <option value="admin">Admin</option>
      </select>

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}