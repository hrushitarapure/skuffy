import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

function StudentDashboard() {
  return (
    <div className="dashboard">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-content"
      >
        <h1>Welcome, Student 👋</h1>

        <div className="card-grid">
          <div className="dash-card">
            📚
            <h3>My Courses</h3>
            <p>5 Active</p>
          </div>

          <div className="dash-card">
            📈
            <h3>Attendance</h3>
            <p>87%</p>
          </div>

          <div className="dash-card">
            📝
            <h3>Assignments</h3>
            <p>2 Pending</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default StudentDashboard;
