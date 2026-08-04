import { ChevronRight, MapPin } from "lucide-react";
import person from "../assets/person.jpg";
import pint3 from "../assets/pint-3.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Memories() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8 }}
      className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:gap-12 md:px-8 lg:py-24"
    >
      <motion.img
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        src={person}
        alt="Smiling man holding an ice cream cone"
        loading="lazy"
        width={800}
        height={912}
        className="w-full rounded-[28px] border-[4px] border-black object-cover shadow-[8px_8px_0_#000] sm:rounded-[30px]"
      />

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="cartoon-title text-3xl uppercase leading-[1.05] sm:text-4xl md:text-5xl lg:text-6xl">
          We offer
          <span className="ml-3 inline-flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-black bg-[#FFD54F] align-middle shadow-[3px_3px_0_#000] sm:h-14 sm:w-14">
            <img src={pint3} className="h-8 w-8 object-contain sm:h-10 sm:w-10" alt="" />
          </span>
          <br />
          Icecream that
          <br />
          evoke memories.
        </h2>

        <p className="mt-5 max-w-md text-[15px] font-semibold leading-7 tracking-wide text-gray-700 sm:mt-6">
          You will have a great time with our delicious desserts. Delight in
          exquisite ice cream, from elegant desserts, which reflect quality.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            to="/flavors"
            className="group inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-6 py-3 text-sm font-black uppercase tracking-wide shadow-[4px_4px_0_#000] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[6px_6px_0_#000]"
          >
            View Flavors
            <ChevronRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <button className="inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-[#FFF7E8] px-5 py-3 text-sm font-black uppercase tracking-wide transition-all duration-300 hover:bg-amber-200">
            <MapPin size={18} />
            Find Shops
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
}
