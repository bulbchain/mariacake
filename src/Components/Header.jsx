import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ShoppingBag,
} from "lucide-react";
import { flavors as flavorList } from "../data/flavors";

export default function Header() {
  const [hovered, setHovered] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFlavorsOpen, setMobileFlavorsOpen] = useState(false);
  const { count } = useCart();

  const navItems = [
    { name: "Shop", href: "/flavors" },
    { name: "Flavors", href: "/flavors", dropdown: true },
    { name: "Cart", href: "/cart" },
  ];

  const flavors = flavorList.slice(0, 8);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#FFF8EB]/90 backdrop-blur-lg border-b-2 border-[#3A2418]/10"
    >
      <div className="flex items-center justify-between px-4 py-2 md:px-8 md:py-4">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/">
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-gray-900">
              Maria's
            </h1>

            <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.25em] text-gray-700">
              Cakes & Bakes
            </p>
          </Link>
        </motion.div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <motion.div
              key={item.name}
              className="relative"
              onHoverStart={() => setHovered(item.name)}
              onHoverEnd={() => setHovered(null)}
            >
              <Link
                to={item.href}
                className="flex items-center gap-1 text-[15px] font-black uppercase tracking-wide text-gray-900 transition-colors duration-300 hover:text-amber-600"
              >
                {item.name}

                {item.dropdown && (
                  <motion.div
                    animate={{
                      rotate: hovered === item.name ? 180 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                )}
              </Link>

              {hovered === item.name && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-2 left-0 right-0 h-[2px] rounded-full bg-amber-500"
                />
              )}

              {/* Dropdown */}
              <AnimatePresence>
                {item.dropdown && hovered === item.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.25 }}
                    className="absolute left-1/2 top-10 z-50 w-56 -translate-x-1/2 rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl"
                  >
                    {flavors.map((flavor) => (
                      <motion.div
                        key={flavor.slug}
                        whileHover={{ x: 8 }}
                      >
                        <Link
                          to={`/flavors/${flavor.slug}`}
                          className="block rounded-xl px-4 py-3 text-sm font-black uppercase tracking-wide text-gray-800 transition-all duration-300 hover:bg-amber-100 hover:text-amber-600"
                        >
                          {flavor.name}
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-5">
          <motion.div
            whileHover={{ scale: 1.15, rotate: 8 }}
            whileTap={{ scale: 0.9 }}
          >
            <Search
              className="cursor-pointer text-gray-800"
              size={20}
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.15, rotate: 8 }}
            whileTap={{ scale: 0.9 }}
          >
            <Link
              to="/cart"
              className="relative flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-black bg-white shadow-[4px_4px_0_#000] transition hover:bg-amber-400 "
            >
              <ShoppingBag />
              {
                count > 0 &&
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-black text-white" >
                  {count}
                </span> 
              }

            </Link>

          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              to="/flavors"
              className="group inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-7 py-3 text-sm font-black uppercase tracking-wide text-gray-900 shadow-[4px_4px_0_#000] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-[6px_6px_0_#000] active:translate-y-0 active:shadow-[3px_3px_0_#000]"
            >
              Order Now
              <ChevronRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

          {/* Mobile Right Side */}
          <div className="flex items-center gap-1.5 md:hidden">
             <Search size={18} />
            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border-[2px] border-black bg-white shadow-[2px_2px_0_#000]"
            >
              <ShoppingBag size={17} />

              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white">
                  {count}
                </span>
              )}
            </Link>

            {/* Hamburger */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full border-[2px] border-black bg-white shadow-[2px_2px_0_#000]"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>

          </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t bg-white md:hidden"
          >
            <div className="flex flex-col px-5 py-4">

              {navItems.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <>
                      <button
                        onClick={() =>
                          setMobileFlavorsOpen(!mobileFlavorsOpen)
                        }
                        className="flex w-full items-center justify-between py-3 font-medium"
                      >
                        {item.name}

                        <motion.div
                          animate={{
                            rotate: mobileFlavorsOpen ? 180 : 0,
                          }}
                        >
                          <ChevronDown size={18} />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {mobileFlavorsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{
                              opacity: 1,
                              height: "auto",
                            }}
                            exit={{
                              opacity: 0,
                              height: 0,
                            }}
                            className="ml-4 overflow-hidden"
                          >
                            {flavors.map((flavor) => (
                              <Link
                                key={flavor.slug}
                                to={`/flavors/${flavor.slug}`}
                                className="block py-2 text-gray-700 font-black uppercase tracking-wide"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {flavor.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      className="block py-3 font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="mt-6"
              >
                <Link
                  to="/flavors"
                  onClick={() => setMobileMenuOpen(false)}
                  className="group flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-black bg-white py-3 font-black uppercase tracking-wide text-gray-900 shadow-[4px_4px_0_#000] transition-all duration-300 hover:bg-amber-400 hover:shadow-[6px_6px_0_#000]"
                >
                  Order Now
                  <ChevronRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}