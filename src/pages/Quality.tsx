import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { Shield, Award, CheckCircle, Microscope, Leaf, Target, Beaker, ThumbsUp } from "lucide-react";
import heroFarm from "@/assets/hero-coconut-farm.jpg";
import galleryProcessing from "@/assets/gallery-processing.jpg";

const qualityChecks = [
  { title: "EC Level Testing", desc: "Every batch is tested to ensure electrical conductivity is below 0.5 mS/cm for washed products.", icon: Beaker },
  { title: "pH Monitoring", desc: "Consistent pH levels maintained between 5.5–6.5 for optimal plant growth.", icon: Microscope },
  { title: "Particle Size Grading", desc: "Precision screening ensures uniform particle distribution for each product line.", icon: CheckCircle },
  { title: "Moisture Analysis", desc: "Controlled drying processes to achieve ideal moisture content for compression and storage.", icon: Shield },
];

const usps = [
  { title: "Direct Source", desc: "We own and operate our supply chain from plantation to port.", icon: Leaf },
  { title: "Custom Blends", desc: "Tailored substrate mixes to match specific crop requirements.", icon: Target },
  { title: "Consistent Quality", desc: "Batch-to-batch uniformity backed by lab testing and quality certifications.", icon: Award },
  { title: "Trusted Globally", desc: "Exported to 30+ countries with repeat orders from major greenhouse operators.", icon: ThumbsUp },
];

const processSteps = [
  { step: "01", title: "Sourcing", desc: "Mature coconut husks collected from certified plantations across Sri Lanka." },
  { step: "02", title: "Washing & Treatment", desc: "Triple-washed with fresh water to remove salts, tannins, and impurities." },
  { step: "03", title: "Grading & Processing", desc: "Mechanical separation into peat, fibre, and chips with precision grading." },
  { step: "04", title: "Quality Testing", desc: "Lab-tested for EC, pH, moisture, and pathogen levels before packaging." },
  { step: "05", title: "Compression & Packing", desc: "Hydraulic compression into blocks and bags for efficient shipping." },
  { step: "06", title: "Export Ready", desc: "Palletized and containerized to international shipping standards." },
];

const Quality = () => (
  <div className="overflow-hidden">
    {/* Hero */}
    <section className="relative h-[50vh] min-h-[350px] flex items-center">
      <div className="absolute inset-0">
        <img src={heroFarm} alt="Quality at Cocowensen" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
      </div>
      <div className="relative container mx-auto px-4 z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl font-bold text-primary-foreground"
        >
          Quality Assurance
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-body text-lg text-primary-foreground/80 mt-4 max-w-xl"
        >
          Uncompromising quality from plantation to greenhouse — every batch, every time.
        </motion.p>
      </div>
    </section>

    {/* Why High Quality */}
    <section className="py-24 bg-nature-gradient">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-3 block">Our Commitment</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Why Our Products Stand Out</h2>
            <p className="font-body text-muted-foreground leading-relaxed">
              Quality isn't an afterthought — it's built into every step of our process. From hand-selected raw materials to lab-tested final products, we ensure that what reaches your greenhouse is nothing short of premium.
            </p>
          </div>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {qualityChecks.map((q, i) => (
            <ScrollReveal key={q.title} delay={i * 0.1}>
              <div className="bg-background rounded-2xl p-8 shadow-organic hover:shadow-card-hover transition-shadow duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <q.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{q.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{q.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Manufacturing Process */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div>
              <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-3 block">Process</span>
              <h2 className="font-display text-3xl font-bold text-foreground mb-8">From Husk to Harvest-Ready</h2>
              <div className="space-y-6">
                {processSteps.map((s, i) => (
                  <motion.div
                    key={s.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <span className="font-display text-2xl font-bold text-primary/20 flex-shrink-0 w-10">{s.step}</span>
                    <div>
                      <h4 className="font-display text-base font-semibold text-foreground">{s.title}</h4>
                      <p className="font-body text-sm text-muted-foreground mt-1">{s.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div className="rounded-2xl overflow-hidden shadow-organic">
              <img src={galleryProcessing} alt="Quality processing" className="w-full h-full object-cover" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Why Choose Us (USP) */}
    <section className="py-24 bg-section-alt">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-16">Why Choose Cocowensen</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {usps.map((u, i) => (
            <ScrollReveal key={u.title} delay={i * 0.1}>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <u.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{u.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{u.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Certifications */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="bg-card rounded-2xl p-12 shadow-organic text-center max-w-3xl mx-auto">
            <Award className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Certifications & Standards</h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Our products are manufactured in compliance with international horticultural standards. We continuously invest in quality improvements to exceed industry benchmarks.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["ISO 9001:2015", "RHP Certified", "OMRI Listed", "GAP Compliant"].map((cert) => (
                <span key={cert} className="px-5 py-2.5 rounded-full bg-primary/10 font-body text-sm font-medium text-primary">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </div>
);

export default Quality;
