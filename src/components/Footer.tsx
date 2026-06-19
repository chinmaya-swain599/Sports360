"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

const categories = [
  "Cricket Kits",
  "Football Kits",
  "Gym Accessories",
  "Jerseys",
  "Basketball Equipment",
  "Volleyball Equipment",
  "Sports Shoes",
  "Training Products",
];

const socials = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaWhatsapp, href: "#", label: "WhatsApp" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0a0a0a", borderTop: "1px solid rgba(212,175,55,0.2)" }}>
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "4rem 1.5rem 2rem",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand */}
          <div>
            <h2
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                background: "linear-gradient(135deg,#d4af37,#f5d76e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "1rem",
              }}
            >
              Sports360
            </h2>
            <p style={{ color: "#999", lineHeight: 1.7, fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Premium wholesale sports equipment supplier. Trusted by clubs, academies, and retailers across the country.
            </p>
            {/* Socials */}
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    background: "rgba(212,175,55,0.1)",
                    border: "1px solid rgba(212,175,55,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#d4af37",
                    textDecoration: "none",
                    transition: "background 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#d4af37";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#0f0f0f";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(212,175,55,0.1)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#d4af37";
                  }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: "#d4af37", fontWeight: 700, fontSize: "1rem", marginBottom: "1.25rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {quickLinks.map((link) => (
                <li key={link.href} style={{ marginBottom: "0.6rem" }}>
                  <Link
                    href={link.href}
                    className="gold-hover"
                    style={{ color: "#aaa", textDecoration: "none", fontSize: "0.9rem" }}
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 style={{ color: "#d4af37", fontWeight: 700, fontSize: "1rem", marginBottom: "1.25rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Categories
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {categories.map((cat) => (
                <li key={cat} style={{ marginBottom: "0.6rem" }}>
                  <Link
                    href="/products"
                    className="gold-hover"
                    style={{ color: "#aaa", textDecoration: "none", fontSize: "0.9rem" }}
                  >
                    → {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 style={{ color: "#d4af37", fontWeight: 700, fontSize: "1rem", marginBottom: "1.25rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Contact Us
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.75rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", color: "#aaa", fontSize: "0.875rem" }}>
                <HiLocationMarker style={{ color: "#d4af37", marginTop: "2px", flexShrink: 0 }} size={16} />
                <span>123 Sports Avenue, Industrial Area, Sialkot, india</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#aaa", fontSize: "0.875rem" }}>
                <HiPhone style={{ color: "#d4af37" }} size={16} />
                <span>+92 300 1234567</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#aaa", fontSize: "0.875rem" }}>
                <HiMail style={{ color: "#d4af37" }} size={16} />
                <span>info@sports360.com</span>
              </div>
            </div>
            {/* Newsletter */}
            <h4 style={{ color: "#d4af37", fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.75rem" }}>
              Newsletter
            </h4>
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{ display: "flex", gap: "0.5rem" }}
            >
              <input
                type="email"
                placeholder="Your email"
                style={{
                  flex: 1,
                  padding: "0.6rem 0.75rem",
                  borderRadius: "0.375rem",
                  border: "1px solid rgba(212,175,55,0.3)",
                  background: "rgba(255,255,255,0.05)",
                  color: "#fff",
                  fontSize: "0.8rem",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                className="btn-gold"
                style={{ padding: "0.6rem 1rem", fontSize: "0.8rem", whiteSpace: "nowrap" }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Gold Divider */}
        <div className="gold-divider" />

        {/* Copyright */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <p style={{ color: "#666", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} Sports360. All rights reserved.
          </p>
          <p style={{ color: "#666", fontSize: "0.8rem" }}>
            Premium Wholesale Sports Equipment
          </p>
        </div>
      </div>
    </footer>
  );
}
