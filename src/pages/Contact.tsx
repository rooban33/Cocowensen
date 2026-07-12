import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { MapPin, Mail, Phone, Clock, Building2, Globe, CheckCircle, Factory } from "lucide-react";
import heroFarm from "@/assets/hero-coconut-farm.jpg";

const contactInfo = [
  { icon: Building2, label: "Company", value: "Cocowensen (Pvt) Ltd" },
  { icon: Factory, label: "Manufacturing Address", value: "215B, Vinayakapuram,Athanur,Rasipuram,Namakkal dt-637001." },
  { icon: MapPin, label: "Sales Office", value: "Kalvarijos Gatve 7-202, LT-46349 Kaunas, Lithuania." , mobile: "+31 684002546"},
  { icon: Mail, label: "Email", value: "cocowensen@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 7418285259" },
  { icon: Globe, label: "Export Inquiries", value: "exports@cocowensen.com" }
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", company: "", country: "", product: "", message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", company: "", country: "", product: "", message: "" });
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroFarm} alt="Contact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
        </div>
        <div className="relative container mx-auto px-4 z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold text-primary-foreground"
          >
            Get in Touch with Cocowensen
          </motion.h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left - Info */}
            <ScrollReveal direction="left">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-8">Contact Information</h2>
                <div className="space-y-6">
                  {contactInfo.map((c) => (
                    <div key={c.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <c.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-body text-xs text-muted-foreground uppercase tracking-wider">{c.label}</p>
                        <p className="font-body text-foreground font-medium">{c.value}</p>
                        {c.mobile && (
                          <p className="font-body text-foreground font-medium">{c.mobile}</p>
                        )}
                      </div>
                      
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Right - Form */}
            <ScrollReveal direction="right">
              <div className="bg-card rounded-2xl p-8 shadow-organic">
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <CheckCircle className="w-16 h-16 text-primary mb-4" />
                      <h3 className="font-display text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                      <p className="font-body text-muted-foreground">Thank you for reaching out. We'll get back to you shortly.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="font-body text-xs font-medium text-muted-foreground block mb-1.5">Full Name *</label>
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-background border border-border font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                          />
                        </div>
                        <div>
                          <label className="font-body text-xs font-medium text-muted-foreground block mb-1.5">Email *</label>
                          <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-background border border-border font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                          />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="font-body text-xs font-medium text-muted-foreground block mb-1.5">Company Name</label>
                          <input
                            type="text"
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-background border border-border font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                          />
                        </div>
                        <div>
                          <label className="font-body text-xs font-medium text-muted-foreground block mb-1.5">Country</label>
                          <input
                            type="text"
                            value={form.country}
                            onChange={(e) => setForm({ ...form, country: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-background border border-border font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="font-body text-xs font-medium text-muted-foreground block mb-1.5">Product Interest</label>
                        <select
                          value={form.product}
                          onChange={(e) => setForm({ ...form, product: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-background border border-border font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                        >
                          <option value="">Select a product</option>
                          <option>Coco Peat Blocks</option>
                          <option>Coco Fibre</option>
                          <option>Coco Chips</option>
                          <option>Grow Bags</option>
                          <option>Coir Pith</option>
                          <option>Custom Blend</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-body text-xs font-medium text-muted-foreground block mb-1.5">Message *</label>
                        <textarea
                          required
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-background border border-border font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-body font-semibold hover:scale-[1.02] transition-transform shadow-organic"
                      >
                        Send Message
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      {/* <section className="pb-24">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden shadow-organic bg-muted h-80 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="font-body text-muted-foreground">Map placeholder — Colombo, Sri Lanka</p>
                <p className="font-body text-xs text-muted-foreground mt-1">Embed your Google Maps iframe here</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section> */}
    </div>
  );
};

export default Contact;
