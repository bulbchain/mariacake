import pint1 from "../assets/pint-1.png";

import pint3 from "../assets/pint-3.png";

import pint5 from "../assets/pint-5.png";


export default function RawFlavorBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="grid grid-cols-1 items-center gap-4 border-y-2 border-foreground/80 py-5 md:grid-cols-3 md:divide-x-2 md:divide-foreground/80">
          <h2 className="font-display text-2xl font-black uppercase leading-none md:pr-6">
            Types of
            <br />
            Raw Flavor
          </h2>
          <p className="text-sm text-muted-foreground md:px-6">
            We improve flavor consistency, boost and balance taste profiles, and increase the
            perception of creamy mouthfeel.
          </p>
          <div className="flex items-center gap-3 md:pl-6">
            <div className="flex -space-x-2">
              {[pint1, pint3, pint5].map((p, i) => (
                <span
                  key={i}
                  className="grid h-9 w-9 place-items-center overflow-hidden rounded-full border-2 border-foreground bg-cream"
                >
                  <img src={p} alt="" aria-hidden loading="lazy" className="h-7 w-7 object-contain" />
                </span>
              ))}
            </div>
            <div className="rounded-full border-2 border-accent px-3 py-1 text-center">
              <p className="font-display text-sm font-black leading-none">1800 +</p>
              <p className="text-[10px] uppercase text-muted-foreground">Customer Reviews</p>
            </div>
          </div>
        </div>
      </section>
  );}