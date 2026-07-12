import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Droplets, Leaf, Globe, Sprout, Sun } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingLeaves from "@/components/FloatingLeaves";
import LookingFor from "./LookingFor.js";
import heroImage from "@/assets/hero-coconut-farm.jpg";
import logo from "@/assets/logo.png";
import { useRef } from "react";
import { productCategories } from "../../conf/products.js";
import InteractiveLeaves from "./Interactiveleaves.js";

const products = productCategories.map((category) => ({
  name: category.categoryName,
  img: category.cardImage,
  path: `/products/${category.categoryKey}`,
}));

const advantages = [
  { icon: Droplets, title: "Superior Water Retention", desc: "Holds up to 10x its weight in water, reducing irrigation needs." },
  { icon: Sprout, title: "Optimal Root Growth", desc: "Excellent aeration promotes strong and healthy root development." },
  { icon: Sun, title: "Natural & Renewable", desc: "100% organic and sustainably sourced from coconut husks." },
  { icon: Globe, title: "Global Standard", desc: "Meets international quality standards for commercial horticulture." },
];

const PROCESS_STEPS = [
  {
    id: "collection",
    label: "Raw Material Collection",
    desc: "Coconut husks sourced directly from partner farms across Sri Lanka, ensuring traceability and fair compensation for farmers.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
        <ellipse cx="20" cy="27" rx="12" ry="7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M8 27c0-3.87 5.373-7 12-7s12 3.13 12 7" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M20 20V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M20 13c0 0-4-3-4-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M20 13c0 0 4-3 4-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M12 31h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "shredding",
    label: "Shredding",
    desc: "Industrial shredders break down husks into fibrous material, separating long fibres from the fine peat-like coir dust.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
        <circle cx="20" cy="20" r="5.5" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M20 5v5M20 30v5M5 20h5M30 20h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M9.4 9.4l3.54 3.54M27.06 27.06l3.54 3.54M9.4 30.6l3.54-3.54M27.06 12.94l3.54-3.54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "raw",
    label: "Raw Products",
    desc: "Material is classified into coco peat, long coir fibre, and coco chips — three distinct substrates with different horticultural applications.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
        <rect x="7" y="25" width="26" height="7" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="10" y="17" width="20" height="7" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="13" y="9" width="14" height="7" rx="2" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    id: "conversion",
    label: "Conversion",
    desc: "Coco peat is triple-washed to reduce EC, precisely dried to ≤15% moisture, and hydraulically compressed into uniform blocks and grow bags.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
        <path d="M10 13h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M26 9l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 27H10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M14 23l-4 4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    id: "qa",
    label: "Quality Assurance",
    desc: "Every batch is lab-tested for EC, pH, moisture content, and particle size distribution before it's approved for packing.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
        <path d="M20 4L8 9v10c0 7 5.25 13.5 12 15 6.75-1.5 12-8 12-15V9L20 4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M14 20l4 4 8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "packing",
    label: "Packing",
    desc: "Compressed blocks and grow bags are shrink-wrapped in UV-stable polyethylene, palletised, and labelled to international export standards.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
        <path d="M6 12l14-7 14 7v16l-14 7L6 28V12z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M6 12l14 7 14-7M20 19v14" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M13 8.5l14 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "logistics",
    label: "Logistics & Transport",
    desc: "Containerised shipments dispatched to 30+ countries via our network of freight partners, with full documentation and phytosanitary certification.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
        <rect x="3" y="14" width="22" height="15" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M25 19h7l5 6v6H25V19z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <circle cx="10" cy="31" r="3" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="30" cy="31" r="3" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M9 14V9h12v5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

// ─── Process Timeline ─────────────────────────────────────────────────────────

const ProcessTimeline = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative">
      {/* Desktop */}
      <div className="hidden lg:block">
        <div className="relative h-1 mx-auto mb-0" style={{ maxWidth: "calc(100% - 80px)" }}>
          <div className="absolute inset-0 rounded-full bg-border" />
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-primary origin-left"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          />
        </div>
        <div className="grid grid-cols-7 gap-1 -mt-[22px]">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.13, ease: "easeOut" }}
              className="group flex flex-col items-center text-center relative"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.25 + i * 0.13, ease: "backOut" }}
                className="relative z-10 w-11 h-11 rounded-full bg-background border-2 border-primary/30 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300 flex items-center justify-center text-primary/60 group-hover:text-primary shadow-sm flex-shrink-0"
              >
                {step.icon}
                <span className="absolute inset-0 rounded-full ring-0 group-hover:ring-4 ring-primary/15 transition-all duration-300" />
              </motion.div>
              <p className="font-display text-[11px] font-semibold text-muted-foreground group-hover:text-foreground transition-colors duration-200 mt-3 leading-tight px-1">
                {step.label}
              </p>
              <span className="font-body text-[10px] text-primary/50 mt-1 font-semibold">0{i + 1}</span>
              <div className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-52 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-250 ease-out z-50">
                <div className="bg-card border border-border rounded-2xl shadow-card-hover p-4 text-left">
                  <p className="font-display text-xs font-bold text-foreground mb-1.5">{step.label}</p>
                  <p className="font-body text-[11px] text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-border" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="flex flex-col lg:hidden gap-0">
        {PROCESS_STEPS.map((step, i) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
            transition={{ duration: 0.4, delay: i * 0.09, ease: "easeOut" }}
            className="flex gap-5 group"
          >
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-11 h-11 rounded-full bg-background border-2 border-primary/30 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300 flex items-center justify-center text-primary/60 group-hover:text-primary shadow-sm">
                {step.icon}
              </div>
              {i < PROCESS_STEPS.length - 1 && (
                <motion.div
                  className="w-px bg-border flex-1 my-1"
                  initial={{ scaleY: 0 }}
                  animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.09 + 0.3 }}
                  style={{ originY: 0, minHeight: "32px" }}
                />
              )}
            </div>
            <div className="pb-7 pt-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-body text-[10px] text-primary font-bold">0{i + 1}</span>
                <p className="font-display text-sm font-bold text-foreground">{step.label}</p>
              </div>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const Index = () => (
  <div className="overflow-hidden">

    {/* 0 — Hero (full bleed image, no bg class needed) */}
    {/* 0 — Hero */}
    <section className="relative min-h-screen flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Coconut plantation"
          className="w-full h-full object-cover"
        />
        {/* Strong gradient overlay — dark at bottom-left where text sits, lighter at top-right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.48) 45%, rgba(0,0,0,0.15) 100%)",
          }}
        />
      </div>

      <FloatingLeaves />

      {/* Content */}
      <div className="relative container mx-auto px-6 md:px-10 py-36 z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          {/* Accent line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 56 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="h-[3px] bg-primary mb-7 rounded-full"
          />


          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5"
            style={{ color: "#ffffff" }}
          >
            Rooted in Nature,{" "}Delivered with 
            <span className="text-primary"> Trust</span>{" "}
            
          </motion.h1>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-body font-semibold hover:scale-105 active:scale-95 transition-transform shadow-organic text-sm md:text-base"
            >
              Explore Products <ArrowRight size={17} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-semibold text-sm md:text-base transition-all hover:bg-white/10"
              style={{
                border: "1.5px solid rgba(255,255,255,0.5)",
                color: "rgba(255,255,255,0.92)",
              }}
            >
              Contact Us
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div
          className="w-6 h-10 rounded-full flex justify-center pt-2"
          style={{ border: "1.5px solid rgba(255,255,255,0.4)" }}
        >
          <div
            className="w-1 h-2.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.7)" }}
          />
        </div>
      </motion.div>
    </section>

   <section className="py-24 bg-background relative overflow-hidden">
  <InteractiveLeaves count={65} primaryColor="#4a7c59" accentColor="#2d5a3d" />
  <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <Leaf className="w-10 h-10 text-primary mx-auto mb-6" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              About COCOWENSEN
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              We are a dedicated exporter of premium coir-based products, including coir fibre, cocopeat, coco blocks, and coco chips, serving global markets. With a strong focus on quality, consistency, and sustainability, our products are carefully processed to meet international standards and are widely used in agriculture, horticulture, hydroponics, and industrial applications. We understand the diverse requirements of international buyers and ensure every shipment meets precise specifications. Backed by reliable sourcing, strict quality control, and efficient logistics, COCOWENSEN is committed to building long-term partnerships by delivering dependable, eco-friendly products that support growth across global markets.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* 2 — Why Coco · bg-section-alt (subtle tint) */}
    <section className="py-24 bg-section-alt">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-16">
            Why Coco-Based Growing Media?
          </h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((a, i) => (
            <ScrollReveal key={a.title} delay={i * 0.1}>
              <div className="bg-background rounded-2xl p-8 shadow-organic hover:shadow-card-hover transition-shadow duration-300 text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <a.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">{a.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{a.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* 3 — Process · bg-background (white) */}
    <section className="py-24 bg-background overflow-visible">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-3">
            Our Process
          </h2>
          <p className="font-body text-muted-foreground text-center mb-20 max-w-lg mx-auto">
            From the coconut farm to your greenhouse — every step handled with precision.
            <span className="block mt-1 text-xs text-primary/60 font-body">Hover each stage to learn more</span>
          </p>
        </ScrollReveal>
        <ProcessTimeline />
      </div>
    </section>

    {/* 5 — Looking For · bg-background (white) */}
    {/* LookingFor renders its own <section> with bg-nature-gradient internally;
        override it to bg-background so it follows the alternating rhythm.
        Wrap in a div that resets the bg so LookingFor's inner section inherits. */}
    <div className="[&>section]:bg-background">
      <LookingFor />
    </div>

    {/* 6 — Global Reach · bg-section-alt */}
    <section className="py-24 bg-section-alt">
      <div className="container mx-auto px-4 text-center">
        <ScrollReveal>
          <Globe className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Global Export Reach</h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto mb-8">
            From India's finest coconut plantations to greenhouses across Europe, North America, Asia, and the Middle East — Cocowensen delivers quality worldwide.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap justify-center gap-4">
            {["Europe", "North America", "Asia Pacific", "Middle East", "Africa", "South America"].map((r) => (
              <span key={r} className="px-6 py-3 rounded-full bg-background border border-border font-body text-sm font-medium text-foreground shadow-sm">
                {r}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* 7 — CTA Banner · bg-coconut-gradient (always the accent closer) */}
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-coconut-gradient" />
      <FloatingLeaves />
      <div className="relative container mx-auto px-4 text-center z-10">
        <ScrollReveal>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Grow with Cocowensen?
          </h2>
          <p className="font-body text-primary-foreground/80 max-w-lg mx-auto mb-8">
            Partner with us for premium coconut-based growing media. Contact our export team today.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-primary text-primary-foreground font-body font-semibold hover:scale-105 transition-transform shadow-organic"
          >
            Get in Touch <ArrowRight size={18} />
          </Link>
        </ScrollReveal>
      </div>
    </section>

  </div>
);

export default Index;