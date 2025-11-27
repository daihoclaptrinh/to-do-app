import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  marginRight: "12px",
  textDecoration: "none",
  fontWeight: isActive ? "bold" : "normal",
  color: isActive ? "#1976d2" : "#333",
});

function Navbar() {
  return (
    <nav
      style={{
        marginBottom: "16px",
        borderBottom: "1px solid #ddd",
        paddingBottom: "8px",
      }}
    >
      <NavLink to="/" style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/contact" style={linkStyle}>
        Contact
      </NavLink>
      <NavLink to="/message" style={linkStyle}>
        Message
      </NavLink>
    </nav>
  );
}

export default Navbar;
