import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-dark px-4"
      style={{ height: "65px" }}
    >
      <div className="container-fluid">
        <h4 className="text-white mb-0">
          AI Code Review Assistant
        </h4>

        <div className="d-flex align-items-center">
          <span className="text-white me-3">
            Welcome, Shivansh
          </span>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;