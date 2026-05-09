import { Link, NavLink } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" }
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <div className="brand-mark">O</div>
          <div>
            <h1>Outpro.India</h1>
            <p>Sports & Adventure Event Management</p>
          </div>
        </Link>

        <nav className="nav-links">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className="nav-link">
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="btn btn-primary">
          Get a Quote <FiArrowRight />
        </Link>
      </div>
    </header>
  );
}