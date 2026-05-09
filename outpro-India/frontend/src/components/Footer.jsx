import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Outpro.India</h3>
          <p>
            A premium event management brand built for sports events,
            corporate leagues, and adventure activations.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Jaipur, Rajasthan</p>
          <p>info@outpro.india</p>
          <p>+91 00000 00000</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Outpro.India. All rights reserved.</p>
      </div>
    </footer>
  );
}