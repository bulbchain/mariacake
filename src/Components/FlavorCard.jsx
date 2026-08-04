import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const patterns = [
  "pattern-stripes",
  "pattern-arcs",
  "pattern-rays",
  "pattern-grid",
];

export default function FlavorCard({ flavor }) {
  const pattern = patterns[(flavor.id - 1) % patterns.length];

  return (
    <Link to={`/flavors/${flavor.slug}`} className="group block">
      <motion.div
        whileHover={{ y: -8, rotate: -1 }}
        transition={{ type: "spring", stiffness: 250 }}
        className="cursor-pointer"
      >
        <div
          className="relative flex h-[160px] w-full items-center justify-center overflow-hidden rounded-[24px] border-[3px] border-black shadow-[5px_5px_0_#000] sm:h-[180px] lg:h-[200px]"
          style={{ backgroundColor: flavor.color }}
        >
          <div
            className={`absolute inset-0 ${pattern} pointer-events-none opacity-20`}
          />

          <img
            src={flavor.image}
            alt={flavor.name}
            className="relative z-10 h-20 w-auto object-contain transition duration-300 group-hover:scale-110 sm:h-24 lg:h-28"
          />
        </div>

        <h3 className="mt-3 line-clamp-2 text-center text-xs font-black uppercase leading-tight tracking-wide text-[#2D1C14] sm:text-sm">
          {flavor.name}
        </h3>

        <p className="mt-1 text-center text-sm font-black text-[#FF6B2D]">
          ₹{flavor.price}
        </p>
      </motion.div>
    </Link>
  );
}
