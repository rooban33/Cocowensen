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
          Who are we
        </motion.p>
      </div>
    </section>

    {/* Company Story */}
    <section className="py-24 bg-nature-gradient">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div>
              {/* <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-3 block">Our Story</span> */}
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">Who are we</h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Cocowensen is a trusted Indian supplier of high quality coir-based products, built on a strong foundation of manufacturing excellence, quality, and global customer service. Backed by three manufacturing units in India and a dedicated team of five experienced partners, we are committed to supplying high-quality coco peat, coir fiber, coir chips, grow bags, and other coir products to customers across the world.
                 </p>
              <p className="font-body text-muted-foreground leading-relaxed">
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
                To deliver world-class products directly from our manufacturing facilities to international buyers with complete transparency, consistent quality, and reliable service.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <div className="bg-card rounded-2xl p-10 shadow-organic h-full">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">What Makes Us Different</h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                Unlike many exporters who rely on intermediaries or brokers, Cocowensen works directly with customers worldwide. From the initial enquiry to production, quality inspection, documentation, shipment, and final delivery, our team manages every stage of the export process.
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
              <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-3 block">Team</span>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">Business Functions</h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                At Cocowensen, every process is led by a dedicated partner with the expertise to drive operational excellence. Clearly defined responsibilities ensure focused leadership and effective management across the organization.</p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Each individual partner is responsible for a specific business function. including,
                 </p>
              <ul className="space-y-3 font-body text-muted-foreground" style={{ paddingTop: "10px" }}>
                {[
                  "Domestic Procurement & Market Development",
                  "Manufacturing & Quality Assurance",
                  "Procurement & Supply Chain",
                  "Finance & Accounts",
                  "International Sales & Marketing",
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