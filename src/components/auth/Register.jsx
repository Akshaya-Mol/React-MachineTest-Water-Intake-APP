import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConf, setPasswordConf] = useState("");
  
  const navigate = useNavigate();

  const registerUser = () => {
    if (password !== passwordConf) {
      Swal.fire("Passwords do not match!");
      return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    Swal.fire("Registered!", "Please login", "success").then(() => {
      navigate("/login");
    });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}>

      <div className="card p-4 shadow" style={{ width: 400, backgroundColor: "#1f1f1f", color: "white" }}>
        <h2 className="text-center mb-4">Register</h2>

        <input className="form-control mb-3" placeholder="Name"
          value={name} onChange={(e) => setName(e.target.value)} />

        <input className="form-control mb-3" placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} />

        <input className="form-control mb-3" placeholder="Password" type="password"
          value={password} onChange={(e) => setPassword(e.target.value)} />

        <input className="form-control mb-3" placeholder="Confirm Password" type="password"
          value={passwordConf} onChange={(e) => setPasswordConf(e.target.value)} />

        <button className="btn w-100 mb-3" style={{ backgroundColor: "#333", color: "white" }}
          onClick={registerUser}>
          Register
        </button>

        <button className="btn btn-outline-light w-100" onClick={() => navigate("/login")}>
          Already have an account? Login
        </button>
      </div>
    </div>
  );
}

export default Register;
