import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HERO_MEDIA } from "../data/flavors";
import { CookieSketch, OvenSteamSketch } from "./CookieSketches";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
      <div className="hero-band relative overflow-hidden rounded-[28px] border-[3px] border-[#3A2418] px-6 py-10 shadow-[8px_8px_0_#3A2418] sm:px-10 md:px-14 md:py-14">
        <div className="grid items-center gap-10 md:grid-cols-[1.12fr_0.88fr]">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#3A2418]">
              <span>Maria&apos;s Cookie House</span>
              <span aria-hidden="true">·</span>
              <span>Baked after you order</span>
            </p>

            <h1 className="cartoon-title text-[2.7rem] leading-[0.95] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Warm cookies.
              <br />
              Gooey centers.
              <br />
              Pure crunch.
            </h1>

            <p className="mt-6 max-w-md text-base font-medium leading-7 text-[#2D1C14]/90 sm:text-lg">
              Never premade—every batch enters our oven only after your order is
              placed, crafted with real brown butter, ancient millets, and zero
              artificial flavors.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/flavors"
                  className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-[#3A2418] bg-white px-7 py-3.5 text-base font-bold text-[#3A2418] shadow-[4px_4px_0_#3A2418] transition-all hover:bg-[#3A2418] hover:text-[#FFF8EB]"
                >
                  Shop Cookies
                  <ChevronRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>

              <Link
                to="/box-builder"
                className="inline-flex items-center whitespace-nowrap border-b-2 border-[#3A2418] pb-1 text-base font-bold text-[#3A2418] transition-colors hover:border-white hover:text-white"
              >
                Build a Custom Box (Up to 20% off)
              </Link>
            </div>
          </motion.div>

          {/* Right Cookie Stack Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center"
          >
            {/* Floating hand-drawn steam rising above the warm stack */}
            <div className="pointer-events-none absolute -top-9 right-10 z-20 hidden sm:block">
              <OvenSteamSketch className="h-14 w-20" />
            </div>

            {/* Hand-drawn bitten cookie doodle */}
            <div className="pointer-events-none absolute -bottom-5 -left-2 z-20 sm:left-2">
              <CookieSketch className="h-16 w-16 sm:h-20 sm:w-20" />
            </div>

            <div className="relative h-[340px] w-full max-w-[310px] overflow-hidden rounded-[28px] border-[4px] border-[#3A2418] bg-[#F8CF62] shadow-[10px_10px_0_#3A2418] sm:h-[400px] sm:max-w-[340px] md:h-[440px] md:max-w-[360px]">
              <img
                src={HERO_MEDIA.stack}
                alt="Tall stack of thick sea salt chocolate chip cookies with melted dark chocolate pulls"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}