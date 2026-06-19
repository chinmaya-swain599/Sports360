"use client";

import { motion, Variants } from "framer-motion";
import { FiTarget, FiEye, FiAward, FiUsers, FiTruck, FiShield, FiHeart, FiGlobe } from "react-icons/fi";
import { useEffect, useRef, useState } from "react";

/* ─── Animation variants ─── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger: Variants = { visible: { transition: { staggerChildren: 0.15 } } };

/* ─── Counter hook ─── */
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    let val = 0;
    const step = Math.ceil(target / (duration / 16));
    const t = setInterval(() => {
      val += step;
      if (val >= target) { setCount(target); clearInterval(t); }
      else setCount(val);
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return count;
}

function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const count = useCounter(value);
  return (
    <motion.div variants={fadeUp} className="glass" style={{ padding: "2rem", textAlign: "center" }}>
      <div style={{ fontSize: "2.5rem", fontWeight: 800, background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div style={{ color: "#aaa", fontSize: "0.9rem", marginTop: "0.25rem" }}>{label}</div>
    </motion.div>
  );
}

/* ─── Data ─── */
const whyUs = [
  { icon: FiAward, title: "Certified Quality", desc: "All products meet international sports standards with premium-grade materials." },
  { icon: FiTruck, title: "Reliable Delivery", desc: "On-time delivery across India with real-time tracking and insurance." },
  { icon: FiShield, title: "Warranty & Returns", desc: "Hassle-free returns and manufacturer warranty on all equipment." },
  { icon: FiHeart, title: "Customer First", desc: "Dedicated account managers for every wholesale partner relationship." },
  { icon: FiGlobe, title: "Global Standards", desc: "Products used by international teams and certified by governing bodies." },
  { icon: FiUsers, title: "Trusted Partner", desc: "Serving 5000+ clubs, schools, and retailers with consistent excellence." },
];

const timeline = [
  { year: "2009", title: "Founded", desc: "Sports360 was established with a vision to provide premium wholesale sports equipment." },
  { year: "2012", title: "1000 Clients", desc: "Reached our first major milestone with 1000 active wholesale partners." },
  { year: "2015", title: "National Expansion", desc: "Expanded operations to serve all major cities across india." },
  { year: "2018", title: "International Standards", desc: "All products certified under international sports governing body standards." },
  { year: "2021", title: "Digital Transformation", desc: "Launched our digital platform for seamless wholesale ordering and tracking." },
  { year: "2024", title: "5000+ Partners", desc: "Grew to serve over 5000 wholesale clients with 500+ product lines." },
];

const team = [
  { name: "Ahmad Hassan", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" },
  { name: "Fatima Malik", role: "Head of Operations", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop" },
  { name: "Usman Tariq", role: "Product Director", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop" },
  { name: "Sana Ali", role: "Marketing Lead", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop" },
];

/* ─── PAGE ─── */
export default function AboutPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "60vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "8rem 1.5rem 4rem",
          overflow: "hidden",
        }}
      >
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2000&auto=format&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(212,175,55,0.2) 50%, rgba(10,10,10,0.95) 100%)",
          zIndex: 0,
        }} />
        <div style={{ position: "absolute", top: "20%", right: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle,rgba(212,175,55,0.1),transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "800px", textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              display: "inline-block",
              background: "rgba(212,175,55,0.15)",
              border: "1px solid rgba(212,175,55,0.4)",
              color: "#d4af37",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "0.4rem 1.2rem",
              borderRadius: "9999px",
              marginBottom: "1.5rem",
              backdropFilter: "blur(8px)",
            }}
          >
            Our Story
          </motion.span>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900, lineHeight: 1.15, marginBottom: "1.25rem", color: "#fff" }}>
            About{" "}
            <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Sports360
            </span>
          </h1>
          <p style={{ color: "#aaa", fontSize: "clamp(1rem,2vw,1.15rem)", lineHeight: 1.8, maxWidth: "600px", margin: "0 auto" }}>
            Since 2009, we&apos;ve been India&apos;s trusted wholesale sports equipment supplier — equipping 5000+ clubs, academies, schools, and retailers with championship-grade gear.
          </p>
        </motion.div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section style={{ padding: "5rem 1.5rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}
          >
            <motion.div variants={fadeLeft} className="glass" style={{ padding: "2.5rem" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem", color: "#d4af37" }}>
                <FiTarget size={24} />
              </div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#d4af37", marginBottom: "1rem" }}>Our Mission</h2>
              <p style={{ color: "#bbb", lineHeight: 1.8, fontSize: "0.95rem" }}>
                To democratize access to premium sports equipment by offering top-tier, internationally certified products at wholesale prices — empowering athletes, coaches, and organizations across India and beyond.
              </p>
            </motion.div>
            <motion.div variants={fadeRight} className="glass" style={{ padding: "2.5rem" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem", color: "#d4af37" }}>
                <FiEye size={24} />
              </div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#d4af37", marginBottom: "1rem" }}>Our Vision</h2>
              <p style={{ color: "#bbb", lineHeight: 1.8, fontSize: "0.95rem" }}>
                To become the most trusted and innovative sports equipment wholesale partner in South Asia — driving excellence in manufacturing, sustainability, and customer experience across every product line.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ padding: "5rem 1.5rem", background: "#0f0f0f" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <motion.h2 variants={fadeUp} style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", fontWeight: 800, marginBottom: "0.75rem" }}>
              Why{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Choose Us</span>
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: "#888", maxWidth: "500px", margin: "0 auto" }}>
              We set the standard for wholesale sports equipment.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}
          >
            {whyUs.map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={fadeUp} className="glass card-hover" style={{ padding: "2rem", display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "0.75rem", background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#d4af37" }}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1rem", marginBottom: "0.4rem" }}>{title}</h3>
                  <p style={{ color: "#888", fontSize: "0.875rem", lineHeight: 1.7 }}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ANIMATED STATS ── */}
      <section style={{ padding: "5rem 1.5rem", background: "linear-gradient(135deg,#0f0f0f,#1a1a0f,#0f0f0f)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1.5rem" }}
          >
            <StatCard value={5000} suffix="+" label="Happy Clients" />
            <StatCard value={500} suffix="+" label="Products" />
            <StatCard value={15} suffix="+" label="Years Experience" />
            <StatCard value={50} suffix="+" label="Cities Served" />
          </motion.div>
        </div>
      </section>

      {/* ── EXPERIENCE TIMELINE ── */}
      <section style={{ padding: "5rem 1.5rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <motion.h2 variants={fadeUp} style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", fontWeight: 800, marginBottom: "0.75rem" }}>
              Our{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Journey</span>
            </motion.h2>
          </motion.div>

          <div style={{ position: "relative", paddingLeft: "2rem" }}>
            {/* Vertical line */}
            <div style={{ position: "absolute", left: "0.8rem", top: 0, bottom: 0, width: "2px", background: "linear-gradient(to bottom,#d4af37,rgba(212,175,55,0.2))" }} />

            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                style={{ position: "relative", marginBottom: "2.5rem", paddingLeft: "2rem" }}
              >
                {/* Dot */}
                <div style={{ position: "absolute", left: "-1.35rem", top: "0.25rem", width: "14px", height: "14px", borderRadius: "50%", background: "#d4af37", border: "3px solid #0a0a0a", boxShadow: "0 0 10px rgba(212,175,55,0.5)" }} />
                <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "#d4af37", fontSize: "0.75rem", fontWeight: 700, padding: "0.2rem 0.75rem", borderRadius: "9999px", marginBottom: "0.5rem", border: "1px solid rgba(212,175,55,0.3)" }}>
                  {item.year}
                </span>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.3rem" }}>{item.title}</h3>
                <p style={{ color: "#888", fontSize: "0.9rem", lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section style={{ padding: "5rem 1.5rem", background: "#0f0f0f" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <motion.h2 variants={fadeUp} style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", fontWeight: 800, marginBottom: "0.75rem" }}>
              Meet Our{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Team</span>
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: "#888" }}>The people behind Sports360&apos;s success.</motion.p>
          </motion.div>

          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}
          >
            {team.map(({ name, role, img }) => (
              <motion.div key={name} variants={fadeUp} className="glass card-hover" style={{ padding: "2rem", textAlign: "center" }}>
                <div style={{
                  width: "100px", height: "100px", borderRadius: "50%",
                  backgroundImage: `url(${img})`, backgroundSize: "cover", backgroundPosition: "center",
                  margin: "0 auto 1.25rem", border: "2px solid rgba(212,175,55,0.5)",
                  boxShadow: "0 0 15px rgba(212,175,55,0.1)"
                }} />
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.25rem" }}>{name}</h3>
                <p style={{ color: "#d4af37", fontSize: "0.85rem" }}>{role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
