import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { ArrowRight } from "lucide-react";

// ─── Config — edit this array to add / remove / reorder items ────────────────

interface LookingForItem {
  label: string;
  path: string;
  accent: boolean;
  subProductId?: string;
}

const LOOKING_FOR_ITEMS: LookingForItem[] = [
  { label: "Low EC Coco Peat",       path: "/products/coco-peat",   accent: false, subProductId: "blocks" },
  { label: "Get a Quotation",        path: "/contact",              accent: true  },
  { label: "Coco Fibres",            path: "/products/fibres",      accent: false },
  { label: "Grow Bags",              path: "/products/coco-peat",   accent: false, subProductId: "growbags" },
  { label: "Buffered Coco Peat",     path: "/products/coco-peat",   accent: false, subProductId: "blocks" },
  { label: "Contact Us",             path: "/contact",              accent: true  },
  { label: "Coco Chips",             path: "/products/coco-chips",  accent: false, subProductId: "chips-8-16" },
  { label: "5 kg Blocks",            path: "/products/coco-peat",   accent: false, subProductId: "blocks" },
  { label: "650g Blocks",            path: "/products/coco-peat",   accent: false, subProductId: "650grams" },
  { label: "Washed Coco Peat",       path: "/products/coco-peat",   accent: false, subProductId: "blocks" },
  // { label: "Export Documentation",   path: "/quality",              accent: false },
  // { label: "Coir Yarn",              path: "/products/fibres",      accent: false },
  { label: "Quality Certifications", path: "/quality",              accent: false },
  // { label: "Hydroponic Substrates",  path: "/products/coco-peat",   accent: false, subProductId: "growbags" },
  { label: "Samples",                path: "/contact",              accent: true  },
  { label: "Coco Pith",              path: "/products/coco-peat",   accent: false, subProductId: "blocks" },
  { label: "Husk Chips",             path: "/products/coco-chips",  accent: false, subProductId: "chips-10-20" },
  { label: "Our Products",           path: "/products",             accent: false },
];

const ROW_SIZES = [4, 5, 4, 5];

// ─── Component ────────────────────────────────────────────────────────────────

const LookingFor = () => {
  const navigate = useNavigate();

  const handleItemClick = (item: LookingForItem) => {
    if (item.subProductId) {
      navigate(`${item.path}?subProduct=${item.subProductId}`);
      return;
    }
    navigate(item.path);
  };

  const rows: typeof LOOKING_FOR_ITEMS[] = [];
  let idx = 0;
  for (const size of ROW_SIZES) {
    rows.push(LOOKING_FOR_ITEMS.slice(idx, idx + size));
    idx += size;
  }
  if (idx < LOOKING_FOR_ITEMS.length) {
    rows.push(LOOKING_FOR_ITEMS.slice(idx));
  }

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-3">
            What are you looking for?
          </h2>
          <p className="font-body text-muted-foreground text-center mb-14 max-w-md mx-auto text-sm">
            Tap any topic to jump straight there.
          </p>
        </ScrollReveal>

        <div className="flex flex-col items-center gap-4">
          {rows.map((row, rowIdx) => (
            <motion.div
              key={rowIdx}
              className={`flex flex-wrap justify-center gap-3 ${rowIdx % 2 === 1 ? "md:ml-12" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: rowIdx * 0.08, ease: "easeOut" }}
            >
              {row.map((item, itemIdx) => (
                <motion.button
                  key={item.label}
                  onClick={() => handleItemClick(item)}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 420, damping: 20 }}
                  initial={{ opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className={`
                    inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full
                    font-body text-sm font-medium
                    border transition-all duration-200 cursor-pointer
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
                    ${item.accent
                      ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90 shadow-organic"
                      : "bg-card text-foreground border-border hover:border-primary hover:text-primary hover:bg-primary/5 shadow-sm"
                    }
                  `}
                  style={{ fontSize: [12, 13, 14, 13, 12][itemIdx % 5] + "px" }}
                >
                  {item.label}
                  {item.accent && <ArrowRight size={13} className="opacity-80" />}
                </motion.button>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LookingFor;