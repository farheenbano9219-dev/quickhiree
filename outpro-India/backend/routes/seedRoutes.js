import express from "express";
import Service from "../models/Service.js";
import Portfolio from "../models/Portfolio.js";
import Testimonial from "../models/Testimonial.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const serviceCount = await Service.countDocuments();
    const portfolioCount = await Portfolio.countDocuments();
    const testimonialCount = await Testimonial.countDocuments();

    if (serviceCount === 0) {
      await Service.insertMany([
        {
          title: "Sports Event Management",
          shortDescription: "End-to-end planning and execution for sports events.",
          description:
            "We manage tournaments, leagues, school sports, and corporate sporting experiences with premium on-ground execution.",
          icon: "🏆",
          highlights: ["Venue setup", "Scheduling", "Referees", "Operations"]
        },
        {
          title: "Adventure & Outdoor Activations",
          shortDescription: "High-energy brand and community adventure events.",
          description:
            "We design safe and memorable adventure experiences that build engagement, excitement, and participation.",
          icon: "⛰️",
          highlights: ["Safety planning", "Adventure logistics", "Team engagement", "Brand activations"]
        },
        {
          title: "Corporate Leagues",
          shortDescription: "Professional sports leagues for companies and teams.",
          description:
            "From inter-office leagues to executive sports events, we handle concept, execution, and experience design.",
          icon: "💼",
          highlights: ["Corporate branding", "Multi-team ops", "Employee engagement", "Prize management"]
        },
        {
          title: "Brand Activations",
          shortDescription: "Events that connect brands with people in a powerful way.",
          description:
            "We create immersive activations that increase visibility, interaction, and brand recall.",
          icon: "✨",
          highlights: ["Concept development", "Audience engagement", "Sponsorship support", "On-ground execution"]
        }
      ]);
    }

    if (portfolioCount === 0) {
      await Portfolio.insertMany([
        {
          title: "City Marathon Activation",
          category: "Sports Event",
          image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
          result: "12,000+ participants engaged",
          description: "Managed route operations, registration flow, volunteer coordination, and event branding."
        },
        {
          title: "Corporate Football League",
          category: "Corporate Sports",
          image: "https://images.unsplash.com/photo-1431324155629-1a6deb1de26b?auto=format&fit=crop&w=1200&q=80",
          result: "8 teams, seamless execution",
          description: "Built a premium corporate league format with schedule management and live coordination."
        },
        {
          title: "Adventure Brand Weekend",
          category: "Brand Activation",
          image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1200&q=80",
          result: "High brand recall",
          description: "Created an immersive outdoor activation with curated adventure challenges and brand touchpoints."
        }
      ]);
    }

    if (testimonialCount === 0) {
      await Testimonial.insertMany([
        {
          name: "Rahul Mehta",
          role: "Marketing Head",
          company: "Corporate Client",
          message:
            "Outpro.India delivered a professional and premium event experience from planning to execution.",
          rating: 5
        },
        {
          name: "Ayesha Khan",
          role: "Sports Coordinator",
          compayny: "Academy Partner",
          message:
            "Their operations team was smooth, responsive, and highly organized throughout the tournament.",
          rating: 5
        },
        {
          name: "Vikram Singh",
          role: "Brand Manager",
          company: "Consumer Brand",
          message:
            "The activation they created helped us connect with the audience in a memorable way.",
          rating: 5
        }
      ]);
    }

    res.json({ message: "Seed data added successfully." });
  } catch (error) {
    res.status(500).json({ message: "Seeding failed", error: error.message });
  }
});

export default router;