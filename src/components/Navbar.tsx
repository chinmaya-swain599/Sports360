"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const baseNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const getLinkClass = (href: string) =>
    `text-[#e5e5e0] hover:underline ${href === pathname ? "border-b-2 border-[#d4af37]" : ""}`;

  const navLinks = baseNavLinks;

  // Sticky header background on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "rgba(15,15,15,0.97)" : "rgba(15,15,15,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(212,175,55,0.2)",
        transition: "background 0.3s ease",
      }}
    >
      <nav
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 1.5rem",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              color: "#d4af37",
              letterSpacing: "0.05em",
              background: "linear-gradient(135deg,#d4af37,#f5d76e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Sports360
          </motion.span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex" style={{ gap: "2.5rem", listStyle: "none", margin: 0, padding: 0 }}>
          {navLinks.map((link, i) => (
            <motion.li key={link.href} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Link href={link.href} className={getLinkClass(link.href)}>
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link href="/contact" className="btn-gold" style={{ fontSize: "0.875rem", padding: "0.6rem 1.5rem" }}>
            Get Quote
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" className="block md:hidden" style={{ background: "none", border: "none", color: "#d4af37", cursor: "pointer", padding: "0.25rem" }}>
          {mobileOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100vh",
              background: "#0f0f0f",
              zIndex: 100,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden"
            }}
          >
            {/* Background Watermark */}
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontSize: "20vw",
              fontWeight: 900,
              color: "rgba(255,255,255,0.03)",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              zIndex: 0
            }}>
              SPORTS360
            </div>

            {/* Close Button */}
            <button 
              onClick={() => setMobileOpen(false)}
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                background: "none",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                zIndex: 10,
                padding: "0.5rem"
              }}
            >
              <FiX size={36} />
            </button>

            {/* Links */}
            <ul style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2.5rem",
              zIndex: 10
            }}>
              {navLinks.map((link, i) => (
                <motion.li 
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <Link 
                    href={link.href} 
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontSize: "2.2rem",
                      fontWeight: 800,
                      color: pathname === link.href ? "#d4af37" : "#fff",
                      textDecoration: "none",
                      letterSpacing: "0.02em"
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.1 }}
                style={{ marginTop: "1rem" }}
              >
                <Link 
                  href="/contact" 
                  className="btn-gold" 
                  onClick={() => setMobileOpen(false)} 
                  style={{ fontSize: "1.1rem", padding: "1rem 2.5rem", borderRadius: "9999px", textTransform: "uppercase", letterSpacing: "0.05em" }}
                >
                  Get a Quote
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
