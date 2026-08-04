import { Check, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function ShopFlavorCard({ flavor }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(flavor.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <Link to={`/flavors/${flavor.slug}`} className="block h-full">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25 }}
        className="relative flex h-full flex-col overflow-visible rounded-[24px] border-[3px] border-[#3A2418] bg-[#FFF7EB] p-4 shadow-[6px_6px_0_#3A2418] sm:p-5"
      >
        {flavor.badge && (
          <div className="absolute -top-3 right-4 rounded-full border-[3px] border-[#3A2418] bg-[#FFD33D] px-3 py-0.5 text-[10px] font-black uppercase tracking-wide shadow-[3px_3px_0_#3A2418] sm:-top-4 sm:right-5 sm:px-4 sm:py-1 sm:text-[11px]">
            {flavor.badge}
          </div>
        )}

        <div
          className="flex h-[150px] items-center justify-center overflow-hidden rounded-[20px] sm:h-[165px]"
          style={{ background: flavor.color }}
        >
          <motion.img
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.25 }}
            src={flavor.image}
            alt={flavor.name}
            className="h-[110px] w-auto object-contain drop-shadow-lg sm:h-[120px]"
          />
        </div>

        <h2 className="mt-4 line-clamp-1 text-lg font-black uppercase leading-tight tracking-tight text-[#2D1C14] sm:text-xl">
          {flavor.name}
        </h2>

        <p className="mt-2 line-clamp-2 min-h-[40px] flex-1 text-sm leading-6 text-[#6B5A4D] sm:min-h-[48px] sm:text-[14px] sm:leading-6">
          {flavor.description}
        </p>

        <div className="mt-4 flex items-end justify-between gap-2 sm:mt-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#6B5A4D]">
              {flavor.size}
            </p>
            <h3 className="text-2xl font-black leading-none text-[#FF6B2D] sm:text-3xl">
              ₹{flavor.price}
            </h3>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className="flex shrink-0 items-center gap-1.5 rounded-full border-[3px] border-[#3A2418] bg-[#FF6B2D] px-3 py-2 text-[11px] font-black uppercase tracking-wide text-white shadow-[4px_4px_0_#3A2418] transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#3A2418] active:translate-y-[1px] active:shadow-none sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
          >
            {added ? (
              <>
                <Check size={14} />
                Added
              </>
            ) : (
              <>
                <Plus size={14} />
                Add
              </>
            )}
          </motion.button>
        </div>
      </motion.article>
    </Link>
  );
}
