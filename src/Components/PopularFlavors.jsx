import { ChevronRight } from "lucide-react";
import FlavorCard from "./FlavorCard";
import HeartSketch from "./HeartSketch";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { flavors } from "../data/flavors";

export default function PopularFlavors() {
  const popularFlavors = flavors.slice(0, 6);

  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-center md:justify-between"
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="flex items-center gap-2"
        >
          <HeartSketch animateOnView />
          <h2 className="text-xl font-black uppercase tracking-tight sm:text-2xl md:text-3xl lg:text-4xl">
            Popular Scoop Flavors
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.96 }}
        >
          <Link
            to="/flavors"
            className="group inline-flex w-fit items-center gap-2 rounded-full border-[3px] border-black bg-white px-5 py-2.5 text-sm font-black uppercase tracking-wide shadow-[4px_4px_0_#000] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[6px_6px_0_#000]"
          >
            View Flavors
            <ChevronRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
        {popularFlavors.map((flavor) => (
          <FlavorCard key={flavor.id} flavor={flavor} />
        ))}
      </div>
    </motion.section>
  );
}
