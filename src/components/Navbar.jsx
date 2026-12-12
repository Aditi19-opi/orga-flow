import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import flowLogo from "../assets/flow-logo.png";
import { useStore } from "../context/StoreContext";

const NAV_ITEMS = [
  { label: "Home", to: "/", end: true },
  {
    label: "Collections",
    to: "/collections",
    dropdown: [
      {
        title: "All Bouquets",
        desc: "Browse our full seasonal florist catalog",
        to: "/collections",
      },
      {
        title: "Signature Collection",
        desc: "Balanced hand-tied everyday elegance",
        to: "/collections?collection=signature",
      },
      {
        title: "Premium Collection",
        desc: "Grand statement arrangements & rare blooms",
        to: "/collections?collection=premium",
      },
    ],
  },
  {
    label: "Occasions",
    to: "/occasions",
    dropdown: [
      {
        title: "Romance",
        desc: "Velvety garden roses & blush stems",
        to: "/occasions/romance",
      },
      {
        title: "Birthday",
        desc: "Joyful stems for milestone celebrations",
        to: "/occasions/birthday",
      },
      {
        title: "Mother's Day & Gratitude",
        desc: "Blush peonies, lavender & market greens",
        to: "/occasions/gratitude",
      },
    ],
  },
  {
    label: "Gifts & Add-ons",
    to: "/gifts",
    dropdown: [
      {
        title: "Personalization Studio",
        desc: "Select wraps, ribbons, wax seals & cards",
        to: "/gifts",
      },
      {
        title: "Care & Keepsakes",
        desc: "Glass droppers & custom foil tags",
        to: "/gifts",
      },
    ],
  },
  { label: "Weddings", to: "/weddings" },
  { label: "Rewards", to: "/rewards" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();
  const { cartCount, wishlist, deliveryCity } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/collections?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/collections");
    }
  };

  return (
    <header id="top" className="sticky top-0 z-40 w-full">
      {/* Top Studio Announcement Strip */}
      <div className="bg-[#435334] text-[#fef9f5] text-[11px] sm:text-[12px] py-1.5 px-4 flex items-center justify-between max-w-full">
        <div className="hidden md:flex items-center gap-1.5 text-[#d6dbc0] text-[11px] pl-4">
          <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>{deliveryCity}</span>
        </div>

        <p className="mx-auto flex items-center justify-center gap-2 font-light tracking-wide text-center">
          <Sparkles className="w-3.5 h-3.5 text-[#d6dbc0] shrink-0" aria-hidden="true" />
          <span>
            Handcrafted daily blooms &bull; Same-day courier &bull;{" "}
            <Link
              to="/rewards"
              className="underline underline-offset-4 decoration-[#d6dbc0]/70 hover:decoration-white transition-colors font-normal"
            >
              Bloom Points Rewards
            </Link>
          </span>
        </p>

        <Link
          to="/care"
          className="hidden md:inline-block text-[11px] text-[#d6dbc0] hover:text-white transition-colors pr-4"
        >
          Delivery &amp; Care
        </Link>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/92 backdrop-blur-md border-[#e6dfd3] shadow-[0_8px_30px_rgb(30,36,27,0.06)]"
            : "bg-[#fef9f5]/95 backdrop-blur-sm border-[#e6dfd3]/60"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#50603b] rounded-lg"
            aria-label="OrgaFlow Home"
          >
            <img
              src={flowLogo}
              alt="OrgaFlow logo"
              className="h-9 sm:h-10 md:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7 text-[14px] text-[#1e241b]">
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown);
              const isOpen = openDropdown === item.label;

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpenDropdown(null)}
                    aria-expanded={hasDropdown ? isOpen : undefined}
                    className={({ isActive }) =>
                      `group relative inline-flex items-center gap-1 py-2 whitespace-nowrap transition-colors duration-200 hover:text-[#4a5a36] focus:outline-none focus-visible:text-[#4a5a36] ${
                        isActive
                          ? "text-[#4a5a36] font-medium"
                          : "text-[#1e241b] font-normal"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {hasDropdown && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-[#5b6357] transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#4a5a36]" : ""
                            }`}
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`absolute bottom-0.5 left-0 h-[2px] rounded-full bg-[#4a5a36] transition-all duration-300 ${
                            isActive ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>

                  {/* Smooth Dropdown Menu */}
                  {hasDropdown && (
                    <div
                      className={`absolute left-0 top-full pt-2 w-68 transition-all duration-200 origin-top ${
                        isOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-1 pointer-events-none"
                      }`}
                    >
                      <div className="bg-white rounded-2xl border border-[#e6dfd3] shadow-[0_18px_40px_rgba(30,36,27,0.10)] p-2">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.title}
                            to={sub.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-xl px-3.5 py-2.5 hover:bg-[#fef9f5] transition-colors group/sub"
                          >
                            <p className="text-[13px] font-medium text-[#1e241b] group-hover/sub:text-[#4a5a36] transition-colors">
                              {sub.title}
                            </p>
                            <p className="text-[11px] text-[#5b6357] mt-0.5">
                              {sub.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Desktop Search + Utility Route Links */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center bg-white border border-[#ded6c8] focus-within:border-[#4a5a36] focus-within:ring-2 focus-within:ring-[#4a5a36]/15 rounded-full px-3.5 py-1.5 w-48 lg:w-56 transition-all duration-200"
            >
              <button
                type="submit"
                aria-label="Submit search"
                className="text-[#5b6357] hover:text-[#4a5a36] shrink-0"
              >
                <Search className="w-4 h-4" />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bouquets..."
                aria-label="Search flowers and gifts"
                className="w-full bg-transparent pl-2 pr-5 text-[12px] text-[#1e241b] placeholder:text-[#868d81] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 text-[#868d81] hover:text-[#1e241b] transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            <div className="flex items-center gap-1">
              <NavLink
                to="/account"
                aria-label="Account"
                className={({ isActive }) =>
                  `p-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36] ${
                    isActive
                      ? "bg-[#4a5a36] text-white"
                      : "text-[#1e241b] hover:bg-[#f5efe6] hover:text-[#4a5a36]"
                  }`
                }
              >
                <User className="w-[19px] h-[19px]" strokeWidth={1.75} />
              </NavLink>

              <NavLink
                to="/wishlist"
                aria-label="Saved Wishlist"
                className={({ isActive }) =>
                  `relative p-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36] ${
                    isActive
                      ? "bg-[#4a5a36] text-white"
                      : "text-[#1e241b] hover:bg-[#f5efe6] hover:text-[#4a5a36]"
                  }`
                }
              >
                <Heart className="w-[19px] h-[19px]" strokeWidth={1.75} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#f7d6d4] text-[#1e241b] text-[10px] font-semibold flex items-center justify-center border border-white tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </NavLink>

              <NavLink
                to="/cart"
                aria-label="Shopping Bag"
                className={({ isActive }) =>
                  `relative p-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36] ${
                    isActive
                      ? "bg-[#4a5a36] text-white"
                      : "text-[#1e241b] hover:bg-[#f5efe6] hover:text-[#4a5a36]"
                  }`
                }
              >
                <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.75} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#4a5a36] text-white text-[10px] font-semibold flex items-center justify-center border border-white tabular-nums">
                    {cartCount}
                  </span>
                )}
              </NavLink>
            </div>
          </div>

          {/* Mobile Controls (Bag + Hamburger) */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/cart"
              aria-label="Shopping Bag"
              className="md:hidden relative p-2 rounded-xl border border-[#e6dfd3] bg-white text-[#1e241b]"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#4a5a36] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="p-2 rounded-xl border border-[#e6dfd3] bg-white text-[#1e241b] hover:bg-[#f5efe6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a36]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out border-t border-[#e6dfd3]/70 bg-white ${
            mobileOpen ? "max-h-[540px] opacity-100" : "max-h-0 opacity-0 border-t-0"
          }`}
        >
          <div className="px-4 py-4 space-y-4">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-[#fef9f5] border border-[#ded6c8] focus-within:border-[#4a5a36] rounded-full px-3.5 py-2"
            >
              <Search className="w-4 h-4 text-[#5b6357] shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bouquets, occasions..."
                aria-label="Search flowers and gifts"
                className="w-full bg-transparent pl-2.5 text-[13px] text-[#1e241b] placeholder:text-[#868d81] focus:outline-none"
              />
            </form>

            <ul className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2.5 rounded-xl text-[14px] transition-colors ${
                        isActive
                          ? "bg-[#f5efe6] text-[#4a5a36] font-medium"
                          : "text-[#1e241b] hover:bg-[#fef9f5]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-[#e6dfd3] flex items-center justify-around">
              <Link
                to="/account"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-[13px] text-[#1e241b] px-3 py-1.5 rounded-lg hover:bg-[#fef9f5]"
              >
                <User className="w-4 h-4" />
                <span>Account</span>
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-[13px] text-[#1e241b] px-3 py-1.5 rounded-lg hover:bg-[#fef9f5]"
              >
                <Heart className="w-4 h-4" />
                <span>Wishlist ({wishlist.length})</span>
              </Link>
              <Link
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-[13px] text-[#1e241b] px-3 py-1.5 rounded-lg hover:bg-[#fef9f5]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Bag ({cartCount})</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
