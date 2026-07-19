import { Link, useLocation } from "react-router-dom";

const navItems = [
  { to: "/dashboard",  label: "📊 Dashboard" },
  { to: "/projects",   label: "📁 Projects" },
  { to: "/upload",     label: "💻 Upload Code" },
  { to: "/reviews",    label: "🤖 AI Reviews" },
  { to: "/profile",    label: "👤 My Profile" },
  { to: "/admin",      label: "🛡️ Admin" },
];

function Sidebar() {
  const location = useLocation();
  const role = localStorage.getItem("role");

  const filteredItems = navItems.filter(item => {
    if (item.to === "/admin") {
      return role === "ADMIN";
    }
    return true;
  });

  return (
    <div
      className="bg-dark text-white p-4 d-flex flex-column"
      style={{ minHeight: "100vh", width: "220px", flexShrink: 0 }}
    >
      <h5 className="mb-4 text-white-50 text-uppercase" style={{ fontSize: "12px", letterSpacing: "1px" }}>
        Navigation
      </h5>

      <ul className="nav flex-column gap-1">
        {filteredItems.map(({ to, label }) => {
          const active = location.pathname === to;
          return (
            <li className="nav-item" key={to}>
              <Link
                to={to}
                className={`nav-link px-3 py-2 rounded ${
                  active
                    ? "bg-primary text-white fw-semibold"
                    : "text-white-50"
                }`}
                style={{ transition: "background 0.2s" }}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;