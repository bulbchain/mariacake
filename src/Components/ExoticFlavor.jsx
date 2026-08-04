import { ArrowLeft, ArrowRight } from "lucide-react";

import pint1 from "../assets/pint-1.png";
import pint2 from "../assets/pint-2.png";
import pint3 from "../assets/pint-3.png";
import pint4 from "../assets/pint-4.png";
import pint5 from "../assets/pint-5.png";

// const flavors = [
//   { img: pint1, name: "Vanilla Chai", bg: "bg-[#FFD54F]", shape: "rounded-2xl" },
//   { img: pint2, name: "Moroccan Honey", bg: "bg-[#F9B6C7]", shape: "rounded-[3rem]" },
//   { img: pint3, name: "Turkish Mocha", bg: "bg-[#FFE082]", shape: "rounded-full" },
//   { img: pint4, name: "Spicy PB Caramel", bg: "bg-[#B9F6CA]", shape: "rounded-2xl" },
//   { img: pint5, name: "Deep Chocolate", bg: "bg-[#D1C4E9]", shape: "rounded-[3rem]" },
// ];

const flavors = [
  {img: pint1,name: "Vanilla Chai",bg: "bg-[#FFD43B]", // Bright Yellow 
  shape: "rounded-2xl",
  },
  {img: pint2,name: "Moroccan Honey",bg: "bg-[#FF8FAB]", // Bright Pink
    shape: "rounded-[3rem]",
  },
  {img: pint3,name: "Turkish Mocha",bg: "bg-[#FFB703]", // Golden Orange
    shape: "rounded-full",
  },
  {img: pint4,name: "Spicy PB Caramel",bg: "bg-[#80ED99]", // Bright Mint Green
    shape: "rounded-2xl",
  },
  {img: pint5,name: "Deep Chocolate",bg: "bg-[#C77DFF]", // Vibrant Purple
    shape: "rounded-[3rem]",
  },
];

export default function ExoticFlavor() {
  return (
    <section className="py-16">

      <div className="mx-auto flex max-w-7xl items-center gap-6 px-5">

        <h2 className="text-3xl font-black uppercase tracking-tight md:text-4xl">
          Exotic Flavors
        </h2>

        <span className="h-[2px] flex-1 bg-black/20" />

        <div className="flex gap-3">

          <button className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-black transition hover:bg-amber-400">
            <ArrowLeft size={18} />
          </button>

          <button className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-black transition hover:bg-amber-400">
            <ArrowRight size={18} />
          </button>

        </div>

      </div>

      <div className="mt-10 space-y-8">

        <Marquee direction="left" flavors={flavors} />

        <Marquee direction="right" flavors={flavors} />

      </div>

    </section>
  );
}

function Marquee({ direction, flavors }) {
  const items =
    direction === "left"
      ? flavors
      : [...flavors].reverse();

  return (
    <div className="overflow-hidden">

      <div
        className={
          direction === "left"
            ? "marquee-track-left flex"
            : "marquee-track-right flex"
        }
      >
        {[...items, ...items, ...items].map((item, index) => (
          <FlavorCard
            key={`${item.name}-${index}`}
            item={item}
          />
        ))}
      </div>

    </div>
  );
}

function FlavorCard({ item }) {
  return (
    <div className="mx-4 w-44 shrink-0">

      <div
        className={`grid h-52 place-items-center border-[3px] border-black p-5 shadow-[6px_6px_0_#000] ${item.bg} ${item.shape}`}
      >
        <img
          src={item.img}
          alt={item.name}
          className="h-36 w-36 object-contain transition duration-300 hover:scale-110"
        />
      </div>

      <p className="mt-4 text-center text-sm font-black uppercase tracking-wide">
        {item.name}
      </p>

    </div>
  );
}