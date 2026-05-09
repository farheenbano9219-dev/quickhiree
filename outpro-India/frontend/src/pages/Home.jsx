import { Link } from "react-router-dom";
import { FiArrowRight, FiShield, FiActivity, FiStar } from "react-icons/fi";
import SectionTitle from "../components/SectionTitle";

const stats = [
  { value: "100+", label: "Events Executed" },
  { value: "50+", label: "Corporate Clients" },
  { value: "25+", label: "Adventure Activations" },
  { value: "5★", label: "Client Satisfaction" }
];

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="pill">Premium Sports & Adventure Events</span>
            <h1>
              We design powerful event experiences for brands, teams, and
              communities.
            </h1>
            <p>
              Outpro.India delivers end-to-end execution for sports
              tournaments, corporate leagues, and brand activations with a
              premium, modern approach.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start a Project <FiArrowRight />
              </Link>
              <Link to="/portfolio" className="btn btn-secondary">
                View Portfolio
              </Link>
            </div>

            <div className="hero-mini">
              <div><FiShield /> Reliable execution</div>
              <div><FiActivity /> Fast operations</div>
              <div><FiStar /> Premium brand experience</div>
            </div>
          </div>

          <div className="hero-card">
            <div className="glass-card">
              <h3>Built for impact</h3>
              <p>Sports, adventure, and corporate event solutions with a strong brand presence.</p>
              <div className="highlight-box">
                <span>Event Strategy</span>
                <span>Operations</span>
                <span>Sponsorship</span>
                <span>Branding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container section-space">
        <SectionTitle
          eyebrow="What We Do"
          title="Complete event management, from concept to execution."
          description="We combine planning, creativity, and operations to deliver memorable experiences that look premium and run smoothly."
        />

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Sports Events</h3>
            <p>Tournaments, leagues, marathons, school sports days, and athletic meets.</p>
          </div>
          <div className="feature-card">
            <h3>Corporate Leagues</h3>
            <p>Professional event formats for company teams, employee engagement, and brand value.</p>
          </div>
          <div className="feature-card">
            <h3>Brand Activations</h3>
            <p>High-engagement physical experiences that connect your brand with the audience.</p>
          </div>
        </div>
      </section>
    </div>
  );
}