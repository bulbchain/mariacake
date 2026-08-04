import { ChevronRight } from "lucide-react";
import heroPints from "../assets/hero-pints.png";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
export default function Hero() {

    return(
      
        <section className="mx-auto max-w-6xl px-5 pt-24 ">
        <div className="hero-band relative overflow-hidden rounded-2xl px-5 py-8 sm:px-8 md:px-14 md:py-16">
          <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <motion.div
  initial={{ opacity: 0, x: -60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
>
  <h1 className="cartoon-title text-3xl leading-tight uppercase sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
    Making your
    <br />
    sweet dreams
    <br />
    come true.
  </h1>

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.7 }}
    className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center"
  >
    <motion.div
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
    >
      <Link
        to="/flavors"
        className="group inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-6 py-3 text-base font-black uppercase tracking-wide text-gray-900 shadow-[4px_4px_0_#000] transition-all duration-300 hover:shadow-[6px_6px_0_#000] sm:px-8 sm:py-4 sm:text-lg"
      >
        Scoop It Up

        <ChevronRight
          size={20}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </motion.div>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.7 }}
      className="max-w-[18rem] text-[15px] font-semibold leading-7 tracking-[0.04em] text-gray-700"
    >
      Dive into a frozen paradise and let our ice cream take you to a land of
      pure ecstasy.
    </motion.p>
  </motion.div>
</motion.div>

          {/* right div */}
           
            <motion.div
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="mt-8 flex justify-center md:mt-0"
                >
                <div
                  className="
                    relative
                    h-[300px]
                    w-full
                    max-w-[300px]
                    sm:h-[360px]
                    sm:max-w-[320px]
                    md:h-[420px]
                    md:max-w-[340px]
                    overflow-hidden
                    rounded-[28px]
                    border-[4px]
                    border-black
                    bg-[#f8cf62]
                    shadow-[8px_8px_0_rgba(0,0,0,0.15)]
                  "
                >

                    {/* Decorative white doodles */}
                    <div className="absolute right-6 top-5 space-y-2">
                    <div className="h-1 w-8 rotate-45 rounded-full bg-white"></div>
                    <div className="ml-3 h-1 w-5 rotate-45 rounded-full bg-white"></div>
                    <div className="ml-1 h-1 w-6 rotate-45 rounded-full bg-white"></div>
                    </div>

                        <motion.img
                        src={heroPints}
                        alt=""
                        className="
                        absolute
                        left-1/2
                        top-1/2
                        w-[85%]
                        -max-translate-y-1/2
                        -translate-x-1/2
                        -translate-y-1/2
                        object-contain
                        drop-shadow-[0_25px_20px_rgba(0,0,0,0.35)]
                        "
                        />
                  
                </div>
            </motion.div>           
            
          </div>
        </div>
      </section>
    );

}