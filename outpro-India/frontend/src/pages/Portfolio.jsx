import { useEffect, useState } from "react";
import api from "../api";
import SectionTitle from "../components/SectionTitle";

export default function Portfolio() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/content/portfolio").then((res) => setItems(res.data));
  }, []);

  return (
    <div className="container page-top">
      <SectionTitle
        eyebrow="Portfolio"
        title="Selected work that reflects scale, structure, and premium delivery."
        description="A showcase of sports, corporate, and brand activation projects."
      />

      <div className="portfolio-grid">
        {items.map((item) => (
          <article key={item._id} className="portfolio-card">
            <img src={item.image} alt={item.title} />
            <div className="portfolio-body">
              <span className="tag">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <strong>{item.result}</strong>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}