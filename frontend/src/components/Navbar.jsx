import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "User";

  // Dark / Light theme
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.body.setAttribute("data-bs-theme", dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-dark px-4"
      style={{ height: "65px" }}
    >
      <div className="container-fluid">
        <h4 className="text-white mb-0">🤖 AI Code Review Assistant</h4>

        <div className="d-flex align-items-center gap-3">

          {/* Theme toggle */}
          <button
            className="btn btn-sm btn-outline-light"
            title="Toggle dark/light mode"
            onClick={() => setDark((d) => !d)}
          >
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>

          {/* Profile link */}
          <Link
            to="/profile"
            className="text-white text-decoration-none"
            title="My Profile"
          >
            👤 {userName}
          </Link>

          <button className="btn btn-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;