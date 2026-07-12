import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { productsByCategoryKey } from "../../../conf/products.js";
import NotFound from "../NotFound";
import "./Product.css";

interface TypeSpec {
  label: string;
  value: string;
}

interface ProductType {
  typeName: string;
  description: string;
  tags?: string[];
  specs: TypeSpec[];
}

interface SubProduct {
  id: string;
  subProductName: string;
  tagline: string;
  image: string;
  types: ProductType[];
}

interface ProductCategory {
  categoryKey: string;
  categoryName: string;
  breadcrumb: string;
  subtitle: string;
  heroImage: string;
  overviewTitle: string;
  overview: string;
  overviewImage: string;
  subProductsTitle?: string;
  subProductsSubtitle?: string;
  ctaTitle: string;
  ctaDescription: string;
  subProducts?: SubProduct[];
  specs?: TypeSpec[];
}

const TypeModal = ({
  subProduct,
  onClose,
}: {
  subProduct: SubProduct;
  onClose: () => void;
}) => {
  const [typeIndex, setTypeIndex] = useState(0);
  const current = subProduct.types[typeIndex];
  const prevType = typeIndex === 0 ? subProduct.types.length - 1 : typeIndex - 1;
  const nextType = typeIndex === subProduct.types.length - 1 ? 0 : typeIndex + 1;
  


  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        <motion.div
          className="relative w-full max-w-2xl max-h-[90vh] bg-background rounded-2xl sm:rounded-3xl shadow-2xl overflow-y-auto"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            aria-label="Close"
          >
            <X size={16} className="text-foreground" />
          </button>

          <div className="px-4 sm:px-8 pt-8 pb-4 border-b border-border">
            <p className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-1">
              {subProduct.subProductName}
            </p>
            <h2 className="font-display text-2xl font-bold text-foreground">
              {current.typeName} Type
            </h2>
            <div className="flex flex-wrap gap-2 mt-4">
              {subProduct.types.map((type, index) => (
                <button
                  key={`${subProduct.id}-${type.typeName}`}
                  onClick={() => setTypeIndex(index)}
                  className={`relative px-5 py-2 rounded-full font-body text-sm font-medium transition-colors duration-200 ${
                    typeIndex === index
                      ? "bg-primary text-primary-foreground shadow-organic"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {type.typeName}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={typeIndex}
              initial={{ opacity: 0, x: typeIndex === 0 ? -24 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: typeIndex === 0 ? 24 : -24 }}
              transition={{ duration: 0.22 }}
              className="px-4 sm:px-8 py-6"
            >
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
                {current.description}
              </p>

              {current.tags && current.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full bg-primary/10 font-body text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <h3 className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-3">
                Specifications
              </h3>
              <div className="bg-card rounded-2xl overflow-hidden border border-border">
                {current.specs.map((spec, index) => (
                  <div
                    key={`${spec.label}-${spec.value}`}
                    className={`flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 px-5 py-3 ${
                      index < current.specs.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <span className="font-body text-sm font-medium text-foreground">{spec.label}</span>
                    <span className="font-body text-sm text-muted-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 px-4 sm:px-8 pb-6">
            <button
              onClick={() => setTypeIndex(prevType)}
              className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft size={16} /> {subProduct.types[prevType].typeName}
            </button>
            <button
              onClick={() => setTypeIndex(nextType)}
              className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {subProduct.types[nextType].typeName} <ChevronRight size={16} />
            </button>
            <Link
              to="/contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-body text-sm font-semibold hover:scale-105 transition-transform shadow-organic"
            >
              Request a Quote <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const ParentProduct = () => {
  const { categoryKey } = useParams();
  const [searchParams] = useSearchParams();
  const product = productsByCategoryKey[categoryKey ?? ""] as ProductCategory | undefined;

  const [typeIndex, setTypeIndex] = useState(0);


  const cocoChipsSpecs = [
  {
    typeName: "Washed",
    description:
      "Low EC coco chips provides a sustainable nuteral PH growing medium for superior aeration and moisture retention.",
    specs: [
      { label: "Block Weight", value: "5 kg ±  5%" },
      { label: "Size (cm)", value: "30 × 30 × 11 cm" },
      { label: "Moisture Content", value: "< 20%" },
      { label: "Yield (per kg)", value: "> 13" },
      { label: "EC", value: "< 0.6 mS/cm" },
      { label: "pH Range", value: "5.5 - 7" },
      {label:"Chip Size",value:"0-4mm, 4-14mm, 8-16mm, 10-20mm"},
      {label:"Packaging", value:"Pallet packing (can be customised as per client requirements)"},
    ],
  },
  {
    typeName: "Unwashed",
    description:
      "Natural EC levels preserved with full water-holding capacity.",
     specs: [
      { label: "Block Weight", value: "5 kg ±  5%" },
      { label: "Size (cm)", value: "30 × 30 × 11 cm" },
      { label: "Moisture Content", value: "< 20%" },
      { label: "Yield (per kg)", value: "> 13" },
      {label:"Chip Size",value:"0-4mm, 4-14mm, 8-16mm, 10-20mm"},
      {label:"Packaging", value:"Pallet packing (can be customised as per client requirements)"},
    ],
  },
];

const currentType = cocoChipsSpecs[typeIndex];

  if (!product) {
    return <NotFound />;
  }

  const [activeSubProduct, setActiveSubProduct] = useState<SubProduct | null>(null);
  const hasSubProducts = !!product.subProducts && product.subProducts.length > 0;
  const hasSpecs = !!product.specs && product.specs.length > 0;

  useEffect(() => {
    if (!hasSubProducts || !product.subProducts) {
      return;
    }

    const requestedSubProduct = searchParams.get("subProduct")?.trim().toLowerCase();
    if (!requestedSubProduct) {
      return;
    }

    const normalize = (value: string) =>
      value
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");

    const matchedSubProduct = product.subProducts.find(
      (subProduct) =>
        subProduct.id.toLowerCase() === requestedSubProduct ||
        normalize(subProduct.subProductName) === requestedSubProduct
    );

    if (matchedSubProduct) {
      setActiveSubProduct(matchedSubProduct);
    }
  }, [hasSubProducts, product.subProducts, searchParams]);

  return (
    <div className="overflow-hidden">
      <section className="relative h-[45vh] min-h-[280px] sm:min-h-[320px] flex items-center">
        <div className="absolute inset-0">
          <img src={product.heroImage} alt={product.categoryName} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
        </div>
        <div className="relative container mx-auto px-4 z-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            className="font-body text-sm text-primary-foreground/70 mb-2"
          >
            <Link to="/products" className="hover:underline">{product.breadcrumb}</Link> / {product.categoryName}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold text-primary-foreground"
          >
            {product.categoryName}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg text-primary-foreground/80 mt-4 max-w-xl"
          >
            {product.subtitle}
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal direction="left">
            <div className="productCard">
              <div className="productDetails">
                <span className="font-body text-xs tracking-widest uppercase text-primary font-semibold mb-3 block">
                  {product.overviewTitle}
                </span>
                <h2 className="font-display text-3xl font-bold text-foreground mb-6">{product.categoryName}</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  {product.overview}
                </p>
              </div>

              <img
                src={product.overviewImage}
                alt={product.categoryName}
                className="w-full h-64 object-cover rounded-2xl shadow-organic productCardImg"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      
      {hasSubProducts && (
        <section className="py-16 md:py-24 bg-section-alt">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <h2 className="font-display text-3xl font-bold text-foreground text-center mb-4">
                {product.subProductsTitle || "Sub Products"}
              </h2>
              <p className="font-body text-muted-foreground text-center mb-12 max-w-lg mx-auto">
                {product.subProductsSubtitle || "Select a sub product to view detailed specifications."}
              </p>
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {product.subProducts?.map((subProduct, index) => (
                <ScrollReveal key={subProduct.id} delay={index * 0.12}>
                  <button
                    onClick={() => setActiveSubProduct(subProduct)}
                    className="group w-full text-left bg-background rounded-2xl shadow-organic hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary overflow-hidden min-h-[320px] md:h-[340px] flex flex-col"
                  >
                    <div className="relative w-full h-44 md:h-[190px] flex-shrink-0 overflow-hidden">
                      <img
                        src={subProduct.image}
                        alt={subProduct.subProductName}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                    </div>

                    <div className="flex flex-col justify-between flex-1 px-6 py-5">
                      <div>
                        <h3 className="font-display text-lg font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors line-clamp-1">
                          {subProduct.subProductName}
                        </h3>
                        <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2">
                          {subProduct.tagline}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-primary font-body text-sm font-semibold">
                        View options{" "}
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </button>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.categoryName === "Coco Chips" && (
  <section className="py-16 md:py-24 bg-section-alt">
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="flex flex-col items-center mb-12">
          <h2 className="font-display text-3xl font-bold text-foreground text-center">
            {product.categoryName} Specifications
          </h2>
          <p className="text-muted-foreground mt-3 text-center max-w-xl">
            Details below are our standard specifications which can be customised as per the client requirements.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border shadow-organic overflow-hidden">
          {/* Tabs */}
          <div className="px-6 pt-6 pb-4 border-b border-border">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">
              Type
            </h3>

            <div className="flex flex-wrap gap-2">
              {cocoChipsSpecs.map((type, index) => (
                <button
                  key={type.typeName}
                  onClick={() => setTypeIndex(index)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    typeIndex === index
                      ? "bg-primary text-primary-foreground shadow-organic"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {type.typeName}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-muted-foreground mb-6">
              {currentType.description}
            </p>

            <div className="space-y-3">
              {currentType.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between border-b border-border pb-2"
                >
                  <span className="font-medium text-foreground">
                    {spec.label}
                  </span>
                  <span className="text-muted-foreground">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
)}


      {!hasSubProducts && hasSpecs && (
        <section className="py-16 md:py-24 bg-section-alt">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="specDiv" style={{"display":"column"}}>
                 <h2 className="font-display text-3xl font-bold text-foreground text-center mb-12">
                Our {product.categoryName} Specifications
              </h2>
              <p>Details below are our standard specifications which can be customised as per the client requirements.</p>
              </div>
             
            </ScrollReveal>
            <div className="max-w-2xl mx-auto bg-card rounded-2xl overflow-hidden border border-border shadow-organic">
              {product.specs?.map((spec, index) => (
                <div
                  key={`${spec.label}-${spec.value}`}
                  className={`flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 px-6 py-4 ${
                    index < product.specs!.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="font-body text-sm font-medium text-foreground">{spec.label}</span>
                  <span className="font-body text-sm text-muted-foreground">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-coconut-gradient">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
              {product.ctaTitle}
            </h2>
            <p className="font-body text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              {product.ctaDescription}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-primary text-primary-foreground font-body font-semibold hover:scale-105 transition-transform shadow-organic"
            >
              Request a Quote <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {hasSubProducts && activeSubProduct && (
        <TypeModal subProduct={activeSubProduct} onClose={() => setActiveSubProduct(null)} />
      )}
    </div>
  );
};

export default ParentProduct;
