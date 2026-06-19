"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";
import { FiSend, FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp, FaYoutube } from "react-icons/fa";

/* ─── Animation variants ─── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger: Variants = { visible: { transition: { staggerChildren: 0.15 } } };

/* ─── Data ─── */
const contactInfo = [
  { icon: FiMapPin, title: "Address", lines: ["123 Sports Avenue,", "Industrial Area, Sialkot,", "india"] },
  { icon: FiPhone, title: "Phone", lines: ["+92 300 1234567", "+92 42 98765432"] },
  { icon: FiMail, title: "Email", lines: ["info@sports360.com", "sales@sports360.com"] },
  { icon: FiClock, title: "Hours", lines: ["Mon – Fri: 9AM – 6PM", "Sat: 10AM – 4PM", "Sun: Closed"] },
];

const socials = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaWhatsapp, href: "#", label: "WhatsApp" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

/* ─── PAGE ─── */
export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (<>

    {/* ── HERO ── */}
    <section
      style={{
        minHeight: "40vh",
        background: "linear-gradient(135deg,#0f0f0f 0%,#1a1a1a 50%,#0f0f0f 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "8rem 1.5rem 3rem",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", bottom: "10%", right: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle,rgba(212,175,55,0.08),transparent 70%)", pointerEvents: "none" }} />
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} style={{ display: "inline-block", background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.4)", color: "#d4af37", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.4rem 1.2rem", borderRadius: "9999px", marginBottom: "1.5rem" }}>
          Get in Touch
        </motion.span>
        <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900, marginBottom: "1rem" }}>
          Contact{" "}
          <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Us</span>
        </h1>
        <p style={{ color: "#aaa", maxWidth: "500px", margin: "0 auto" }}>
          Have questions about our products? Need a wholesale quote? We&apos;d love to hear from you.
        </p>
      </motion.div>
    </section>

    {/* ── CONTACT CARDS ── */}
    <section style={{ padding: "3rem 1.5rem", background: "#0a0a0a" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "1.5rem" }}
        >
          {contactInfo.map(({ icon: Icon, title, lines }) => (
            <motion.div key={title} variants={fadeUp} className="glass card-hover" style={{ padding: "2rem", textAlign: "center" }}>
              <div style={{
                width: "56px", height: "56px", borderRadius: "50%",
                background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 1rem", color: "#d4af37",
              }}>
                <Icon size={22} />
              </div>
              <h3 style={{ color: "#d4af37", fontWeight: 700, fontSize: "1rem", marginBottom: "0.75rem" }}>{title}</h3>
              {lines.map((line, i) => (
                <p key={i} style={{ color: "#aaa", fontSize: "0.875rem", lineHeight: 1.6 }}>{line}</p>
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* ── FORM + MAP ── */}
    <section style={{ padding: "3rem 1.5rem 5rem", background: "#0f0f0f" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass" style={{ padding: "2.5rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem" }}>
              Send Us a{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Message</span>
            </h2>
            <p style={{ color: "#888", fontSize: "0.875rem", marginBottom: "2rem" }}>Fill in the form and we&apos;ll respond within 24 hours.</p>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "1.25rem" }}>
                <div>
                  <label style={{ display: "block", color: "#ccc", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem" }}>First Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ahmad"
                    style={{ width: "100%", padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid rgba(212,175,55,0.3)", background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: "0.85rem", outline: "none" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", color: "#ccc", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem" }}>Last Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Hassan"
                    style={{ width: "100%", padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid rgba(212,175,55,0.3)", background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: "0.85rem", outline: "none" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", color: "#ccc", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem" }}>Email *</label>
                <input
                  type="email"
                  required
                  placeholder="info@example.com"
                  style={{ width: "100%", padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid rgba(212,175,55,0.3)", background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: "0.85rem", outline: "none" }}
                />
              </div>

              <div>
                <label style={{ display: "block", color: "#ccc", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem" }}>Phone</label>
                <input
                  type="tel"
                  placeholder="+92 300 1234567"
                  style={{ width: "100%", padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid rgba(212,175,55,0.3)", background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: "0.85rem", outline: "none" }}
                />
              </div>

              <div>
                <label style={{ display: "block", color: "#ccc", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem" }}>Subject</label>
                <select
                  style={{ width: "100%", padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid rgba(212,175,55,0.3)", background: "#1a1a1a", color: "#ccc", fontSize: "0.85rem", outline: "none" }}
                >
                  <option value="">Select a subject</option>
                  <option value="wholesale">Wholesale Inquiry</option>
                  <option value="pricing">Pricing Request</option>
                  <option value="custom">Custom Order</option>
                  <option value="support">Product Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", color: "#ccc", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem" }}>Message *</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us about your wholesale requirements..."
                  style={{ width: "100%", padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid rgba(212,175,55,0.3)", background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: "0.85rem", outline: "none", resize: "vertical" }}
                />
              </div>

              <button
                type="submit"
                className="btn-gold"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", fontSize: "0.95rem", padding: "0.85rem" }}
              >
                <FiSend size={16} />
                {submitted ? "Message Sent! ✓" : "Send Message"}
              </button>
            </form>
          </div>
        </motion.div>

        {/* Map + Socials */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          {/* Map Placeholder */}
          <div className="glass" style={{ flex: 1, minHeight: "300px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            <div style={{
              width: "100%",
              height: "100%",
              minHeight: "300px",
              background: "linear-gradient(135deg,#1a1a1a,#252525)",
              borderRadius: "0.75rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: "1rem",
              position: "relative",
            }}>
              {/* Grid pattern for map feel */}
              <div style={{ position: "absolute", inset: 0, opacity: 0.05, backgroundImage: "linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
              <FiMapPin size={48} style={{ color: "#d4af37", position: "relative", zIndex: 1 }} />
              <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.25rem" }}>Our Location</h3>
                <p style={{ color: "#888", fontSize: "0.85rem" }}>123 Sports Avenue, Sialkot, india</p>
              </div>
              {/* Pulsing pin */}
              <div style={{ position: "absolute", top: "40%", left: "55%", width: "16px", height: "16px", borderRadius: "50%", background: "#d4af37", boxShadow: "0 0 20px rgba(212,175,55,0.6)", animation: "pulse 2s infinite" }} />
            </div>
          </div>

          {/* Social Media */}
          <div className="glass" style={{ padding: "2rem" }}>
            <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>
              Follow{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Us</span>
            </h3>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  style={{
                    width: "48px", height: "48px", borderRadius: "0.75rem",
                    background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#d4af37", textDecoration: "none", transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#d4af37"; (e.currentTarget as HTMLAnchorElement).style.color = "#0f0f0f"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(212,175,55,0.1)"; (e.currentTarget as HTMLAnchorElement).style.color = "#d4af37"; }}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Pulse animation keyframes */}
    <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
  </>
  );
}
