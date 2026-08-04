import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { getFlavorBySlug, getRelatedFlavors } from "../data/flavors";
import { useCart } from "../context/CartContext";
import ShopFlavorCard from "./shop/ShopFlavorCard";

export default function FlavorDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  const flavor = getFlavorBySlug(slug);
  const related = flavor ? getRelatedFlavors(flavor.id) : [];

  if (!flavor) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EB] px-6 text-center">
        <h1 className="text-3xl font-black uppercase">Flavor Not Found</h1>
        <p className="mt-4 text-[#6B5A4D]">
          This scoop doesn't exist on our menu yet.
        </p>
        <Link
          to="/flavors"
          className="mt-8 inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-6 py-3 text-sm font-black uppercase shadow-[4px_4px_0_#000] hover:bg-amber-400"
        >
          <ArrowLeft size={16} />
          Back to Flavors
        </Link>
      </main>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(flavor.id);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <main className="min-h-screen bg-[#FFF8EB] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-sm font-black uppercase text-[#6B5A4D] hover:text-[#FF6B2D]"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            {flavor.badge && (
              <span className="absolute -top-3 left-6 z-10 rounded-full border-[3px] border-[#3A2418] bg-[#FFD33D] px-4 py-1 text-xs font-black uppercase shadow-[4px_4px_0_#3A2418]">
                {flavor.badge}
              </span>
            )}

            <div
              className="flex aspect-square max-h-[420px] items-center justify-center rounded-[32px] border-[3px] border-[#3A2418] shadow-[8px_8px_0_#3A2418] sm:max-h-[480px]"
              style={{ background: flavor.color }}
            >
              <img
                src={flavor.image}
                alt={flavor.name}
                className="h-[55%] w-auto object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col"
          >
            <span className="inline-flex w-fit rounded-full border-[3px] border-[#3A2418] bg-white px-4 py-1 text-xs font-black uppercase tracking-wide text-[#6B5A4D]">
              {flavor.category}
            </span>

            <h1 className="mt-4 text-3xl font-black uppercase leading-tight text-[#2D1C14] sm:text-4xl lg:text-5xl">
              {flavor.name}
            </h1>

            <p className="mt-5 text-base leading-7 text-[#6B5A4D] sm:text-lg">
              {flavor.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase text-[#2D1C14] ring-2 ring-[#3A2418]/20">
                {flavor.size}
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase text-[#2D1C14] ring-2 ring-[#3A2418]/20">
                Fresh Daily
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase text-[#2D1C14] ring-2 ring-[#3A2418]/20">
                Premium Ingredients
              </span>
            </div>

            <p className="mt-8 text-4xl font-black text-[#FF6B2D] sm:text-5xl">
              ₹{flavor.price}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 rounded-full border-[3px] border-[#3A2418] px-4 py-2">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-xl font-black leading-none"
                >
                  −
                </button>
                <span className="min-w-[24px] text-center font-black">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="text-xl font-black leading-none"
                >
                  +
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAdd}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-[#FF6B2D] px-6 py-3 text-sm font-black uppercase text-white shadow-[5px_5px_0_#3A2418] transition hover:-translate-y-0.5 sm:flex-none sm:px-8"
              >
                {added ? (
                  <>
                    <Check size={18} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <Plus size={18} />
                    Add to Cart
                  </>
                )}
              </motion.button>

              <Link
                to="/cart"
                className="flex items-center justify-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-white px-6 py-3 text-sm font-black uppercase shadow-[4px_4px_0_#3A2418] transition hover:bg-amber-100 sm:px-8"
              >
                <ShoppingBag size={18} />
                View Cart
              </Link>
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <section className="mt-20 sm:mt-24">
            <h2 className="text-2xl font-black uppercase sm:text-3xl">
              You May Also Like
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((item) => (
                <ShopFlavorCard key={item.id} flavor={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
