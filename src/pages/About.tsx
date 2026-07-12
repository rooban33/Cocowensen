import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { Target, Eye } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";
import galleryProcessing from "@/assets/gallery-processing.jpg";
import galleryPlantation from "@/assets/gallery-plantation.jpg";

// ─── Process Steps ────────────────────────────────────────────────────────────

// ─── Page ─────────────────────────────────────────────────────────────────────

const About = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="relative h-[60vh] min-h-[400px] flex items-center">
      <div className="absolute inset-0">
        <img src={aboutHero} alt="About Cocowensen" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
      </div>
      <div className="relative container mx-auto px-4 z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl md:text-5xl font-bold text-primary-foreground"
        >
          About Cocowensen
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-lg text-primary-foreground/80 mt-4 max-w-xl"
        >
          Our story, our mission, and the journey from coconut plantation to your greenhouse.
        </motion.p>
      </div>
    </section>

    {/* Company Story */}
    <section className="py-24 bg-nature-gradient">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div>
              <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-3 block">Our Story</span>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">From Husks to Growth</h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Cocowensen was born from a simple belief: that the humble coconut husk holds the key to sustainable agriculture. Founded in 2010 in Sri Lanka — the heart of coconut country — we set out to transform this natural byproduct into world-class growing media.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                Today, we work directly with coconut farming communities, ensuring fair sourcing while processing raw husks into premium coco peat, coco fibre, coco chips, and grow bags that help growers worldwide achieve better yields sustainably.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div className="rounded-2xl overflow-hidden shadow-organic">
              <img src={galleryPlantation} alt="Coconut plantation" className="w-full h-80 object-cover" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10">
          <ScrollReveal>
            <div className="bg-card rounded-2xl p-10 shadow-organic h-full">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                To provide the world's highest-quality coconut-based growing media while supporting sustainable practices, empowering local communities, and enabling modern agriculture to thrive naturally.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <div className="bg-card rounded-2xl p-10 shadow-organic h-full">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                To be the world's most trusted name in coconut-based substrates — pioneering innovation in sustainable growing solutions that nourish plants and protect the planet.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>


    {/* Manufacturing */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="rounded-2xl overflow-hidden shadow-organic">
              <img src={galleryProcessing} alt="Processing facility" className="w-full h-80 object-cover" />
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div>
              <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-3 block">Manufacturing</span>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">State-of-the-Art Processing</h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Our modern facilities use advanced machinery to wash, dry, grade, and compress coconut coir into consistent, high-quality products. Every batch undergoes rigorous quality control.
              </p>
              <ul className="space-y-3 font-body text-muted-foreground">
                {[
                  "Triple-washed for low EC levels",
                  "Precision-graded particle sizes",
                  "Hydraulic compression for efficient shipping",
                  "Quality tested to international standards",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  </div>
);

export default About;