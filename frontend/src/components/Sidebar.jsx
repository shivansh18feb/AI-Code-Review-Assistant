import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white p-4"
      style={{
        minHeight: "100vh",
        width: "240px",
      }}
    >
      <h2 className="mb-5">Menu</h2>

      <ul className="nav flex-column">

        <li className="nav-item mb-3">
          <Link
            to="/dashboard"
            className="nav-link text-white"
          >
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link
            to="/projects"
            className="nav-link text-white"
          >
            Projects
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link
            to="/upload"
            className="nav-link text-white"
          >
            Upload Code
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link
            to="/reviews"
            className="nav-link text-white"
          >
            AI Reviews
          </Link>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;