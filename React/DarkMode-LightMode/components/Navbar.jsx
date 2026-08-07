import { Link } from "react-router";
import { useTheme } from "../src/context/theme-context";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/about" className="nav-link">
          About
        </Link>
        <Link to="/blog" className="nav-link">
          Blog
        </Link>
      </div>

      <div className="mode-switch">
        <label>
          <input
            type="checkbox"
            onChange={toggleTheme}
            checked={theme === "dark"}
          />
                  <span className="slider"></span>

        </label>
      </div>
    </nav>
  );
}

export default Navbar;
