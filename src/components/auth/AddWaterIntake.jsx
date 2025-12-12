import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Navbar from "../Navbar";

function AddWaterIntake() {
  const [quantity, setQuantity] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) navigate("/login");
  }, [navigate]);

  const addWater = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!quantity) {
      Swal.fire("Enter quantity!");
      return;
    }

    const now = new Date();
    const today = now.toISOString().split("T")[0];
    const time = now.toLocaleTimeString();

    const entries = JSON.parse(localStorage.getItem("waterIntake")) || [];

    const already = entries.some(e => e.email === user.email && e.date === today);

    if (already) {
      Swal.fire("Limit reached", "Only 1 entry allowed per day!");
      return;
    }

    entries.push({
      id: Date.now(),
      email: user.email,
      quantity,
      date: today,
      time
    });

    localStorage.setItem("waterIntake", JSON.stringify(entries));

    Swal.fire("Added!", "", "success").then(() => {
      navigate("/listwater");
    });
  };

  return (
    <>
      <Navbar />

      <div className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "85vh" }}>

        <div className="card p-4 shadow" style={{ width: 450, backgroundColor: "#1f1f1f", color: "white" }}>
          <h2 className="text-center mb-4">Add Water Intake</h2>

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Enter ml"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <button className="btn w-100" style={{ backgroundColor: "#333", color: "white" }}
            onClick={addWater}>
            Add Intake
          </button>
        </div>
      </div>
    </>
  );
}

export default AddWaterIntake;
