import express from "express";
import Service from "../models/Service.js";
import Portfolio from "../models/Portfolio.js";
import Testimonial from "../models/Testimonial.js";

const router = express.Router();

router.get("/services", async (req, res) => {
  const services = await Service.find().sort({ createdAt: -1 });
  res.json(services);
});

router.get("/portfolio", async (req, res) => {
  const portfolio = await Portfolio.find().sort({ createdAt: -1 });
  res.json(portfolio);
});

router.get("/testimonials", async (req, res) => {
  const testimonials = await Testimonial.find().sort({ createdAt: -1 });
  res.json(testimonials);
});

export default router;