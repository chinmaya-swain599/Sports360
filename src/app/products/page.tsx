"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { FiSearch, FiX, FiShoppingCart, FiHeart, FiStar } from "react-icons/fi";
import { GiCricketBat, GiSoccerBall, GiBasketballBasket, GiWeightLiftingUp, GiRunningShoe, GiShirt } from "react-icons/gi";
import { FaVolleyballBall, FaStar, FaDumbbell } from "react-icons/fa";

/* ─── Animation variants ─── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const stagger: Variants = { visible: { transition: { staggerChildren: 0.08 } } };

/* ─── Product Data ─── */
const categories = ["All", "Cricket", "Football", "Gym", "Basketball", "Volleyball", "Jerseys"];

const allProducts = [
  { id: 1, name: "Pro Cricket Bat", category: "Cricket", price: 8500, rating: 4.8, icon: GiCricketBat, img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=600&auto=format&fit=crop", desc: "Premium English willow bat with ergonomic grip. Used by professional players. Ideal for club and academy bulk orders." },
  { id: 2, name: "Cricket Kit Deluxe", category: "Cricket", price: 15000, rating: 4.9, icon: GiCricketBat, img: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?q=80&w=600&auto=format&fit=crop", desc: "Complete cricket kit with bat, pads, gloves, helmet, and kit bag. Professional-grade equipment for teams." },
  { id: 3, name: "Cricket Training Set", category: "Cricket", price: 6800, rating: 4.5, icon: GiCricketBat, img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop", desc: "Training cones, stumps, and practice balls for academy-level cricket coaching." },
  { id: 4, name: "Match Football Pro", category: "Football", price: 4500, rating: 4.7, icon: GiSoccerBall, img: "https://images.unsplash.com/photo-1614632537190-23e4146777db?q=80&w=600&auto=format&fit=crop", desc: "FIFA-standard match football. Hand-stitched, waterproof panels. Perfect for tournaments and training." },
  { id: 5, name: "Football Kit Team", category: "Football", price: 12000, rating: 4.8, icon: GiSoccerBall, img: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=600&auto=format&fit=crop", desc: "Complete set including goalkeeper gloves, shin guards, bibs, and training cones." },
  { id: 6, name: "Football Boots Elite", category: "Football", price: 7200, rating: 4.6, icon: GiRunningShoe, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop", desc: "Lightweight studs with superior grip. Available in multiple sizes for team orders." },
  { id: 7, name: "Power Dumbbells Set", category: "Gym", price: 18000, rating: 4.9, icon: FaDumbbell, img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop", desc: "Rubber-coated hexagonal dumbbells set (5kg–25kg). Anti-roll design, gym-grade quality." },
  { id: 8, name: "Gym Accessories Pack", category: "Gym", price: 9500, rating: 4.5, icon: GiWeightLiftingUp, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop", desc: "Resistance bands, jump ropes, exercise mats, and wrist wraps in one complete pack." },
  { id: 9, name: "Bench Press Station", category: "Gym", price: 35000, rating: 4.8, icon: GiWeightLiftingUp, img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop", desc: "Adjustable bench press with barbell rack. Heavy-duty steel frame for commercial gyms." },
  { id: 10, name: "Basketball Pro", category: "Basketball", price: 3800, rating: 4.6, icon: GiBasketballBasket, img: "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=600&auto=format&fit=crop", desc: "Official size 7 indoor/outdoor basketball with deep-channel grip technology." },
  { id: 11, name: "Basketball Hoop Set", category: "Basketball", price: 22000, rating: 4.7, icon: GiBasketballBasket, img: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=600&auto=format&fit=crop", desc: "Portable adjustable hoop system with backboard. Suitable for schools and courts." },
  { id: 12, name: "Match Volleyball", category: "Volleyball", price: 3200, rating: 4.5, icon: FaVolleyballBall, img: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=600&auto=format&fit=crop", desc: "Microfiber PU leather volleyball. Soft touch, FIVB standards. Ideal for indoor matches." },
  { id: 13, name: "Volleyball Net Pro", category: "Volleyball", price: 8500, rating: 4.6, icon: FaVolleyballBall, img: "https://images.unsplash.com/photo-1592544607141-86a07cfbbdcb?q=80&w=600&auto=format&fit=crop", desc: "Professional-grade net with steel cable, poles, and boundary lines included." },
  { id: 14, name: "Home Jersey Custom", category: "Jerseys", price: 2500, rating: 4.8, icon: GiShirt, img: "https://images.unsplash.com/photo-1580087433295-ab2600c1030e?q=80&w=600&auto=format&fit=crop", desc: "Sublimation printed jersey. Moisture-wicking fabric. Custom name, number, and logo available." },
  { id: 15, name: "Away Jersey Pack", category: "Jerseys", price: 2800, rating: 4.7, icon: GiShirt, img: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?q=80&w=600&auto=format&fit=crop", desc: "Lightweight breathable material. Team pack of 15 jerseys with shorts included." },
  { id: 16, name: "Training Jersey Set", category: "Jerseys", price: 1800, rating: 4.4, icon: GiShirt, img: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=600&auto=format&fit=crop", desc: "Durable polyester training kit. Available in 12+ colors for team differentiation." },
];

/* ─── Product Modal ─── */
function ProductModal({ product, onClose }: { product: typeof allProducts[0]; onClose: () => void }) {
  const Icon = product.icon;
  const router = useRouter();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 100,
        background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1rem",
      }}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#1a1a1a", border: "1px solid rgba(212,175,55,0.3)",
          borderRadius: "1rem", padding: "2rem", maxWidth: "500px", width: "100%",
          position: "relative",
        }}
      >
        <button onClick={onClose} style={{ position: "absolute", top: "1rem", right: "1rem", background: "none", border: "none", color: "#888", cursor: "pointer" }}>
          <FiX size={22} />
        </button>

        {/* Product Image */}
        <div style={{
          height: "220px", background: `url(${product.img})`, backgroundSize: "cover", backgroundPosition: "center",
          borderRadius: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "1.5rem", border: "1px solid rgba(212,175,55,0.15)", position: "relative"
        }}>
          <div style={{ position: "absolute", top: "1rem", left: "1rem", background: "rgba(15,15,15,0.7)", backdropFilter: "blur(8px)", padding: "0.5rem", borderRadius: "50%", color: "#d4af37", display: "flex", border: "1px solid rgba(212,175,55,0.3)" }}>
            <Icon size={24} />
          </div>
        </div>

        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "#d4af37", fontSize: "0.7rem", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: "9999px", border: "1px solid rgba(212,175,55,0.3)", marginBottom: "0.75rem" }}>
          {product.category}
        </span>
        <h2 style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", marginBottom: "0.5rem" }}>{product.name}</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", marginBottom: "0.75rem" }}>
          {[...Array(5)].map((_, i) => <FaStar key={i} size={13} color={i < Math.round(product.rating) ? "#d4af37" : "#444"} />)}
          <span style={{ color: "#888", fontSize: "0.8rem", marginLeft: "0.5rem" }}>{product.rating}</span>
        </div>
        <p style={{ color: "#aaa", fontSize: "0.9rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>{product.desc}</p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <span style={{ color: "#d4af37", fontWeight: 800, fontSize: "1.5rem" }}>₹ {product.price.toLocaleString()}</span>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button className="btn-outline" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <FiHeart size={14} /> Wishlist
            </button>
            <button onClick={() => router.push('/contact')} className="btn-gold" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <FiShoppingCart size={14} /> Buy Now
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── PAGE ─── */
export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<typeof allProducts[0] | null>(null);
  const router = useRouter();

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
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
        <div style={{ position: "absolute", top: "15%", left: "5%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle,rgba(212,175,55,0.08),transparent 70%)", pointerEvents: "none" }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
          <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} style={{ display: "inline-block", background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.4)", color: "#d4af37", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.4rem 1.2rem", borderRadius: "9999px", marginBottom: "1.5rem" }}>
            Premium Collection
          </motion.span>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900, marginBottom: "1rem" }}>
            Our{" "}
            <span style={{ background: "linear-gradient(135deg,#d4af37,#f5d76e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Products</span>
          </h1>
          <p style={{ color: "#aaa", maxWidth: "500px", margin: "0 auto" }}>
            Browse our complete range of wholesale sports equipment.
          </p>
        </motion.div>
      </section>

      {/* ── SEARCH & FILTER ── */}
      <section style={{ padding: "2rem 1.5rem 0", background: "#0f0f0f" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          {/* Search bar */}
          <div style={{ position: "relative", maxWidth: "500px", margin: "0 auto 2rem" }}>
            <FiSearch style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "#888" }} size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "0.85rem 1rem 0.85rem 2.75rem",
                borderRadius: "0.75rem",
                border: "1px solid rgba(212,175,55,0.3)",
                background: "rgba(255,255,255,0.05)",
                color: "#fff",
                fontSize: "0.9rem",
                outline: "none",
              }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#888", cursor: "pointer" }}>
                <FiX size={16} />
              </button>
            )}
          </div>

          {/* Category filter */}
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: "9999px",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "1px solid",
                  borderColor: activeCategory === cat ? "#d4af37" : "rgba(255,255,255,0.1)",
                  background: activeCategory === cat ? "rgba(212,175,55,0.15)" : "transparent",
                  color: activeCategory === cat ? "#d4af37" : "#aaa",
                  transition: "all 0.3s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT GRID ── */}
      <section style={{ padding: "1rem 1.5rem 5rem", background: "#0f0f0f" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "#888" }}>
              <FiSearch size={48} style={{ marginBottom: "1rem", opacity: 0.5 }} />
              <p style={{ fontSize: "1.1rem" }}>No products found. Try a different search or category.</p>
            </div>
          ) : (
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              key={activeCategory + searchQuery}
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1.5rem" }}
            >
              {filtered.map((product) => {
                const Icon = product.icon;
                return (
                  <motion.div
                    key={product.id}
                    variants={fadeUp}
                    className="glass card-hover"
                    style={{ padding: "1.5rem", cursor: "pointer" }}
                    onClick={() => setSelectedProduct(product)}
                  >
                    {/* Product Image */}
                    <div style={{
                      height: "180px",
                      backgroundImage: `url(${product.img})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      borderRadius: "0.75rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.25rem",
                      border: "1px solid rgba(212,175,55,0.15)",
                      position: "relative",
                    }}>
                      <div style={{ position: "absolute", top: "0.5rem", left: "0.5rem", background: "rgba(15,15,15,0.7)", backdropFilter: "blur(8px)", padding: "0.4rem", borderRadius: "50%", color: "#d4af37", display: "flex", border: "1px solid rgba(212,175,55,0.3)" }}>
                        <Icon size={16} />
                      </div>
                      {/* Wishlist */}
                      <button
                        onClick={(e) => { e.stopPropagation(); }}
                        style={{
                          position: "absolute", top: "0.75rem", right: "0.75rem",
                          width: "32px", height: "32px", borderRadius: "50%",
                          background: "rgba(0,0,0,0.5)", border: "1px solid rgba(212,175,55,0.3)",
                          color: "#d4af37", display: "flex", alignItems: "center", justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <FiHeart size={14} />
                      </button>
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "0.5rem" }}>
                      <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem" }}>{product.name}</h3>
                      <span style={{ fontSize: "0.65rem", background: "rgba(212,175,55,0.15)", color: "#d4af37", border: "1px solid rgba(212,175,55,0.3)", borderRadius: "9999px", padding: "0.15rem 0.5rem", whiteSpace: "nowrap" }}>
                        {product.category}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.2rem", marginBottom: "1rem" }}>
                      {[...Array(5)].map((_, i) => <FaStar key={i} size={11} color={i < Math.round(product.rating) ? "#d4af37" : "#444"} />)}
                      <span style={{ color: "#888", fontSize: "0.75rem", marginLeft: "0.4rem" }}>{product.rating}</span>
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ color: "#d4af37", fontWeight: 800, fontSize: "1.1rem" }}>₹ {product.price.toLocaleString()}</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); router.push('/contact'); }}
                        className="btn-gold"
                        style={{ padding: "0.35rem 0.85rem", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: "0.3rem" }}
                      >
                        <FiShoppingCart size={13} /> Buy Now
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* ── PRODUCT MODAL ── */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
