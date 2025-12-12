import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";

function WaterIntakeList() {
  const [entries, setEntries] = useState([]);
  const [page, setPage] = useState(1);
  const entriesPerPage = 5;

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [difference, setDifference] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      Swal.fire({
        icon: "error",
        title: "Access Denied",
        text: "Please login to continue",
      });
      navigate("/login");
      return;
    }

    const all = JSON.parse(localStorage.getItem("waterIntake")) || [];
    const filtered = all.filter((e) => e.email === user.email);
    setEntries(filtered.reverse());
  }, [navigate]);

  // Pagination Logic
  const last = page * entriesPerPage;
  const first = last - entriesPerPage;
  const currentEntries = entries.slice(first, last);
  const totalPages = Math.ceil(entries.length / entriesPerPage);

  const deleteEntry = (id) => {
    Swal.fire({
      icon: "warning",
      title: "Delete Entry?",
      text: "This cannot be undone",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then((res) => {
      if (res.isConfirmed) {
        const updated = entries.filter((e) => e.id !== id);
        localStorage.setItem("waterIntake", JSON.stringify(updated));
        setEntries(updated);
        Swal.fire("Deleted!", "Entry removed successfully", "success");
      }
    });
  };

  const editEntry = (entry) => {
    Swal.fire({
      title: "Edit Quantity",
      input: "number",
      inputValue: entry.quantity,
      showCancelButton: true,
      confirmButtonText: "Update"
    }).then((res) => {
      if (res.isConfirmed) {
        const updated = entries.map((e) =>
          e.id === entry.id ? { ...e, quantity: res.value } : e
        );
        localStorage.setItem("waterIntake", JSON.stringify(updated));
        setEntries(updated);
        Swal.fire("Updated!", "Entry updated successfully", "success");
      }
    });
  };

  const calcDifference = () => {
    if (!startDate || !endDate) {
      Swal.fire("Please select both dates");
      return;
    }

    const filtered = entries.filter(
      (e) => e.date >= startDate && e.date <= endDate
    );

    const total = filtered.reduce((sum, e) => sum + Number(e.quantity), 0);
    setDifference(total);
  };

  return (
    <>
      <Navbar />

      <div className="container my-4">

        <div className="card shadow p-4" style={{ backgroundColor: "#1f1f1f", color: "white", borderRadius: "12px" }}>
          <h3 className="fw-bold mb-4">Water Intake History</h3>

          {/* DATE DIFFERENCE SECTION */}
          <div className="card p-3 mb-4 shadow-sm"
            style={{ backgroundColor: "#2a2a2a", color: "white", borderRadius: "10px" }}>

            <h5 className="fw-bold mb-3">Difference Between Dates</h5>

            <div className="row g-3">
              <div className="col-md-4">
                <label>Start Date</label>
                <input type="date" className="form-control"
                  value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>

              <div className="col-md-4">
                <label>End Date</label>
                <input type="date" className="form-control"
                  value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </div>

              <div className="col-md-4 d-flex align-items-end">
                <button
                  className="btn w-100"
                  style={{ backgroundColor: "#333", color: "white" }}
                  onClick={calcDifference}
                >
                  Calculate
                </button>
              </div>
            </div>

            {difference !== null && (
              <div className="alert alert-info mt-3 fw-bold">
                Total Intake: {difference} ml
              </div>
            )}
          </div>

          {/* TABLE SECTION */}
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle text-center"
              style={{ borderRadius: "10px", overflow: "hidden" }}>
              <thead className="table-secondary text-dark fw-bold">
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Quantity (ml)</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {currentEntries.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-muted py-3">
                      No records available
                    </td>
                  </tr>
                ) : (
                  currentEntries.map((entry) => (
                    <tr key={entry.id}>
                      <td>{entry.date}</td>
                      <td>{entry.time}</td>
                      <td>{entry.quantity}</td>
                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => editEntry(entry)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteEntry(entry.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <button
              className="btn btn-outline-light"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>

            <span className="fw-bold">
              Page {page} / {totalPages}
            </span>

            <button
              className="btn btn-outline-light"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next 
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

export default WaterIntakeList;
