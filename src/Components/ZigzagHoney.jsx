  import heroMain from "../assets/hero-main.jpg";
  import pint4 from "../assets/pint-4.png";
  import pint2 from "../assets/pint-2.png";
  import pint1 from "../assets/pint-1.png";
  import peanut from "../assets/peanut.jpg";
    import teal from "../assets/teal.jpg";
  export default function ZigzagHoney() {
  return (
<section className="relative mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-center font-display text-4xl font-black uppercase leading-[0.95] sm:text-6xl md:text-7xl">
          Moroccan
          <img
            src={pint1}
            alt=""
            aria-hidden
            className="mx-2 inline-block h-10 w-10 object-contain align-middle sm:h-14 sm:w-14"
          />
          <br />
          <span className="text-pink">♡</span> Honey Nut
        </h1>

        <div className="mt-8 grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_1.4fr_1fr]">
          <div className="space-y-4">
            <img
              src={peanut}
              alt="Marco spicy peanut butter caramel pint with flying peanuts"
              width={768}
              height={880}
              className="sticker h-52 w-full rounded-3xl object-cover"
            />
            <div className="flex items-center gap-3">
              <img src={pint4} alt="" aria-hidden loading="lazy" className="h-10 w-10 object-contain" />
              <p className="font-display text-sm font-black uppercase leading-tight">
                With
                <br />
                Vanilla Essence
              </p>
            </div>
          </div>

          <img
            src={heroMain}
            alt="Marco vanilla and caramel ice cream pints with a bowl of ice cream"
            width={1200}
            height={912}
            className="sticker w-full rounded-3xl object-cover"
          />

          <img
            src={teal}
            alt="Marco lime chili freeze pint with limes and ice"
            loading="lazy"
            width={768}
            height={880}
            className="sticker hidden h-64 w-full rounded-3xl object-cover md:block"
          />
        </div>
      </section>
  );
      }
      
      