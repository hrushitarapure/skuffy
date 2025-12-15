
import { motion } from "framer-motion";

function AdminDashboard() {
  return (
    <div className="dashboard">
    

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-content"
      >
        <h1>Welcome, Admin 🛡️</h1>

        <div className="card-grid">
          <div className="dash-card">
            👨‍🎓
            <h3>Total Students</h3>
            <p>120</p>
          </div>

          <div className="dash-card">
            📚
            <h3>Total Courses</h3>
            <p>8</p>
          </div>

          <div className="dash-card">
            🧑‍🏫
            <h3>Faculty</h3>
            <p>15</p>
          </div>

          <div className="dash-card">
            ⚙️
            <h3>System Status</h3>
            <p>Active</p>
          </div>
        </div>

        <div className="admin-section">
          <h2>User Management</h2>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Rahul Sharma</td>
                <td>rahul@email.com</td>
                <td>Student</td>
              </tr>
              <tr>
                <td>Admin User</td>
                <td>admin@skuffy.com</td>
                <td>Admin</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

export default AdminDashboard;
