import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, Menu, X, Search, User } from "lucide-react";
import { useCartStore } from "../../store/cartStore";
import MiniCart from "../MiniCart/MiniCart";
import { useAuthStore } from "../../store/authStore";
import logo from "../../assets/logo.png";

export default function Header() {
  const [isMiniCartOpen, setIsMiniCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);

  const logout = useAuthStore((state) => state.logout);

  const cart = useCartStore((state) => state.cart);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = () => {
    const query = searchTerm.trim();

    navigate(
      query ? `/products?search=${encodeURIComponent(query)}` : "/products",
    );
  };

  const activeStyle = ({ isActive }) =>
    isActive
      ? "text-orange-600 font-bold uppercase tracking-widest text-xs decoration-2 underline-offset-4"
      : "text-zinc-600 hover:text-orange-600 font-bold uppercase tracking-widest text-xs transition duration-200";

  return (
    <header
      id="app-header"
      className="sticky top-0 z-40 w-full bg-white border-b border-zinc-200"
    >
      <div
        id="header-container"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div id="header-row" className="flex items-center justify-between h-20">
          {/* Logo */}

          <Link to="/" className="flex items-center gap-2">
            <div className="w-14 h-14 overflow-hidden">
              <img
                src={logo}
                alt="UrbanCart"
                className="scale-200 translate-x-2"
              />
            </div>

            <span
              className="
      text-2xl
      font-black
      tracking-tighter
    "
            >
              Urban
              <span className="text-orange-600">Cart</span>
            </span>
          </Link>

          {/* Desktop Navigation + Search */}

          <div className="hidden md:flex items-center gap-8 flex-1 ml-10">
            <nav id="desktop-nav" className="flex items-center gap-8">
              <NavLink id="nav-home" to="/" className={activeStyle}>
                Home
              </NavLink>

              <NavLink id="nav-products" to="/products" className={activeStyle}>
                Products
              </NavLink>

              <NavLink id="nav-cart" to="/cart" className={activeStyle}>
                Basket
              </NavLink>
            </nav>

            {/* Search Bar */}

            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                className="
                  w-full
                  pl-11
                  pr-4
                  py-2.5
                  rounded-2xl
                  border
                  border-zinc-300
                  focus:outline-none
                  focus:ring-2
                  focus:ring-orange-500
                "
              />

              <Search
                size={18}
                onClick={handleSearch}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-zinc-400
                  cursor-pointer
                  hover:text-orange-600
                  transition
                "
              />
            </div>
          </div>

          {/* Toolbar */}

          <div id="header-toolbar" className="flex items-center gap-4 relative">
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={logout}
                  className="
        flex
        items-center
        gap-2
        px-3
        py-2
        rounded-xl
        hover:bg-zinc-100
      "
                >
                  <User size={22} />
                  <span className="text-sm font-semibold">{user.name}</span>
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                className="
      cursor-pointer
      relative
      p-2
      text-zinc-700
      hover:text-orange-600
      hover:bg-zinc-50
      rounded-xl
      transition
      duration-300
    "
              >
                <User size={22} />
              </NavLink>
            )}
            {/* Cart */}

            <button
              id="header-cart-button"
              onClick={() => setIsMiniCartOpen(!isMiniCartOpen)}
              className="
                cursor-pointer
                relative
                p-2
                text-zinc-700
                hover:text-orange-600
                hover:bg-zinc-50
                rounded-xl
                transition
                duration-300
              "
              title="Quick Bag"
            >
              <ShoppingCart size={22} strokeWidth={2.5} />

              {totalItems > 0 && (
                <span
                  id="header-cart-badge"
                  className="
                    absolute
                    -top-1
                    -right-1
                    flex
                    h-5
                    w-5
                    bg-orange-600
                    text-white
                    text-[10px]
                    font-black
                    items-center
                    justify-center
                    rounded-full
                    font-mono
                  "
                >
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu */}

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="
                md:hidden
                p-2
                text-zinc-700
                hover:text-orange-600
                hover:bg-zinc-50
                rounded-xl
                transition
                cursor-pointer
              "
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <MiniCart
              isOpen={isMiniCartOpen}
              onClose={() => setIsMiniCartOpen(false)}
            />
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}

      {isMobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="
            md:hidden
            border-t
            border-zinc-200
            bg-white
            shadow-lg
          "
        >
          <div id="mobile-drawer-links" className="px-4 py-4 space-y-3">
            {/* Mobile Search */}

            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                    setIsMobileMenuOpen(false);
                  }
                }}
                className="
                  w-full
                  pl-11
                  pr-4
                  py-3
                  rounded-2xl
                  border
                  border-zinc-300
                "
              />

              <Search
                size={18}
                onClick={() => {
                  handleSearch();
                  setIsMobileMenuOpen(false);
                }}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-zinc-400
                  cursor-pointer
                  hover:text-orange-600
                  transition
                "
              />
            </div>

            <NavLink
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="
                block
                px-3
                py-2
                text-sm
                font-bold
                uppercase
                tracking-wider
                text-zinc-700
              "
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="
                block
                px-3
                py-2
                text-sm
                font-bold
                uppercase
                tracking-wider
                text-zinc-700
              "
            >
              Products Catalog
            </NavLink>

            <NavLink
              to="/cart"
              onClick={() => setIsMobileMenuOpen(false)}
              className="
                block
                px-3
                py-2
                text-sm
                font-bold
                uppercase
                tracking-wider
                text-zinc-700
              "
            >
              Cart Basket ({totalItems})
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
