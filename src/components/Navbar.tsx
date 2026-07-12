import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import logo from "@/assets/logo2.png";
import { productCategories } from "../../conf/products.js";

const productChildren = productCategories.map((c: any) => ({
  path: `/products/${c.categoryKey}`,
  label: c.categoryName,
}));

type NavLink = {
  path: string;
  label: string;
  children?: typeof productChildren;
};

const navLinks: NavLink[] = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  {
    path: "/products",
    label: "Products"
  },
  { path: "/quality", label: "Quality" },
  { path: "/gallery", label: "Gallery" },
  { path: "/contact", label: "Contact" },
];

// ─── Products Dropdown ────────────────────────────────────────────────────────

const ProductsDropdown = ({
  link,
  isActive,
  pathname,
}: {
  link: typeof navLinks[2];
  isActive: (path: string) => boolean;
  pathname: string;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1 rounded-full px-3 py-1.5 font-body text-sm font-medium transition-colors duration-200 ${
          isActive(link.path)
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-white/80 hover:text-white"
        }`}
      >
        {link.label}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={13} className="opacity-60" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-52 bg-background/98 backdrop-blur-xl rounded-2xl shadow-card-hover border border-border overflow-hidden z-50"
          >
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-background border-l border-t border-border rotate-45" />
            <div className="py-2">
              <Link
                to={link.path}
                className="flex items-center justify-between px-4 py-2.5 font-body text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
              >
                All Products
                <ArrowRight size={13} className="opacity-50" />
              </Link>
              <div className="mx-3 mb-1 border-t border-border" />
              {link.children!.map((child) => (
                <Link
                  key={child.path}
                  to={child.path}
                  className={`flex items-center gap-2 px-4 py-2.5 font-body text-sm transition-colors ${
                    pathname === child.path
                      ? "text-primary font-semibold bg-primary/5"
                      : "text-[#F5F5DC] hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/40 flex-shrink-0" />
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hideLogo, setHideLogo] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setHideLogo(window.scrollY > 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (path: string) =>
    location.pathname === path ||
    (path !== "/" && location.pathname.startsWith(path));

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        /* Full viewport width — never constrained by #root */
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100vw",
          height: "60px",
          zIndex: 50,
          transition: "background 0.3s",
          background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
          backdropFilter: "blur(8px)",
          boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.08)" : "none",
        }}
      >
        {/* Inner row — max-width centered, logo hard-left */}
        <div
          style={{
            width: "100%",
            margin: "0 auto",
            padding: "0 16px 0 8px",
            height: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* ── LEFT: Logo — big, overflows bar, hard left ── */}
          <Link
            to="/"
            style={{
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              zIndex: 60,
              marginRight: "auto",       /* pushes everything else right */
              opacity: hideLogo ? 0 : 1,
              transform: hideLogo ? "translateY(-18px) scale(0.9)" : "translateY(0) scale(1)",
              pointerEvents: hideLogo ? "none" : "auto",
              transition: "opacity 0.25s ease, transform 0.25s ease",
            }}
          >
            <motion.img
              src={logo}
              alt="Cocowensen"
              className="h-[110px] md:h-[220px] w-auto object-contain mt-4 md:mt-12 -ml-2 md:-ml-6"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
              style={{
                position: "relative",
                zIndex: 60,
                filter: scrolled
                  ? "drop-shadow(0 2px 6px rgba(0,0,0,0.12))"
                  : "drop-shadow(0 4px 16px rgba(0,0,0,0.4))",
              }}
            />
          </Link>

          <div
          className="flex items-center"
          >
                      <div
            className="hidden md:flex items-center justify-center gap-7"
            style={{ flex: 1, padding: "0 32px" }}
          >
            {navLinks.map((link) => {
              if (link.children) {
                return (
                  <ProductsDropdown
                    key={link.path}
                    link={link as typeof navLinks[2]}
                    isActive={isActive}
                    pathname={location.pathname}
                  />
                );
              }
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`inline-flex items-center rounded-full px-3 py-1.5 font-body text-base font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive(link.path)
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : scrolled
                      ? "text-[#F5F5DC]/80 hover:text-[#F5F5DC]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* ── RIGHT: CTA ── */}
          
          </div>


          {/* ── Mobile hamburger ── */}
          <button
            className="md:hidden ml-auto w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 transition-colors"
            style={{ color: scrolled ? "var(--foreground)" : "white", zIndex: 60 }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              key="drawer"
              className="fixed left-0 right-0 z-50 md:hidden bg-background/98 backdrop-blur-xl border-t border-border shadow-card-hover"
              style={{ top: "60px", maxHeight: "calc(100vh - 60px)", overflowY: "auto" }}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <div className="max-w-[1200px] mx-auto px-5 py-4 flex flex-col text-[#F5F5DC]">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.2 }}
                  >
                    {link.children ? (
                      <>
                        <button
                          onClick={() => setMobileProductsOpen((v) => !v)}
                          className={`flex items-center justify-between w-full font-body text-base py-3 border-b border-border/40 transition-colors ${
                            isActive(link.path) ? "text-primary font-semibold " : "text-[#F5F5DC]"
                          }`}
                        >
                          {link.label}
                          <motion.span
                            animate={{ rotate: mobileProductsOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown size={16} className="opacity-60" />
                          </motion.span>
                        </button>
                        <AnimatePresence>
                          {mobileProductsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.18 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 py-1 flex flex-col">
                                <Link to={link.path} className="font-body text-sm py-2.5 text-[#F5F5DC]/85 hover:text-primary transition-colors">
                                  All Products
                                </Link>
                                {link.children.map((child) => (
                                  <Link
                                    key={child.path}
                                    to={child.path}
                                    className={`flex items-center gap-2 font-body text-sm py-2.5 transition-colors ${
                                      location.pathname === child.path
                                        ? "text-primary font-semibold"
                                        : "text-[#F5F5DC]/85 hover:text-primary"
                                    }`}
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={link.path}
                        className={`font-body text-base py-3 border-b border-border/40 flex items-center justify-between transition-colors ${
                          isActive(link.path)
                            ? "text-primary font-semibold"
                            : "text-[#F5F5DC] hover:text-primary"
                        }`}
                      >
                        {link.label}
                        {isActive(link.path) && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                      </Link>
                    )}
                  </motion.div>
                ))}
                <Link
                  to="/contact"
                  className="mt-5 mb-2 flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-body text-sm font-semibold"
                >
                  Get a Quote <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;