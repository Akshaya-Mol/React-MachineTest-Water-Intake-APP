import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      Swal.fire("No account found! Please register.").then(() => {
        navigate("/register");
      });
      return;
    }

    if (email === user.email && password === user.password) {
      Swal.fire("Login Successful!", "", "success").then(() => {
        navigate("/addwater");
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Invalid Credentials",
        text: "Email or Password is incorrect",
      });

      // Provide direct Register option
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}>
      
      <div className="card p-4 shadow" style={{ width: 400, backgroundColor: "#1f1f1f", color: "white" }}>
        <h2 className="text-center mb-4">Login</h2>

        <input className="form-control mb-3" placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} />

        <input className="form-control mb-3" placeholder="Password" type="password"
          value={password} onChange={(e) => setPassword(e.target.value)} />

        <button className="btn w-100 mb-3" style={{ backgroundColor: "#333", color: "white" }}
          onClick={loginUser}>
          Login
        </button>

        <button className="btn btn-outline-light w-100" onClick={() => navigate("/register")}>
          No account? Register
        </button>
      </div>
    </div>
  );
}

export default Login;
