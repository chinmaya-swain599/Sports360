"use client";

import Link from "next/link";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiShoppingBag, FiAward, FiTruck, FiHeadphones } from "react-icons/fi";
import { GiCricketBat, GiSoccerBall, GiBasketballBasket, GiWeightLiftingUp } from "react-icons/gi";
import { FaVolleyballBall, FaStar, FaQuoteLeft } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";

/* ─── Animation variants ─── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger: Variants = { visible: { transition: { staggerChildren: 0.15 } } };

/* ─── Stats counter hook ─── */
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(false);
  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

/* ─── Data ─── */
const features = [
  { icon: FiAward, title: "Premium Quality", desc: "All products meet international sports standards with certified materials." },
  { icon: FiShoppingBag, title: "Wholesale Pricing", desc: "Competitive bulk pricing for clubs, academies, and retailers." },
  { icon: FiTruck, title: "Fast Delivery", desc: "Reliable nationwide shipping with real-time order tracking." },
  { icon: FiHeadphones, title: "24/7 Support", desc: "Dedicated customer support team ready to assist anytime." },
];

const heroImages = [
  "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
];

const products = [
  { name: "Cricket Kit Pro", category: "Cricket", price: "₹ 12,500", icon: GiCricketBat, img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=600&auto=format&fit=crop" },
  { name: "Football Elite Set", category: "Football", price: "₹ 9,800", icon: GiSoccerBall, img: "https://images.unsplash.com/photo-1614632537190-23e4146777db?q=80&w=600&auto=format&fit=crop" },
  { name: "Gym Power Pack", category: "Gym", price: "₹ 15,000", icon: GiWeightLiftingUp, img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop" },
  { name: "Basketball Pro", category: "Basketball", price: "₹ 7,500", icon: GiBasketballBasket, img: "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=600&auto=format&fit=crop" },
  { name: "Volleyball Match Set", category: "Volleyball", price: "₹ 8,200", icon: FaVolleyballBall, img: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=600&auto=format&fit=crop" },
  { name: "Jersey Team Pack", category: "Jerseys", price: "₹ 5,500", icon: FiShoppingBag, img: "https://images.unsplash.com/photo-1580087433295-ab2600c1030e?q=80&w=600&auto=format&fit=crop" },
];

const testimonials = [
  { name: "Ahsan Raza", role: "Cricket Academy Owner", stars: 5, text: "Sports360 has been our go-to supplier for 3 years. Exceptional quality and the pricing is unbeatable for bulk orders." },
  { name: "Zara Khan", role: "School Sports Director", stars: 5, text: "We equipped our entire school sports department through Sports360. Delivery was fast and products exceeded expectations." },
  { name: "Bilal Ahmed", role: "Football Club Manager", stars: 5, text: "The jersey customization service is outstanding. Our team looks incredibly professional. Highly recommended!" },
];

const stats = [
  { label: "Happy Clients", value: 5000, suffix: "+" },
  { label: "Products", value: 500, suffix: "+" },
  { label: "Years Experience", value: 15, suffix: "+" },
  { label: "Cities Served", value: 50, suffix: "+" },
];

/* ─── Sub-components ─── */
function StatCard({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const count = useCounter(value);
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div style={{ color: "#aaa", fontSize: "0.9rem", marginTop: "0.25rem" }}>{label}</div>
    </div>
  );
}

/* ─── Page ─── */
export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          padding: "6rem 1.5rem 4rem",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              zIndex: 0,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${heroImages[currentSlide]})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            {/* Golden luxury overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(212,175,55,0.4) 0%, rgba(15,15,15,0.8) 100%)",
                mixBlendMode: "multiply",
              }}
            />
            {/* Vignette & text-readability overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(circle at center, rgba(0,0,0,0.3) 0%, rgba(10,10,10,0.98) 100%)",
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* BG gradient orbs */}
        <div style={{ position: "absolute", top: "10%", left: "5%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle,rgba(212,175,55,0.15),transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
        <div style={{ position: "absolute", bottom: "10%", right: "5%", width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(circle,rgba(212,175,55,0.1),transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "900px", textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              display: "inline-block",
              background: "rgba(212,175,55,0.15)",
              border: "1px solid rgba(212,175,55,0.5)",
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
            🏆 India&apos;s Premier Wholesale Sports Brand
          </motion.span>

          <h1
            style={{
              fontSize: "clamp(2.5rem,6vw,5rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: "1.5rem",
              color: "#fff",
            }}
          >
            Equip Your Team with{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#d4af37,#f5d76e,#d4af37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Championship
            </span>{" "}
            Grade Sports Gear
          </h1>

          <p style={{ color: "#aaa", fontSize: "clamp(1rem,2vw,1.2rem)", marginBottom: "2.5rem", maxWidth: "600px", margin: "0 auto 2.5rem" }}>
            Premium wholesale cricket kits, football gear, gym accessories, jerseys and more — delivered across India at unbeatable bulk prices.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/products" className="btn-gold" style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "1rem" }}>
              Shop Now <FiArrowRight />
            </Link>
            <Link href="/contact" className="btn-outline" style={{ fontSize: "1rem" }}>
              Get Wholesale Quote
            </Link>
          </div>

          {/* Mini stats bar using StatCard components */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{
              display: "flex",
              gap: "2rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "3.5rem",
              padding: "1.5rem 2rem",
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(212,175,55,0.15)",
              borderRadius: "1rem",
            }}
          >
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: "5rem 1.5rem", background: "#0f0f0f" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <motion.h2 variants={fadeUp} style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", fontWeight: 800, color: "#fff", marginBottom: "0.75rem" }}>
              Why Choose{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Sports360?
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: "#888", maxWidth: "500px", margin: "0 auto" }}>
              We bring together quality, value, and reliability in every order.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}
          >
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="glass card-hover"
                style={{ padding: "2rem", textAlign: "center" }}
              >
                <div style={{
                  width: "56px", height: "56px", borderRadius: "50%",
                  background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 1.25rem", color: "#d4af37",
                }}>
                  <Icon size={24} />
                </div>
                <h3 style={{ color: "#fff", fontWeight: 700, marginBottom: "0.5rem", fontSize: "1rem" }}>{title}</h3>
                <p style={{ color: "#888", fontSize: "0.875rem", lineHeight: 1.7 }}>{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── POPULAR PRODUCTS ── */}
      <section style={{ padding: "5rem 1.5rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <motion.h2 variants={fadeUp} style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", fontWeight: 800, color: "#fff", marginBottom: "0.75rem" }}>
              Popular{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Products
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: "#888" }}>
              Best-selling sports gear trusted by teams and academies nationwide.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}
          >
            {products.map(({ name, category, price, icon: Icon, img }) => (
              <motion.div
                key={name}
                variants={fadeUp}
                className="glass card-hover"
                style={{ padding: "1.75rem", cursor: "pointer" }}
              >
                {/* Product Image */}
                <div style={{
                  height: "200px",
                  borderRadius: "0.75rem",
                  marginBottom: "1.25rem",
                  border: "1px solid rgba(212,175,55,0.15)",
                  backgroundImage: `url(${img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  position: "relative",
                  overflow: "hidden"
                }}>
                  <div style={{
                    position: "absolute",
                    top: "0.75rem",
                    right: "0.75rem",
                    background: "rgba(15,15,15,0.7)",
                    backdropFilter: "blur(8px)",
                    padding: "0.5rem",
                    borderRadius: "50%",
                    color: "#d4af37",
                    display: "flex",
                    border: "1px solid rgba(212,175,55,0.3)"
                  }}>
                    <Icon size={20} />
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "0.5rem" }}>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1rem" }}>{name}</h3>
                  <span style={{
                    fontSize: "0.7rem", background: "rgba(212,175,55,0.15)", color: "#d4af37",
                    border: "1px solid rgba(212,175,55,0.3)", borderRadius: "9999px", padding: "0.2rem 0.6rem",
                  }}>
                    {category}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", marginBottom: "1rem" }}>
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={12} color="#d4af37" />)}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#d4af37", fontWeight: 800, fontSize: "1.1rem" }}>{price}</span>
                  <Link href="/products" className="btn-gold" style={{ padding: "0.4rem 1rem", fontSize: "0.8rem" }}>
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/products" className="btn-outline">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ padding: "5rem 1.5rem", background: "linear-gradient(135deg,#0f0f0f,#1a1a0f,#0f0f0f)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", fontWeight: 800, color: "#fff", marginBottom: "0.75rem" }}>
              Our{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Numbers
              </span>{" "}
              Speak
            </h2>
            <p style={{ color: "#888" }}>Trusted by thousands of sports enthusiasts, clubs and retailers.</p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2rem" }}
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="glass" style={{ padding: "2rem", textAlign: "center" }}>
                <StatCard {...s} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "5rem 1.5rem", background: "#0a0a0a" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", fontWeight: 800, color: "#fff", marginBottom: "0.75rem" }}>
              What Our{" "}
              <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Clients Say
              </span>
            </h2>
          </div>

          <div style={{ position: "relative", minHeight: "300px" }}>
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: i === activeTestimonial ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                style={{ position: "absolute", width: "100%", pointerEvents: i === activeTestimonial ? "auto" : "none" }}
              >
                <div className="glass" style={{ padding: "2.5rem", textAlign: "center" }}>
                  <FaQuoteLeft style={{ color: "#d4af37", marginBottom: "1rem" }} size={28} />
                  <p style={{ color: "#ccc", fontSize: "1.05rem", lineHeight: 1.8, fontStyle: "italic", marginBottom: "1.5rem" }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.25rem", marginBottom: "0.75rem" }}>
                    {[...Array(t.stars)].map((_, j) => <FaStar key={j} color="#d4af37" size={14} />)}
                  </div>
                  <div style={{ color: "#fff", fontWeight: 700 }}>{t.name}</div>
                  <div style={{ color: "#888", fontSize: "0.85rem" }}>{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "18rem" }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                style={{
                  width: i === activeTestimonial ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  background: i === activeTestimonial ? "#d4af37" : "#444",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        style={{
          position: "relative",
          padding: "7rem 1.5rem",
          borderTop: "1px solid rgba(212,175,55,0.2)",
          borderBottom: "1px solid rgba(212,175,55,0.2)",
          overflow: "hidden"
        }}
      >
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(https://images.unsplash.com/photo-1556816214-cb3ce16c35c2?q=80&w=2000&auto=format&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(212,175,55,0.15) 50%, rgba(15,15,15,0.95) 100%)",
          zIndex: 0,
        }} />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{ position: "relative", zIndex: 1, maxWidth: "700px", margin: "0 auto", textAlign: "center" }}
        >
          <h2 style={{ fontSize: "clamp(1.75rem,3vw,2.75rem)", fontWeight: 900, color: "#fff", marginBottom: "1rem" }}>
            Ready to Gear Up Your{" "}
            <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Team?
            </span>
          </h2>
          <p style={{ color: "#aaa", fontSize: "1.05rem", marginBottom: "2rem" }}>
            Contact us today for exclusive wholesale pricing. Minimum order as low as 10 units.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-gold" style={{ fontSize: "1rem" }}>
              Get Free Quote Now
            </Link>
            <Link href="/products" className="btn-outline" style={{ fontSize: "1rem" }}>
              Browse Products
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
