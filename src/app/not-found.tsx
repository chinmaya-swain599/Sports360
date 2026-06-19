"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "80vh",
        background: "linear-gradient(135deg,#0f0f0f,#1a1a1a,#0f0f0f)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Gold glow orb */}
      <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translateX(-50%)", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle,rgba(212,175,55,0.1),transparent 70%)", pointerEvents: "none" }} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", position: "relative", zIndex: 1 }}
      >
        <h1 style={{
          fontSize: "clamp(5rem,12vw,10rem)",
          fontWeight: 900,
          background: "linear-gradient(135deg,#d4af37,#f5d76e)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1,
          marginBottom: "1rem",
        }}>
          404
        </h1>
        <h2 style={{ color: "#fff", fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem" }}>Page Not Found</h2>
        <p style={{ color: "#888", maxWidth: "400px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn-gold" style={{ fontSize: "1rem" }}>
          ← Back to Home
        </Link>
      </motion.div>
    </section>
  );
}
