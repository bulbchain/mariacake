import pint1 from "../assets/pint-1.png";
import pint2 from "../assets/pint-2.png";
import pint3 from "../assets/pint-3.png";
import pint4 from "../assets/pint-4.png";
import pint5 from "../assets/pint-5.png";
import { motion } from "framer-motion";

const pints = [pint1, pint3, pint2, pint4, pint5];

export default function ColdCreamy() {
  return (
    <section className="relative overflow-hidden bg-[#FFF8EB] py-12 md:py-20">

      <div className="flex justify-center">
  <motion.h2
    initial={{ opacity: 0, scale: 0.92, y: 40 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8 }}
    className="
      cold-title
      px-3
      text-center
      text-[clamp(2.5rem,9vw,10rem)]
      leading-none
      md:whitespace-nowrap
    "
  >
    SWEET COLD CREAMY
  </motion.h2>
</div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="
          relative
          mx-auto
          -mt-4
          flex
          max-w-7xl
          items-end
          justify-center
          gap-2
          px-3
          sm:-mt-6
          sm:gap-4
          md:-mt-10
          md:gap-6
          lg:-mt-16
        "
      >
        {pints.map((p, index) => (
          <motion.img
            key={index}
            src={p}
            alt="Ice cream pint"
            whileHover={{
              y: -10,
              rotate: index % 2 === 0 ? -4 : 4,
            }}
            transition={{ duration: 0.3 }}
            className="
              h-20
              w-auto
              object-contain
              sm:h-28
              md:h-40
              lg:h-52
            "
          />
        ))}
      </motion.div>

    </section>
  );
}