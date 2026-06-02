import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

// Dashboards
import AdminDashboard from "./pages/AdminDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import StudentDashboard from "./pages/StudentDashboard";

// Admin
import AddUser from "./pages/AddUser";
import AddDepartment from "./pages/AddDepartment";
import AddSubject from "./pages/AddSubject";

// Faculty
import FacultyAttendance from "./pages/FacultyAttendance";
import FacultyMarks from "./pages/FacultyMarks";

// Student
import ViewMarks from "./pages/ViewMarks";
import ViewAttendance from "./pages/ViewAttendance";

// ✅ NEW
import LabAllocation from "./pages/LabAllocation";
import ProjectorRequest from "./pages/ProjectorRequest";
import AdminProjectorRequests from "./pages/AdminProjectorRequests";

// Layout
function Layout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">{children}</div>
    </div>
  );
}

// Role-based dashboard redirect
function DashboardRedirect() {
  const role = localStorage.getItem("role");

  if (role === "admin") return <AdminDashboard />;
  if (role === "faculty") return <FacultyDashboard />;
  if (role === "student") return <StudentDashboard />;

  return <Login />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <DashboardRedirect />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ================= */}
        <Route
          path="/add-user"
          element={
            <ProtectedRoute allowedRole="admin">
              <Layout><AddUser /></Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-department"
          element={
            <ProtectedRoute allowedRole="admin">
              <Layout><AddDepartment /></Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-subject"
          element={
            <ProtectedRoute allowedRole="admin">
              <Layout><AddSubject /></Layout>
            </ProtectedRoute>
          }
        />

        {/* ✅ ADMIN PROJECTOR APPROVAL */}
        <Route
          path="/projector-requests"
          element={
            <ProtectedRoute allowedRole="admin">
              <Layout>
                <AdminProjectorRequests />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* ================= FACULTY ================= */}
        <Route
          path="/attendance"
          element={
            <ProtectedRoute allowedRole="faculty">
              <Layout><FacultyAttendance /></Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/marks"
          element={
            <ProtectedRoute allowedRole="faculty">
              <Layout><FacultyMarks /></Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/lab"
          element={
            <ProtectedRoute allowedRole="faculty">
              <Layout><LabAllocation /></Layout>
            </ProtectedRoute>
          }
        />

        {/* ✅ FACULTY PROJECTOR REQUEST */}
        <Route
          path="/projector"
          element={
            <ProtectedRoute allowedRole="faculty">
              <Layout>
                <ProjectorRequest />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* ================= STUDENT ================= */}
        <Route
          path="/view-marks"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout><ViewMarks /></Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/view-attendance"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout><ViewAttendance /></Layout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;