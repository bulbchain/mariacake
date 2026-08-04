import { motion } from "framer-motion";

const path = `
M21 39
C15 34 8 25 8 18
C8 10 14 8 18 11
C20 13 21 17 22 19
C22 16 24 10 30 9
C37 8 40 14 39 20
C38 28 32 34 21 39
`;

export default function HeartSketch() {
  return (
    <motion.div
      initial={{ rotate: -18, scale: 0.8 }}
      whileInView={{
        rotate: -12,
        scale: [1, 1.08, 1],
      }}
      viewport={{ once: false, amount: 0.8 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className="relative h-10 w-10"
    >
      <svg
        viewBox="0 0 48 48"
        className="absolute inset-0"
        fill="none"
      >
        {/* Layer 1 */}
        <motion.path
          d={path}
          stroke="#FDE68A"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-3,3) rotate(-3 24 24)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.8 }}
          transition={{
            duration: 0.9,
            ease: "easeInOut",
          }}
        />

        {/* Layer 2 */}
        <motion.path
          d={path}
          stroke="#FDBA74"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-1.5,1.5) rotate(-1 24 24)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.8 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: "easeInOut",
          }}
        />

        {/* Layer 3 */}
        <motion.path
          d={path}
          stroke="#F97316"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.8 }}
          transition={{
            duration: 0.9,
            delay: 0.3,
            ease: "easeInOut",
          }}
        />
      </svg>
    </motion.div>
  );
}