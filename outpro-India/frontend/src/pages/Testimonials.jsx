 import { useEffect, useState } from "react";
import api from "../api";
import SectionTitle from "../components/SectionTitle";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    api.get("/content/testimonials").then((res) => setTestimonials(res.data));
  }, []);

  return (
    <div className="container page-top">
      <SectionTitle
        eyebrow="Testimonials"
        title="Trusted by clients who value smooth execution."
        description="A few words from partners and clients."
      />

      <div className="cards-grid">
        {testimonials.map((t) => (
          <div key={t._id} className="testimonial-card">
            <div className="stars">{"★".repeat(t.rating)}</div>
            <p>“{t.message}”</p>
            <h3>{t.name}</h3>
            <span>{t.role} · {t.company}</span>
          </div>
        ))}
      </div>
    </div>
  );
}