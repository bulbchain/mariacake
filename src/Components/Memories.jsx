import { useState } from "react";
import { ChevronRight, Clock, MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HERO_MEDIA, STORE_LOCATIONS } from "../data/flavors";
import { CookieSketch } from "./CookieSketches";

export default function Memories() {
  const [shopsOpen, setShopsOpen] = useState(false);

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:gap-14 md:px-8 lg:py-20"
      >
        <div className="overflow-hidden rounded-[28px] border-[4px] border-[#3A2418] bg-[#FFE8C2] shadow-[8px_8px_0_#3A2418]">
          <img
            src={HERO_MEDIA.lifestyle}
            alt="Baker holding a warm wooden tray of freshly baked cookies inside Maria's Cookie House"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div>
          <div className="flex items-center gap-3">
            <h2 className="cartoon-title text-3xl leading-[1.02] sm:text-4xl md:text-5xl">
              Cookies baked
            </h2>
            <CookieSketch className="h-12 w-12 sm:h-14 sm:w-14" />
          </div>
          <h2 className="cartoon-title mt-1 text-3xl leading-[1.02] sm:text-4xl md:text-5xl">
            to spark warm
            <br />
            memories.
          </h2>

          <p className="mt-5 max-w-md text-base font-medium leading-7 text-[#5E4B3E]">
            From late-night chocolate cravings to weekend family tins, every
            batch comes straight off our stone ovens crisp on the edge and
            molten in the middle.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/flavors"
              className="group inline-flex items-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#3A2418] transition-all hover:-translate-y-0.5 hover:bg-[#ea660d]"
            >
              Explore Cookies
              <ChevronRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <button
              type="button"
              onClick={() => setShopsOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-white px-5 py-3 text-sm font-bold text-[#3A2418] shadow-[4px_4px_0_#3A2418] transition-all hover:-translate-y-0.5 hover:bg-[#FACC15]"
            >
              <MapPin size={17} />
              Find Bakehouses
            </button>
          </div>
        </div>
      </motion.section>

      {/* Store Locations Modal */}
      <AnimatePresence>
        {shopsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShopsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2418]/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[28px] border-[3px] border-[#3A2418] bg-[#FFF8EB] p-6 shadow-[8px_8px_0_#3A2418] sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="bakehouse-modal-title"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="bakehouse-modal-title"
                    className="text-2xl font-bold text-[#2D1C14]"
                  >
                    Visit Our Bakehouses
                  </h3>
                  <p className="mt-1 text-sm text-[#6B5A4D]">
                    Stop by for warm tray drops fresh from the oven.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShopsOpen(false)}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#3A2418] bg-white text-[#3A2418] hover:bg-[#FACC15]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {STORE_LOCATIONS.map((shop) => (
                  <div
                    key={shop.name}
                    className="rounded-2xl border-2 border-[#3A2418]/20 bg-white p-4"
                  >
                    <p className="text-base font-bold text-[#2D1C14]">
                      {shop.name}
                    </p>
                    <p className="mt-1 flex items-start gap-2 text-sm text-[#5E4B3E]">
                      <MapPin size={15} className="mt-0.5 shrink-0 text-[#F97316]" />
                      {shop.address}
                    </p>
                    <p className="mt-1.5 flex items-center gap-2 text-xs font-medium text-[#6B5A4D]">
                      <Clock size={14} className="shrink-0 text-[#3A2418]" />
                      {shop.hours} · {shop.freshDrop}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
