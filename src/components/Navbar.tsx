import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "0.5rem 0" }}>
      <Link to="/">Home</Link>
      <Link to="/blog">Blog</Link>
      <Link to="/login">Login</Link>
      <Link to="/admin">Admin</Link>
    </nav>
  );
}

export default Navbar;
