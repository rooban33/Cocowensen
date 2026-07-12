import { motion } from "framer-motion";

const leaves = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  left: `${10 + i * 15}%`,
  delay: i * 1.2,
  duration: 6 + i * 0.8,
  size: 18 + (i % 3) * 8,
}));

const FloatingLeaves = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {leaves.map((leaf) => (
      <motion.div
        key={leaf.id}
        initial={{ y: -50, opacity: 0, rotate: 0 }}
        animate={{
          y: ["0%", "100%"],
          opacity: [0, 0.4, 0.4, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: leaf.duration,
          delay: leaf.delay,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute"
        style={{ left: leaf.left }}
      >
        <svg width={leaf.size} height={leaf.size * 1.4} viewBox="0 0 20 28">
          <path d="M10 0 Q5 10 2 18 Q5 22 10 28 Q15 22 18 18 Q15 10 10 0Z" fill="hsl(142, 40%, 45%)" opacity="0.6" />
          <line x1="10" y1="2" x2="10" y2="26" stroke="hsl(142, 35%, 35%)" strokeWidth="0.5" />
        </svg>
      </motion.div>
    ))}
  </div>
);

export default FloatingLeaves;
