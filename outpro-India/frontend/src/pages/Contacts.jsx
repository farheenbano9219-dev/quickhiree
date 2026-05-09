import { useState } from "react";
import api from "../api";
import SectionTitle from "../components/SectionTitle";

const initialState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  serviceInterestedIn: "",
  message: ""
};

export default function Contact() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setStatus("Sending...");
      await api.post("/contact", form);
      setStatus("Message sent successfully.");
      setForm(initialState);
    } catch (error) {
      setStatus(error?.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div className="container page-top">
      <SectionTitle
        eyebrow="Contact"
        title="Let’s build your next event."
        description="Send your requirement and we will get back with a tailored plan."
      />

      <div className="contact-grid">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} />
          <input name="email" type="email" placeholder="Email Address" value={form.email} onChange={handleChange} />
          <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
          <input name="company" placeholder="Company / Organization" value={form.company} onChange={handleChange} />
          <input name="serviceInterestedIn" placeholder="Service Interested In" value={form.serviceInterestedIn} onChange={handleChange} />
          <textarea name="message" rows="6" placeholder="Tell us about your event..." value={form.message} onChange={handleChange} />
          <button className="btn btn-primary" type="submit">Send Inquiry</button>
          <p className="form-status">{status}</p>
        </form>

        <div className="content-card">
          <h3>Why choose Outpro.India?</h3>
          <p>Premium brand presentation</p>
          <p>Strong logistics and operations</p>
          <p>Sports and adventure expertise</p>
          <p>Corporate-friendly execution</p>
        </div>
      </div>
    </div>
  );
}