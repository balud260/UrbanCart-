import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, X, ArrowRight, Trash2 } from "lucide-react";
import { useCartStore } from "../../store/cartStore";
import { useAuthStore } from "../../store/authStore";

export default function MiniCart({ isOpen, onClose }) {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const dropdownRef = useRef(null);

  const { cart, increaseQuantity, decreaseQuantity, removeItem, clearCart } =
    useCartStore();

  // Close when clicking outside of the dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Calculate distinct item actual prices
  const getItemPrice = (item) => {
    const discount = item.discountPercentage;
    const originalPrice = item.price;
    const hasDiscount = discount && discount > 0;
    return hasDiscount ? originalPrice * (1 - discount / 100) : originalPrice;
  };

  // Running subtotal computation
  const cartSubtotal = cart.reduce((accum, item) => {
    return accum + getItemPrice(item) * item.quantity;
  }, 0);

  const handleViewCart = () => {
    onClose();
    navigate("/cart");
  };

  const handleCheckout = () => {
    onClose();

    if (!user) {
      localStorage.setItem("redirectAfterLogin", "/cart");

      navigate("/login");

      return;
    }

    alert(
      "Thank you for shopping at UrbanCart! Your order checkout was successful. (Simulation)",
    );

    clearCart();

    navigate("/");
  };

  return (
    <div
      id="minicart-dropdown"
      ref={dropdownRef}
      className="
    absolute
    top-full
    right-0
    mt-4
    w-105
    max-w-[95vw]
    bg-white
    border
    border-zinc-200
    rounded-3xl
    shadow-[0_20px_60px_rgba(0,0,0,0.15)]
    z-999
    overflow-hidden
    text-left
  "
    >
      {/* Header */}
      <div
        id="minicart-header"
        className="p-4 border-b border-zinc-200 flex items-center justify-between bg-zinc-50"
      >
        <div id="minicart-title-box" className="flex items-center gap-2">
          <ShoppingBag
            id="minicart-header-bag"
            size={16}
            className="text-orange-600"
            strokeWidth={2.5}
          />
          <span
            id="minicart-header-title"
            className="font-black text-zinc-900 text-xs uppercase tracking-widest"
          >
            Shopping Basket
          </span>
          <span
            id="minicart-header-count"
            className="text-[10px] px-2 py-0.5 bg-orange-600 text-white font-mono font-black rounded-none"
          >
            {cart.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        </div>
        <button
          id="minicart-close-button"
          onClick={onClose}
          className="p-1 hover:bg-zinc-150 text-zinc-400 hover:text-zinc-700 rounded-none transition"
        >
          <X size={16} />
        </button>
      </div>

      {/* Cart Items List */}
      <div
        id="minicart-items"
        className="max-h-72 overflow-y-auto divide-y divide-zinc-100"
      >
        {cart.length === 0 ? (
          <div
            id="minicart-empty"
            className="p-8 text-center text-zinc-400 flex flex-col items-center"
          >
            <ShoppingBag size={36} className="text-zinc-300 stroke-1.5 mb-2" />
            <p className="text-xs uppercase font-black tracking-wider text-zinc-500">
              Your basket is empty
            </p>
            <p className="text-[10px] text-zinc-400 mt-1 uppercase tracking-widest font-mono">
              Add products to start!
            </p>
          </div>
        ) : (
          cart.map((item) => {
            const itemPrice = getItemPrice(item);
            const imageSrc =
              item.images && item.images.length > 0
                ? item.images[0]
                : item.thumbnail;

            return (
              <div
                id={`minicart-item-${item.id}`}
                key={item.id}
                className="p-4 flex gap-3 hover:bg-zinc-50/50 transition"
              >
                {/* Thumb */}
                <div
                  id={`minicart-thumb-wrapper-${item.id}`}
                  className="w-16 h-16 rounded-none bg-zinc-50 overflow-hidden shrink-0 border border-zinc-200"
                >
                  <img
                    id={`minicart-item-img-${item.id}`}
                    src={imageSrc}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Info */}
                <div
                  id={`minicart-item-info-${item.id}`}
                  className="min-w-0 flex-1 flex flex-col justify-between"
                >
                  <div>
                    <h4
                      id={`minicart-item-title-${item.id}`}
                      className="text-xs font-bold text-zinc-900 truncate mb-0.5 tracking-tight"
                    >
                      {item.title}
                    </h4>
                    <p
                      id={`minicart-item-price-${item.id}`}
                      className="text-xs text-zinc-400 font-sans font-semibold"
                    >
                      ${itemPrice.toFixed(2)} each
                    </p>
                  </div>
                  {/* Controls */}
                  <div
                    id={`minicart-item-controls-${item.id}`}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center border border-zinc-300 rounded-none bg-white overflow-hidden">
                      <button
                        id={`minicart-item-dec-${item.id}`}
                        onClick={() => decreaseQuantity(item.id)}
                        className="px-2 py-0.5 text-xs font-black hover:bg-zinc-150 text-zinc-700 cursor-pointer"
                      >
                        -
                      </button>
                      <span
                        id={`minicart-item-qty-${item.id}`}
                        className="px-2.5 py-0.5 text-[10px] font-black font-mono text-zinc-800 bg-zinc-50"
                      >
                        {item.quantity}
                      </span>
                      <button
                        id={`minicart-item-inc-${item.id}`}
                        onClick={() => increaseQuantity(item.id)}
                        className="px-2 py-0.5 text-xs font-black hover:bg-zinc-150 text-zinc-700 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <button
                      id={`minicart-item-remove-${item.id}`}
                      onClick={() => removeItem(item.id)}
                      className="p-1 hover:bg-rose-50 text-zinc-450 hover:text-rose-600 rounded-none transition"
                      title="Remove product"
                    >
                      <Trash2 size={13} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer / Summary block */}
      {cart.length > 0 && (
        <div
          id="minicart-footer"
          className="p-4 border-t border-zinc-200 bg-zinc-50 space-y-3"
        >
          <div
            id="minicart-total-row"
            className="flex items-center justify-between font-mono"
          >
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
              Subtotal
            </span>
            <span
              id="minicart-total"
              className="text-sm font-black text-zinc-950 font-sans"
            >
              ${cartSubtotal.toFixed(2)}
            </span>
          </div>

          <div id="minicart-actions" className="grid grid-cols-2 gap-2">
            <button
              id="minicart-view-cart-btn"
              onClick={handleViewCart}
              className="cursor-pointer py-3 bg-white hover:bg-zinc-100 text-zinc-900 border border-zinc-300 rounded-none text-[10px] font-black uppercase tracking-widest transition text-center"
            >
              View Basket
            </button>
            <button
              id="minicart-checkout-btn"
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="cursor-pointer py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-none shadow-none text-[10px] font-black uppercase tracking-widest transition flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Checkout <ArrowRight size={10} strokeWidth={3} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
