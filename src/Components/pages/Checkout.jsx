import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { WHATSAPP_NUMBER } from "../../data/flavors";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, subtotal } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  const shipping = cart.length === 0 || subtotal > 999 ? 0 : 99;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const buildWhatsAppMessage = () => {
    const items = cart
      .map(
        (item) =>
          `• ${item.name} (${item.size || "500g Tub"}) x${item.qty} — ₹${item.price * item.qty}`
      )
      .join("\n");

    return encodeURIComponent(
      `🍦 *New Order — Maria's Cakes & Bakes*\n\n` +
        `*Customer Details:*\n` +
        `Name: ${form.name}\n` +
        `Phone: ${form.phone}\n` +
        `Address: ${form.address}\n` +
        (form.notes ? `Notes: ${form.notes}\n` : "") +
        `\n*Order Items:*\n${items}\n\n` +
        `Subtotal: ₹${subtotal.toFixed(2)}\n` +
        `Shipping: ${shipping === 0 ? "Free" : `₹${shipping}`}\n` +
        `Tax (5%): ₹${tax.toFixed(2)}\n` +
        `*Total: ₹${total.toFixed(2)}*\n\n` +
        `I'd like to confirm this order and proceed with payment. Please share payment details.`
    );
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`;

  const canSubmit =
    cart.length > 0 &&
    form.name.trim().length >= 2 &&
    form.phone.trim().length >= 10 &&
    form.address.trim().length >= 5;

  if (cart.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EB] px-6 text-center">
        <ShoppingBag size={48} className="text-[#FF6B2D]" />
        <h1 className="mt-6 text-3xl font-black uppercase">Nothing to Checkout</h1>
        <p className="mt-3 text-[#6B5A4D]">Add some flavors to your cart first.</p>
        <Link
          to="/flavors"
          className="mt-8 rounded-full border-[3px] border-black bg-white px-8 py-3 text-sm font-black uppercase shadow-[4px_4px_0_#000] hover:bg-amber-400"
        >
          Browse Flavors
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF8EB] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <button
          onClick={() => navigate("/cart")}
          className="mb-8 inline-flex items-center gap-2 text-sm font-black uppercase text-[#6B5A4D] hover:text-[#FF6B2D]"
        >
          <ArrowLeft size={16} />
          Back to Cart
        </button>

        <h1 className="cartoon-title text-[2.2rem] leading-[0.92] sm:text-[3rem] lg:text-[3.5rem]">
          FINISH YOUR{" "}
          <span className="text-[#FF6D2D] italic">ORDER</span>
        </h1>

        <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#6B5C4E]">
          Fill in your details and send the order via WhatsApp. Our team will
          confirm your order and share payment instructions.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
          <section className="rounded-[28px] border-[3px] border-black bg-white p-6 shadow-[6px_6px_0_#000] sm:p-8">
            <h2 className="text-xl font-black uppercase">Delivery Details</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-black uppercase tracking-wide text-[#6B5A4D]">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={updateField("name")}
                  placeholder="Your name"
                  className="w-full rounded-xl border-[3px] border-black px-4 py-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#FF6B2D]/40"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-black uppercase tracking-wide text-[#6B5A4D]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={updateField("phone")}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border-[3px] border-black px-4 py-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#FF6B2D]/40"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-black uppercase tracking-wide text-[#6B5A4D]">
                  Delivery Address *
                </label>
                <textarea
                  value={form.address}
                  onChange={updateField("address")}
                  rows={3}
                  placeholder="House no., street, city, pincode"
                  className="w-full resize-none rounded-xl border-[3px] border-black px-4 py-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#FF6B2D]/40"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-black uppercase tracking-wide text-[#6B5A4D]">
                  Order Notes (optional)
                </label>
                <textarea
                  value={form.notes}
                  onChange={updateField("notes")}
                  rows={2}
                  placeholder="Any special instructions?"
                  className="w-full resize-none rounded-xl border-[3px] border-black px-4 py-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#FF6B2D]/40"
                />
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-[28px] border-[3px] border-black bg-white p-6 shadow-[6px_6px_0_#000] sm:p-7 lg:sticky lg:top-24">
            <h2 className="text-xl font-black uppercase">Order Summary</h2>

            <ul className="mt-5 space-y-3 border-b border-gray-200 pb-5">
              {cart.map((item) => (
                <li key={item.id} className="flex justify-between gap-3 text-sm">
                  <span className="font-semibold text-[#2D1C14]">
                    {item.name}{" "}
                    <span className="text-[#6B5A4D]">x{item.qty}</span>
                  </span>
                  <span className="shrink-0 font-bold">
                    ₹{(item.price * item.qty).toFixed(0)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-3 text-sm">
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
              <div className="flex justify-between border-t pt-4 text-lg font-black uppercase">
                <span>Total</span>
                <span className="text-[#FF6B2D]">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <a
              href={canSubmit ? whatsappUrl : undefined}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!canSubmit) e.preventDefault();
              }}
              className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border-[3px] border-black py-4 text-base font-black uppercase text-white shadow-[4px_4px_0_#000] transition hover:-translate-y-0.5 ${
                canSubmit
                  ? "bg-[#25D366] hover:bg-[#20BD5A]"
                  : "cursor-not-allowed bg-gray-400 opacity-60"
              }`}
            >
              <MessageCircle size={20} />
              Send Order on WhatsApp
            </a>

            {!canSubmit && (
              <p className="mt-3 text-center text-xs font-semibold text-[#6B5A4D]">
                Please fill in name, phone, and address to continue.
              </p>
            )}

            <p className="mt-4 text-center text-xs leading-5 text-[#6B5A4D]">
              Payment gateway coming soon. For now, complete your order via
              WhatsApp and our team will share payment details.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
