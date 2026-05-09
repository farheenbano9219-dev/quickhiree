import SectionTitle from "../components/SectionTitle";

export default function About() {
  return (
    <div className="container page-top">
      <SectionTitle
        eyebrow="About Us"
        title="A community-driven company built around sports, adventure, and execution."
        description="Outpro.India focuses on premium event delivery, strong logistics, and a clear brand identity."
      />

      <div className="two-col">
        <div className="content-card">
          <h3>Our Story</h3>
          <p>
            We are a Jaipur-based team with a passion for creating events that
            feel energetic, organized, and unforgettable.
          </p>
          <p>
            Our work combines on-ground execution, vendor coordination,
            sponsorship support, and smooth participant management.
          </p>
        </div>

        <div className="content-card">
          <h3>Mission & Vision</h3>
          <p>
            Our mission is to deliver high-quality sporting and adventure
            experiences with a premium corporate standard.
          </p>
          <p>
            Our vision is to become a trusted event partner for brands,
            institutions, and communities across India.
          </p>
        </div>
      </div>

      <div className="feature-grid mt">
        <div className="feature-card">
          <h3>Mission</h3>
          <p>Deliver reliable and memorable events with premium service quality.</p>
        </div>
        <div className="feature-card">
          <h3>Vision</h3>
          <p>Build a nationally recognized sports and event execution brand.</p>
        </div>
        <div className="feature-card">
          <h3>Values</h3>
          <p>Integrity, speed, teamwork, creativity, and professional execution.</p>
        </div>
      </div>
    </div>
  );
}