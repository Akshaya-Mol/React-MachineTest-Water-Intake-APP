import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    Swal.fire("Logged out!");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#1f1f1f" }}>
      <div className="container">

        <NavLink className="navbar-brand fw-bold" to="/addwater">
          💧 Water Tracker
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          {/* LEFT SIDE */}
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink to="/addwater" className="nav-link">Add Water</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/listwater" className="nav-link">History</NavLink>
            </li>
          </ul>

          {/* RIGHT SIDE */}
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink to="/register" className="nav-link">Register</NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/login" className="nav-link">Login</NavLink>
            </li>

            <li className="nav-item">
              <button className="btn btn-danger btn-sm ms-3" onClick={logout}>
                Logout
              </button>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
