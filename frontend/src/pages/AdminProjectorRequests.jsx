import { useEffect, useState } from "react";
import axios from "axios";

const AdminProjectorRequests = () => {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/projector",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("API DATA:", res.data); // 🔥 DEBUG

      setRequests(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching requests");
    }
  };

  const handleAction = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/projector/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(`Request ${status}`);
      fetchRequests(); // refresh
    } catch (err) {
      console.error(err);
      alert("Error updating request");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div>
      <h2>Projector Requests (Admin)</h2>

      {requests.length === 0 ? (
        <p>No requests</p>
      ) : (
        requests.map((req) => (
          <div key={req._id} className="card">
            <p><b>Topic:</b> {req.topic}</p>
            <p><b>Date:</b> {req.date}</p>
            <p><b>Status:</b> {req.status}</p>

            {req.status === "Pending" && (
              <>
                <button onClick={() => handleAction(req._id, "Approved")}>
                  Approve
                </button>

                <button onClick={() => handleAction(req._id, "Rejected")}>
                  Reject
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default AdminProjectorRequests;