import { useEffect, useState } from "react";
import api from "../api";
import SectionTitle from "../components/SectionTitle";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get("/content/services").then((res) => setServices(res.data));
  }, []);

  return (
    <div className="container page-top">
      <SectionTitle
        eyebrow="Services"
        title="Everything needed to plan, manage, and execute events."
        description="From strategy to final delivery, our services are designed for premium sports and brand experiences."
      />

      <div className="cards-grid">
        {services.map((service) => (
          <div key={service._id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.shortDescription}</p>
            <ul>
              {service.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}