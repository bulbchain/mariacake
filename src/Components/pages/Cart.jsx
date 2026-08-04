import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  ShieldCheck,
  Truck,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, subtotal, increaseQty, decreaseQty, removeItem } = useCart();

  const shipping = cart.length === 0 || subtotal > 999 ? 0 : 99;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  return (
    <main className="min-h-screen bg-[#FFF8EB] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h1 className="cartoon-title mt-4 text-[2.2rem] leading-[0.92] sm:text-[3rem] lg:text-[4rem]">
          REVIEW YOUR{" "}
          <span className="text-[#FF6D2D] italic">SCOOP</span>
        </h1>

        <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#6B5C4E] sm:text-base">
          Almost there! Double-check your selection before we prepare your
          delicious cakes and desserts.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_0.85fr] lg:gap-10">
          <section className="space-y-4 sm:space-y-5">
            {cart.length === 0 ? (
              <div className="rounded-[28px] border-[3px] border-black bg-white p-10 text-center shadow-[6px_6px_0_#000] sm:p-12">
                <h2 className="text-xl font-black uppercase sm:text-2xl">
                  Your Cart is Empty
                </h2>
                <Link
                  to="/flavors"
                  className="mt-8 inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-8 py-3 text-sm font-black uppercase shadow-[4px_4px_0_#000] transition hover:-translate-y-1 hover:bg-amber-400"
                >
                  Browse Flavors
                  <ChevronRight size={18} />
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <article
                  key={item.id}
                  className="flex items-start gap-3 rounded-[24px] border-[3px] border-black bg-white p-3 shadow-[4px_4px_0_#000] sm:gap-4 sm:rounded-[28px] sm:p-4 sm:shadow-[5px_5px_0_#000]"
                >
                  <Link
                    to={`/flavors/${item.slug}`}
                    className="flex w-20 shrink-0 flex-col items-center sm:w-24"
                  >
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full sm:h-20 sm:w-20"
                      style={{ backgroundColor: item.color || "#FFE5AE" }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 object-contain sm:h-14"
                      />
                    </div>
                    <p className="mt-2 text-lg font-black text-[#FF6B2D] sm:text-xl">
                      ₹{item.price * item.qty}
                    </p>
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link to={`/flavors/${item.slug}`}>
                      <h2 className="text-base font-black uppercase leading-tight hover:text-[#FF6B2D] sm:text-lg">
                        {item.name}
                      </h2>
                    </Link>
                    <p className="mt-0.5 text-xs font-semibold text-[#6B5A4D] sm:text-sm">
                      {item.size || "500g Tub"} · {item.category}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-3 rounded-full border-[3px] border-black px-3 py-1.5 sm:px-4 sm:py-2">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="text-lg font-black leading-none"
                        >
                          −
                        </button>
                        <span className="min-w-[16px] text-center font-black">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="text-lg font-black leading-none"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex items-center gap-1.5 text-xs font-black uppercase text-[#6B5A4D] hover:text-red-500"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>

          <aside className="h-fit rounded-[28px] border-[3px] border-black bg-white p-6 shadow-[6px_6px_0_#000] sm:p-7 lg:sticky lg:top-24">
            <h2 className="text-xl font-black uppercase sm:text-2xl">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4 border-t border-gray-200 pt-5 text-sm sm:mt-6 sm:space-y-5 sm:pt-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-[#FF6B2D]">
                  {shipping === 0 ? "Free" : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (5%)</span>
                <span className="font-bold">₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t pt-4 text-lg font-black uppercase sm:pt-5 sm:text-xl">
                <span>Total</span>
                <span className="text-[#FF6B2D]">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              disabled={cart.length === 0}
              onClick={() => navigate("/checkout")}
              className="mt-6 w-full rounded-2xl border-[3px] border-black bg-[#FF6B2D] py-3.5 text-base font-black uppercase text-white shadow-[4px_4px_0_#000] transition hover:-translate-y-0.5 hover:bg-[#e85f24] disabled:cursor-not-allowed disabled:opacity-40 sm:mt-8 sm:py-4 sm:text-lg"
            >
              Finish Order
            </button>

            <p className="mt-4 text-center text-xs font-bold uppercase tracking-wider text-[#6B5A4D]">
              Order via WhatsApp
            </p>

            <div className="mt-4 flex justify-center gap-6 text-[#6B5A4D]">
              <ShieldCheck size={18} />
              <MessageCircle size={18} />
              <Truck size={18} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
