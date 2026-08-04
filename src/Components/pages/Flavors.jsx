import { useState } from "react";
import { flavors } from "../../data/flavors";
import ShopFlavorCard from "../shop/ShopFlavorCard";

export default function Flavors() {
  const categories = [
    "All Flavors",
    "Chocolate",
    "Classic",
    "Premium",
    "Fruit",
    "Coffee",
    "Kids",
    "Sorbet",
  ];

  const [selected, setSelected] = useState("All Flavors");

  const visible =
    selected === "All Flavors"
      ? flavors
      : flavors.filter((item) => item.category === selected);

  return (
    <main className="min-h-screen bg-[#FFF8EB]">
      <section className="mx-auto max-w-5xl px-4 pt-20 text-center sm:px-6 sm:pt-24">
        <div className="flex justify-center">
          <span className="inline-flex items-center rounded-full border-[3px] border-[#3A2418] bg-[#FFD23F] px-5 py-1.5 text-[11px] font-black uppercase tracking-wide text-[#341A11] shadow-[4px_4px_0_#3A2418] sm:px-6 sm:py-2 sm:text-xs">
            Scoop Specials
          </span>
        </div>

        <h1 className="cartoon-title mt-5 text-[2rem] leading-[0.92] sm:mt-6 sm:text-[3rem] lg:text-[4rem]">
          CHOOSE YOUR{" "}
          <span className="text-[#FF6D2D] italic">SCOOP</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#6B5C4E] sm:mt-8 sm:text-lg sm:leading-8">
          Indulge in our craft collection of artisanal flavours. Every pint is
          made with premium ingredients and frozen to perfection for the ultimate
          creamy experience.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`rounded-full border-[3px] border-[#3A2418] px-4 py-2 text-xs font-black uppercase shadow-[3px_3px_0_#3A2418] transition-all duration-300 hover:-translate-y-0.5 sm:px-6 sm:py-2.5 sm:text-sm ${
                selected === cat
                  ? "bg-[#FF6D2D] text-white"
                  : "bg-white text-[#341A11] hover:bg-[#FFD23F]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-6 px-4 pb-20 sm:mt-16 sm:grid-cols-2 sm:gap-8 sm:px-6 lg:grid-cols-3 lg:pb-24">
        {visible.map((flavor) => (
          <ShopFlavorCard key={flavor.id} flavor={flavor} />
        ))}
      </section>
    </main>
  );
}
