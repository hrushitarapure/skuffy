import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";

function Login() {
  const [role, setRole] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
        role,
      });

      login(res.data.token, res.data.role);

     if (res.data.role === "student") {
  window.location.href = "/student";
} else if (res.data.role === "client") {
  window.location.href = "/client";
} else {
  window.location.href = "/admin";
}

    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
      >
        <h1 className="logo">Skuffy</h1>

        {!role && (
  <>
    <button className="btn primary" onClick={() => setRole("student")}>
      🎓 Student Login
    </button>
    <button className="btn secondary" onClick={() => setRole("client")}>
      🧑‍💼 Client Login
    </button>
    <button className="btn secondary" onClick={() => setRole("admin")}>
      🛡️ Admin Login
    </button>
  </>
)}


        {role && (
          <>
            <input
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="btn primary" onClick={handleLogin}>
              Login
            </button>
            <button className="back" onClick={() => setRole(null)}>
              ← Back
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
}

export default Login;
