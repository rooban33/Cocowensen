import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import heroFarm from "@/assets/hero-coconut-farm.jpg";
import { productCategories } from "../../conf/products.js";

const Products = () => (
  <div className="overflow-hidden">
    <section className="relative h-[45vh] min-h-[320px] flex items-center">
      <div className="absolute inset-0">
        <img src={heroFarm} alt="Our Products" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
      </div>
      <div className="relative container mx-auto px-4 z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl font-bold text-primary-foreground"
        >
          Our Products
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-body text-lg text-primary-foreground/80 mt-4 max-w-xl"
        >
          Premium coconut-based growing media for every horticultural need.
        </motion.p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="space-y-16">
          {productCategories.map((category, index) => (
            <ScrollReveal key={category.categoryKey} delay={0.1}>
              <div className={`grid lg:grid-cols-2 gap-10 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <Link to={`/products/${category.categoryKey}`} className="block rounded-2xl overflow-hidden shadow-organic group">
                    <img
                      src={category.cardImage}
                      alt={category.categoryName}
                      className="w-full h-72 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">{category.categoryName}</h2>
                  <p className="font-body text-muted-foreground leading-relaxed mb-5">{category.cardDescription}</p>
                  <Link
                    to={`/products/${category.categoryKey}`}
                    className="inline-flex items-center gap-2 font-body font-semibold text-primary hover:gap-3 transition-all"
                  >
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Products;
