import React from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";

export default function Cart() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const { cart, increaseQuantity, decreaseQuantity, removeItem, clearCart } =
    useCartStore();

  const handleCheckout = () => {
    if (!user) {
      localStorage.setItem("redirectAfterLogin", "/checkout");

      navigate("/login");

      return;
    }

    alert(
      "Thank you for shopping at UrbanCart! Your order checkout was successful and your basket has been processed.",
    );

    clearCart();

    navigate("/");
  };

  // Helper to extract item actual price
  const getItemPrice = (item) => {
    const discount = item.discountPercentage;
    const originalPrice = item.price;
    const hasDiscount = discount && discount > 0;
    return hasDiscount ? originalPrice * (1 - discount / 100) : originalPrice;
  };

  // Compute subtotal
  const subtotal = cart.reduce((add, item) => {
    return add + getItemPrice(item) * item.quantity;
  }, 0);

  // Shipping logic: Free if subtotal > $100, else $10
  const isFreeShipping = subtotal > 100;
  const shippingFee = cart.length === 0 ? 0 : isFreeShipping ? 0 : 10;
  const grandTotal = subtotal + shippingFee;

  if (cart.length === 0) {
    return (
      <div
        id="cart-empty-root"
        className="min-h-screen bg-white flex flex-col justify-center py-16 px-4"
      >
        <div
          id="cart-empty-card"
          className="max-w-md w-full mx-auto bg-white border border-zinc-200 p-8 rounded-none text-center"
        >
          <div
            id="cart-empty-icon-wrapper"
            className="inline-flex items-center justify-center w-20 h-20 bg-zinc-100 text-zinc-900 rounded-none mb-6"
          >
            <ShoppingBag size={40} strokeWidth={2.5} />
          </div>
          <h2 className="text-2xl font-black text-zinc-950 uppercase tracking-tighter mb-2">
            {" "}
            Your Cart is Empty{" "}
          </h2>
          <p className="text-sm text-zinc-500 mb-8 max-w-xs mx-auto font-medium">
            You haven't added any products to your basket yet. Check out our
            latest arrivals and unbeatable deals!
          </p>
          <div className="space-y-3">
            <button
              onClick={() => navigate("/products")}
              className="cursor-pointer w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-black uppercase tracking-widest text-xs rounded-none shadow-lg shadow-orange-600/10 transition"
            >
              Start Shopping
            </button>
            <button
              onClick={() => navigate("/")}
              className="cursor-pointer w-full py-4 bg-zinc-900 hover:bg-zinc-800 text-white font-black uppercase tracking-widest text-xs rounded-none transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="cart-page-root"
      className="min-h-screen bg-white py-16 flex flex-col"
    >
      <div
        id="cart-container"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grow"
      >
        {/* Navigation back and header */}
        <div id="cart-header-section" className="mb-10">
          <Link
            id="cart-back-link"
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-black text-orange-600 hover:text-orange-700 transition uppercase tracking-widest font-mono"
          >
            <ArrowLeft size={12} strokeWidth={2.5} /> Back to Catalog
          </Link>
          <div
            id="cart-title-row"
            className="flex items-end justify-between mt-4 flex-wrap gap-2 pb-6 border-b border-zinc-200"
          >
            <div>
              <h1
                id="cart-title"
                className="text-3xl sm:text-5xl font-black text-zinc-955 uppercase tracking-tighter"
              >
                Shopping Basket
              </h1>
              <p
                id="cart-subtitle"
                className="text-sm text-zinc-550 mt-1 font-medium"
              >
                Review your items, quantities, and verify order totals before
                final checkout.
              </p>
            </div>

            <button
              id="clear-entire-cart-btn"
              onClick={clearCart}
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 text-xs font-black text-rose-600 hover:text-white border border-rose-200 hover:bg-rose-600 rounded-none transition uppercase tracking-widest"
            >
              <Trash2 size={13} strokeWidth={2} />
              Clear Basket
            </button>
          </div>
        </div>

        {/* Multi-column layout */}
        <div
          id="cart-layout-grid"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Main items list table, left side column */}
          <div
            id="cart-items-column"
            className="lg:col-span-8 bg-white border border-zinc-200 rounded-none overflow-hidden divide-y divide-zinc-200"
          >
            {cart.map((item) => {
              const itemPrice = getItemPrice(item);
              const itemSubtotal = itemPrice * item.quantity;
              const imageSrc =
                item.images && item.images.length > 0
                  ? item.images[0]
                  : item.thumbnail;
              const originalItemPrice = item.price;
              const hasDiscount = item.discountPercentage > 0;

              return (
                <div
                  id={`cart-row-${item.id}`}
                  key={item.id}
                  className="p-6 flex flex-col sm:flex-row sm:items-center gap-6"
                >
                  {/* Thumb image */}
                  <div
                    id={`cart-row-thumb-${item.id}`}
                    className="w-24 h-24 rounded-none bg-zinc-50 border border-zinc-200 overflow-hidden shrink-0"
                  >
                    <img
                      id={`cart-row-img-${item.id}`}
                      src={imageSrc}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Body details */}
                  <div
                    id={`cart-row-details-${item.id}`}
                    className="flex-1 min-w-0"
                  >
                    <span className="text-[10px] font-black text-orange-600 bg-orange-50 px-2 py-0.5 rounded-none uppercase font-mono tracking-widest">
                      {item.category}
                    </span>
                    <h3
                      id={`cart-row-title-${item.id}`}
                      className="text-base font-bold text-zinc-900 truncate mt-2 tracking-tight"
                    >
                      {item.title}
                    </h3>

                    {/* Rate line item */}
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-black text-zinc-900 font-sans">
                        ${itemPrice.toFixed(2)}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-zinc-400 line-through font-sans">
                          ${originalItemPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Pricing and control right columns */}
                  <div
                    id={`cart-row-controls-row-${item.id}`}
                    className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-0 pt-4 sm:pt-0"
                  >
                    {/* Counter widget */}
                    <div
                      id={`cart-row-counter-${item.id}`}
                      className="flex items-center border border-zinc-300 bg-zinc-50 rounded-none overflow-hidden"
                    >
                      <button
                        id={`cart-row-dec-${item.id}`}
                        onClick={() => decreaseQuantity(item.id)}
                        className="cursor-pointer px-3 py-1.5 hover:bg-zinc-200 text-zinc-800 font-black text-xs transition"
                        title="Reduce quantity"
                      >
                        -
                      </button>
                      <span
                        id={`cart-row-val-${item.id}`}
                        className="px-4 py-1.5 font-mono text-xs font-black text-zinc-900 bg-white"
                      >
                        {item.quantity}
                      </span>
                      <button
                        id={`cart-row-inc-${item.id}`}
                        onClick={() => increaseQuantity(item.id)}
                        className="cursor-pointer px-3 py-1.5 hover:bg-zinc-200 text-zinc-800 font-black text-xs transition"
                        title="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal row */}
                    <div
                      id={`cart-row-subt-${item.id}`}
                      className="text-right min-w-24"
                    >
                      <p className="text-[10px] text-zinc-400 font-black font-mono tracking-widest uppercase">
                        SUBTOTAL
                      </p>
                      <p className="text-base font-black text-zinc-950 font-sans">
                        ${itemSubtotal.toFixed(2)}
                      </p>
                    </div>

                    {/* Trash remove item btn */}
                    <button
                      id={`cart-row-remove-btn-${item.id}`}
                      onClick={() => removeItem(item.id)}
                      className="cursor-pointer p-2 hover:bg-rose-50 text-zinc-400 hover:text-rose-600 border border-transparent rounded-none transition"
                      title="Remove product"
                    >
                      <Trash2 size={16} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Checkout / Order stats column, right side */}
          <div id="cart-summary-column" className="lg:col-span-4 space-y-6">
            <div
              id="cart-summary-card"
              className="bg-white border border-zinc-200 rounded-none p-6 shadow-none space-y-6"
            >
              <h2
                id="cart-summary-title"
                className="text-sm font-black text-zinc-900 border-b border-zinc-200 pb-4 font-mono uppercase tracking-widest"
              >
                Order Summary
              </h2>

              <div
                id="cart-summary-details"
                className="space-y-4 text-sm font-medium"
              >
                <div className="flex items-center justify-between text-zinc-500">
                  <span className="uppercase tracking-wider text-xs font-bold">
                    Bag Subtotal
                  </span>
                  <span
                    id="summary-subtotal"
                    className="text-zinc-950 font-black font-sans"
                  >
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-zinc-500">
                  <span className="uppercase tracking-wider text-xs font-bold flex items-center gap-1">
                    Shipping Fee
                  </span>
                  <span
                    id="summary-shipping"
                    className="text-zinc-950 font-black font-sans"
                  >
                    {shippingFee === 0 ? (
                      <span className="text-emerald-600 font-black text-[10px] uppercase font-mono tracking-widest bg-emerald-50 px-2 py-0.5">
                        FREE
                      </span>
                    ) : (
                      `$${shippingFee.toFixed(2)}`
                    )}
                  </span>
                </div>

                {/* Free shipping motivator label */}
                {!isFreeShipping && (
                  <div
                    id="shipping-motivation"
                    className="p-4 bg-orange-50 border border-orange-200 rounded-none text-xs text-orange-850 leading-relaxed font-sans font-medium"
                  >
                    Add <strong>${(100 - subtotal).toFixed(2)}</strong> more
                    worth of items to unlock{" "}
                    <strong>FREE EXPRESS SHIPPING</strong>!
                  </div>
                )}
              </div>

              {/* Total Row */}
              <div
                id="summary-total-row"
                className="flex items-center justify-between text-lg font-black text-zinc-950 border-t border-zinc-200 pt-5 font-mono uppercase tracking-widest"
              >
                <span>Total Due</span>
                <span
                  id="summary-grand-total"
                  className="text-xl font-black text-orange-600 font-sans"
                >
                  ${grandTotal.toFixed(2)}
                </span>
              </div>

              {/* Checkout action button */}
              <button
                id="summary-checkout-button"
                onClick={handleCheckout}
                className="cursor-pointer w-full py-4.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-black uppercase tracking-widest rounded-none shadow-lg shadow-orange-600/10 transition duration-200 inline-flex items-center justify-center gap-2"
              >
                Proceed To Checkout
                <ArrowRight size={15} strokeWidth={3} />
              </button>
            </div>

            {/* Quality assurance block */}
            <div className="p-5 bg-white border border-zinc-200 rounded-none flex gap-3 shadow-none">
              <ShieldCheck
                size={24}
                className="text-orange-650 shrink-0"
                strokeWidth={2.5}
              />
              <div>
                <h4 className="text-xs font-black text-zinc-900 uppercase tracking-widest">
                  Secure Checkout Cert
                </h4>
                <p className="text-[11px] leading-relaxed text-zinc-500 mt-1 font-medium">
                  Our payment portal utilizes tokenized encryption protocols.
                  Rest assured your checkout processes operate under full shield
                  compliance standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
