import { useState, useEffect, useRef, useCallback } from "react";

type CartItem = { price: number; qty: number };
type Cart = Record<string, CartItem>;

/* ─── CART STATE ─────────────────────────────────────── */
function useCart() {
  const [cart, setCart] = useState<Cart>({});
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2200);
  }, []);

  const addToCart = useCallback((name: string, price: number) => {
    setCart((prev) => ({
      ...prev,
      [name]: { price, qty: (prev[name]?.qty ?? 0) + 1 },
    }));
    showToast(`${name} added!`);
  }, [showToast]);

  const changeQty = useCallback((name: string, delta: number) => {
    setCart((prev) => {
      const item = prev[name];
      if (!item) return prev;
      const newQty = item.qty + delta;
      if (newQty <= 0) {
        const next = { ...prev };
        delete next[name];
        return next;
      }
      return { ...prev, [name]: { ...item, qty: newQty } };
    });
  }, []);

  const total = Object.values(cart).reduce((s, i) => s + i.price * i.qty, 0);
  const count = Object.values(cart).reduce((s, i) => s + i.qty, 0);

  const clearCart = useCallback(() => setCart({}), []);

  return { cart, addToCart, changeQty, clearCart, total, count, toastMsg, toastVisible };
}

/* ─── NAV ─────────────────────────────────────────────── */
function Nav({ onMenuClick, onContactClick }: { onMenuClick: () => void; onContactClick: () => void }) {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "var(--black)", borderBottom: "1px solid var(--orange)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "1.25rem 1.5rem",
    }}>
      <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
        Pluto Chicken
      </div>
      <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", color: "var(--orange)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
        Est. 2024
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <button onClick={onMenuClick} style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", letterSpacing: "0.05em",
          textTransform: "uppercase", color: "var(--white)", textDecoration: "none", transition: "color 0.2s",
          padding: 0,
        }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--orange)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--white)")}
        >
          Menu
        </button>
        <button onClick={onContactClick} style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", letterSpacing: "0.05em",
          textTransform: "uppercase", color: "var(--white)", transition: "color 0.2s",
          padding: 0,
        }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--orange)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--white)")}
        >
          Contact
        </button>
        <a href="/admin" style={{
          fontFamily: "'Anton', sans-serif", fontSize: "0.75rem", letterSpacing: "0.2em",
          textTransform: "uppercase", color: "var(--gray)", textDecoration: "none",
          border: "1px solid #27272a", padding: "0.25rem 0.65rem", transition: "color 0.2s, border-color 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.color = "var(--orange)"; e.currentTarget.style.borderColor = "var(--orange)"; }}
          onMouseLeave={e => { e.currentTarget.style.color = "var(--gray)"; e.currentTarget.style.borderColor = "#27272a"; }}
        >
          Admin
        </a>
      </div>
    </nav>
  );
}

/* ─── HERO ────────────────────────────────────────────── */
function Hero({ onExplore }: { onExplore: () => void }) {
  const [imgHovered, setImgHovered] = useState(false);
  return (
    <section className="hero-section" style={{ borderBottom: "1px solid var(--orange)" }}>
      {/* image col */}
      <div
        className="hero-img-col"
        style={{ position: "relative", overflow: "hidden", background: "#1a0a00" }}
        onMouseEnter={() => setImgHovered(true)}
        onMouseLeave={() => setImgHovered(false)}
      >
        {/* gradient bg since no actual image */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 60% 40%, #3a1500 0%, #1a0a00 50%, #0a0500 100%)",
          transition: "opacity 0.7s",
        }} />
        <div style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          opacity: imgHovered ? 0.15 : 0.08, transition: "opacity 0.7s",
        }}>
          <ChickenSvg />
        </div>
        <div style={{
          position: "absolute", top: "1rem", left: "1rem",
          border: "1px solid var(--orange)", background: "rgba(10,10,10,0.8)",
          backdropFilter: "blur(4px)", padding: "0.25rem 0.75rem",
          fontFamily: "'Anton', sans-serif", fontSize: "0.75rem",
          letterSpacing: "0.2em", color: "var(--orange)", textTransform: "uppercase",
        }}>
          Vol. 01 / Issue 1
        </div>
      </div>

      {/* text col */}
      <div style={{ display: "flex", flexDirection: "column" }} className="hero-text-col">
        <div style={{
          padding: "2.5rem", borderBottom: "1px solid var(--orange)",
          flex: 1, display: "flex", flexDirection: "column", justifyContent: "center",
        }}>
          <h1 style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(5rem, 14vw, 11rem)",
            lineHeight: 0.82, textTransform: "uppercase", marginBottom: "1.5rem",
          }}>
            PLUTO<br />
            <span style={{ WebkitTextStroke: "2px var(--orange)", color: "transparent" }}>CHICKEN</span>
          </h1>
          <p style={{ fontWeight: 200, fontSize: "1.5rem", color: "#a1a1aa", marginBottom: "2.5rem" }}>
            Out of This World Chicken.
          </p>
          <a href="#menu" onClick={onExplore} style={{
            display: "inline-block", fontFamily: "'Anton', sans-serif", fontSize: "1.5rem",
            textTransform: "uppercase", background: "var(--orange)", color: "var(--black)",
            padding: "1rem 2rem", textDecoration: "none", transition: "background 0.2s", alignSelf: "flex-start",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--white)")}
            onMouseLeave={e => (e.currentTarget.style.background = "var(--orange)")}
          >
            Explore The Menu
          </a>
        </div>
        <div style={{ display: "flex", gap: "2rem", padding: "2rem 2.5rem" }}>
          {[["01", "Chicken"], ["02", "Beef"], ["03", "Wings"]].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", color: "var(--orange)", marginBottom: "0.2rem" }}>{num}</div>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gray)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CHICKEN SVG PLACEHOLDER ─────────────────────────── */
function ChickenSvg() {
  return (
    <svg viewBox="0 0 200 200" width={300} height={300} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="90" stroke="#ff6b00" strokeWidth="1" opacity="0.3" />
      <circle cx="100" cy="100" r="60" stroke="#ff6b00" strokeWidth="1" opacity="0.2" />
      <text x="100" y="115" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="60" fill="#ff6b00" opacity="0.6">🍗</text>
    </svg>
  );
}

/* ─── MENU GRID ───────────────────────────────────────── */
function MenuGrid({ addToCart }: { addToCart: (name: string, price: number) => void }) {
  return (
    <>
      <div style={{ padding: "2rem 2.5rem", borderBottom: "1px solid var(--orange)" }} id="menu">
        <h2 style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          textTransform: "uppercase", letterSpacing: "0.02em",
        }}>
          Featured Directory
        </h2>
      </div>

      <div className="menu-grid">
        {/* SUPERNOVA CRUNCH — featured large */}
        <FeaturedCard addToCart={addToCart} />

        {/* Galaxy Crisp — standard */}
        <StandardCard
          cat="Chicken Burger" name="Galaxy Crisp" price={12}
          desc="Double fillet, melted pepper jack, crisp pickles, galactic garlic aioli."
          addToCart={addToCart}
        />

        {/* Nebula Blaze — hover fill */}
        <HoverFillCard
          cat="Chicken Burger" name="Nebula Blaze" price={13.5}
          desc="Extra-spicy crispy chicken with jalapeños and fire sauce."
          addToCart={addToCart}
        />

        {/* Black Hole Beef — horizontal */}
        <BeefCard addToCart={addToCart} />

        {/* Dark Matter Double */}
        <DarkMatterCard addToCart={addToCart} />

        {/* Saturn's Rings wings */}
        <WingsCard addToCart={addToCart} />

        {/* Wings full-bleed banner */}
        <BannerCard />

        {/* Sides & Drinks */}
        <SidesCard />

        {/* CTA tile */}
        <CtaCard />
      </div>
    </>
  );
}

function FeaturedCard({ addToCart }: { addToCart: (n: string, p: number) => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <article
      className="card-featured"
      onClick={() => addToCart("The Supernova Crunch", 14.5)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: "pointer" }}
    >
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        opacity: hovered ? 1 : 0.4, transition: "opacity 0.5s",
      }}>
        <div style={{
          width: "100%", height: "100%",
          background: "radial-gradient(ellipse at 50% 30%, #4a2000 0%, #1a0800 60%, #0a0400 100%)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, var(--black) 30%, rgba(10,10,10,0.5) 70%, transparent)",
        }} />
      </div>
      <div style={{ position: "relative", zIndex: 1, fontSize: "0.7rem", letterSpacing: "0.2em", color: "var(--orange)", textTransform: "uppercase", fontWeight: 300, marginBottom: "1rem" }}>
        Chicken Burger — Signature
      </div>
      <div style={{ position: "relative", zIndex: 1 }}>
        <h3 style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          textTransform: "uppercase", lineHeight: 1, marginBottom: "1rem",
          color: hovered ? "var(--orange)" : "var(--white)", transition: "color 0.3s",
        }}>
          The Supernova Crunch
        </h3>
        <p style={{ fontWeight: 300, fontSize: "1rem", color: "#d4d4d8", maxWidth: 400 }}>
          Triple-layer crispy chicken, smoky orange slaw, and our proprietary universe sauce.
        </p>
        <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", color: "var(--orange)", marginTop: "1rem" }}>$14.50</div>
      </div>
    </article>
  );
}

function StandardCard({ cat, name, price, desc, addToCart }: { cat: string; name: string; price: number; desc: string; addToCart: (n: string, p: number) => void }) {
  return (
    <article className="card-standard" onClick={() => addToCart(name, price)} style={{ cursor: "pointer" }}>
      <div>
        <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1rem", color: "var(--orange)", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid rgba(255,107,0,0.3)" }}>{cat}</div>
        <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", textTransform: "uppercase", marginBottom: "0.75rem" }}>{name}</h3>
        <p style={{ fontSize: "0.85rem", fontWeight: 300, color: "var(--gray)" }}>{desc}</p>
      </div>
      <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.75rem", marginTop: "2rem" }}>${price.toFixed(2)}</div>
    </article>
  );
}

function HoverFillCard({ cat, name, price, desc, addToCart }: { cat: string; name: string; price: number; desc: string; addToCart: (n: string, p: number) => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <article
      className="card-hover-fill"
      onClick={() => addToCart(name, price)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        cursor: "pointer",
        background: hovered ? "var(--orange)" : "var(--black)",
        color: hovered ? "var(--black)" : "var(--white)",
        transition: "background 0.25s, color 0.25s",
      }}
    >
      <div>
        <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1rem", color: hovered ? "rgba(10,10,10,0.6)" : "var(--gray)", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid currentColor", transition: "color 0.25s" }}>{cat}</div>
        <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", textTransform: "uppercase", marginBottom: "0.75rem" }}>{name}</h3>
        <p style={{ fontSize: "0.85rem", fontWeight: 300, color: hovered ? "rgba(10,10,10,0.75)" : "var(--gray)", transition: "color 0.25s" }}>{desc}</p>
      </div>
      <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.75rem", marginTop: "2rem" }}>${price.toFixed(2)}</div>
    </article>
  );
}

function BeefCard({ addToCart }: { addToCart: (n: string, p: number) => void }) {
  const [btnHovered, setBtnHovered] = useState(false);
  return (
    <article className="card-beef">
      <div className="beef-text">
        <div>
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--orange)", fontWeight: 300, marginBottom: "1.5rem" }}>Premium Beef</div>
          <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", textTransform: "uppercase", lineHeight: 1, marginBottom: "1rem" }}>The Black Hole Beef</h3>
          <p style={{ fontWeight: 300, fontSize: "1rem", color: "var(--gray)", marginBottom: "1.5rem" }}>Double smash patty with caramelized onions and decadent black truffle mayo. It pulls you in.</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", color: "var(--orange)" }}>$15.00</div>
          <button
            onClick={() => addToCart("The Black Hole Beef", 15)}
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
            style={{
              fontFamily: "'Anton', sans-serif", fontSize: "0.85rem", letterSpacing: "0.15em",
              textTransform: "uppercase", border: "1px solid var(--orange)",
              color: btnHovered ? "var(--black)" : "var(--orange)",
              background: btnHovered ? "var(--orange)" : "transparent",
              padding: "0.6rem 1.5rem", cursor: "pointer", transition: "background 0.2s, color 0.2s",
            }}
          >
            Add to Order
          </button>
        </div>
      </div>
      <div className="beef-img">
        <div style={{
          width: "100%", height: "100%", minHeight: 220,
          background: "radial-gradient(ellipse at 50% 50%, #2a1000 0%, #0f0500 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontSize: 80, opacity: 0.5 }}>🍔</span>
        </div>
      </div>
    </article>
  );
}

function DarkMatterCard({ addToCart }: { addToCart: (n: string, p: number) => void }) {
  const [btnHovered, setBtnHovered] = useState(false);
  return (
    <article className="card-darkmatter">
      <div>
        <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1rem", color: "var(--gray)", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid rgba(255,107,0,0.3)" }}>Beef Burger</div>
        <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", textTransform: "uppercase", lineHeight: 1, marginBottom: "1rem" }}>Dark Matter Double</h3>
        <p style={{ fontWeight: 300, fontSize: "1rem", color: "var(--gray)" }}>Loaded double beef with pickles, mustard, and our signature dark sauce. Heavy by design.</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginTop: "2rem" }}>
        <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", color: "var(--orange)" }}>$16.50</div>
        <button
          onClick={() => addToCart("Dark Matter Double", 16.5)}
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          style={{
            fontFamily: "'Anton', sans-serif", fontSize: "0.85rem", letterSpacing: "0.15em",
            textTransform: "uppercase", border: "1px solid var(--orange)",
            color: btnHovered ? "var(--black)" : "var(--orange)",
            background: btnHovered ? "var(--orange)" : "transparent",
            padding: "0.6rem 1.5rem", cursor: "pointer", transition: "background 0.2s, color 0.2s",
          }}
        >
          Add to Order
        </button>
      </div>
    </article>
  );
}

function WingsCard({ addToCart }: { addToCart: (n: string, p: number) => void }) {
  return (
    <article className="card-wings">
      <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "2.75rem", textTransform: "uppercase", color: "var(--orange)", marginBottom: "0.4rem" }}>Saturn's Rings</h2>
      <p style={{ fontSize: "0.8rem", fontWeight: 300, color: "var(--gray)", marginBottom: "2rem" }}>
        Bone-in wings — choose your orbit.{" "}
        <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.25rem", color: "var(--orange)", marginLeft: "0.75rem" }}>$10.99</span>
      </p>
      <div className="wings-flavors">
        {[
          ["Original Orbit", "Classic crispy wings with our signature savory dust."],
          ["Supernova Spicy", "Dipped in our hottest galaxy blaze sauce."],
          ["Honey Comet", "Sweet sticky honey glaze with a hint of cosmic heat."],
        ].map(([name, desc]) => (
          <div key={name} onClick={() => addToCart(`${name} Wings`, 10.99)} style={{ cursor: "pointer" }}>
            <h4 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", textTransform: "uppercase", marginBottom: "0.25rem" }}>{name}</h4>
            <p style={{ fontSize: "0.75rem", fontWeight: 300, color: "var(--gray)" }}>{desc}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function BannerCard() {
  const [hovered, setHovered] = useState(false);
  return (
    <article
      className="card-banner"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 50% 50%, #3a1800 0%, #0d0500 100%)",
        opacity: hovered ? 0.35 : 0.6,
        transform: hovered ? "scale(1.05)" : "scale(1)",
        transition: "opacity 0.7s, transform 0.7s",
      }} />
      <div style={{
        position: "relative", zIndex: 1,
        fontFamily: "'Anton', sans-serif",
        fontSize: "clamp(5rem, 18vw, 10rem)",
        textTransform: "uppercase", color: "var(--orange)", lineHeight: 1,
      }}>
        Wings
      </div>
    </article>
  );
}

function SidesCard() {
  const sides = [
    ["Orbit Fries", "Crispy golden fries, cosmic seasoning dust.", "$4.50"],
    ["Cosmic Cola", "", "$3.00"],
    ["Nebula Lemonade", "", "$3.50"],
    ["Orbit Orange Blast", "", "$3.50"],
    ["Galaxy Freeze", "", "$3.00"],
  ];
  return (
    <article className="card-sides" style={{ padding: "2rem 2.5rem" }}>
      <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "2.25rem", textTransform: "uppercase", display: "inline-block", borderBottom: "1px solid var(--orange)", paddingBottom: "1rem", marginBottom: "2rem" }}>Sides &amp; Drinks</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {sides.map(([name, desc, price]) => (
          <div key={name} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingBottom: "1rem", borderBottom: "1px solid #27272a" }}>
            <div>
              <h4 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.35rem", textTransform: "uppercase" }}>{name}</h4>
              {desc && <p style={{ fontSize: "0.75rem", fontWeight: 300, color: "var(--gray)", marginTop: "0.2rem" }}>{desc}</p>}
            </div>
            <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.25rem", color: "var(--orange)", marginLeft: "1rem", flexShrink: 0 }}>{price}</div>
          </div>
        ))}
      </div>
    </article>
  );
}

function CtaCard() {
  const [btnHovered, setBtnHovered] = useState(false);
  return (
    <article style={{
      background: "var(--orange)", color: "var(--black)",
      padding: "3rem 2.5rem", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", textAlign: "center", minHeight: 300,
    }}>
      <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(3rem, 10vw, 6rem)", textTransform: "uppercase", lineHeight: 1, marginBottom: "1.25rem" }}>
        Ready To Launch?
      </h2>
      <p style={{ fontWeight: 300, fontSize: "1rem", marginBottom: "2.5rem", maxWidth: 320 }}>
        Drop by our station or order directly to your pod.
      </p>
      <a
        href="#menu"
        onMouseEnter={() => setBtnHovered(true)}
        onMouseLeave={() => setBtnHovered(false)}
        style={{
          fontFamily: "'Anton', sans-serif", fontSize: "1.5rem", textTransform: "uppercase",
          background: btnHovered ? "var(--white)" : "var(--black)",
          color: btnHovered ? "var(--black)" : "var(--white)",
          padding: "1rem 2.5rem", border: "none", cursor: "pointer",
          textDecoration: "none", display: "inline-block", transition: "background 0.2s, color 0.2s",
        }}
      >
        Start Order
      </a>
    </article>
  );
}

/* ─── MENU DATA ───────────────────────────────────────── */
const MENU_ITEMS = [
  { cat: "Chicken", emoji: "🍗", name: "The Supernova Crunch", price: 14.5, desc: "Triple-layer crispy chicken, smoky orange slaw, and our proprietary universe sauce." },
  { cat: "Chicken", emoji: "🍗", name: "Galaxy Crisp", price: 12, desc: "Double fillet, melted pepper jack, crisp pickles, galactic garlic aioli." },
  { cat: "Chicken", emoji: "🍗", name: "Nebula Blaze", price: 13.5, desc: "Extra-spicy crispy chicken with jalapeños and fire sauce." },
  { cat: "Beef", emoji: "🍔", name: "The Black Hole Beef", price: 15, desc: "Double smash patty with caramelized onions and decadent black truffle mayo." },
  { cat: "Beef", emoji: "🍔", name: "Dark Matter Double", price: 16.5, desc: "Loaded double beef with pickles, mustard, and our signature dark sauce." },
  { cat: "Wings", emoji: "🔥", name: "Original Orbit Wings", price: 10.99, desc: "Classic crispy wings with our signature savory dust." },
  { cat: "Wings", emoji: "🔥", name: "Supernova Spicy Wings", price: 10.99, desc: "Dipped in our hottest galaxy blaze sauce." },
  { cat: "Wings", emoji: "🔥", name: "Honey Comet Wings", price: 10.99, desc: "Sweet sticky honey glaze with a hint of cosmic heat." },
  { cat: "Sides", emoji: "🍟", name: "Orbit Fries", price: 4.5, desc: "Crispy golden fries tossed in cosmic seasoning dust." },
  { cat: "Drinks", emoji: "🥤", name: "Cosmic Cola", price: 3, desc: "Ice-cold cola with a galactic chill." },
  { cat: "Drinks", emoji: "🥤", name: "Nebula Lemonade", price: 3.5, desc: "Fresh-squeezed with a hint of stardust sweetness." },
  { cat: "Drinks", emoji: "🥤", name: "Orbit Orange Blast", price: 3.5, desc: "Fizzy orange with a cosmic kick." },
  { cat: "Drinks", emoji: "🥤", name: "Galaxy Freeze", price: 3, desc: "Frozen slushie — choose your orbit flavour." },
  { cat: "Sauces", emoji: "🫙", name: "Universe Sauce", price: 0.99, desc: "Our signature house sauce. Pairs with everything." },
  { cat: "Sauces", emoji: "🫙", name: "Fire Sauce", price: 0.99, desc: "Extra hot, for the brave travellers." },
  { cat: "Sauces", emoji: "🫙", name: "Galaxy Blaze", price: 0.99, desc: "Sweet heat with a cosmic smoky finish." },
  { cat: "Sauces", emoji: "🫙", name: "Dark Sauce", price: 0.99, desc: "Rich and smoky. Heavy by design." },
];

const MENU_CATS = ["All", "Chicken", "Beef", "Wings", "Sides", "Drinks", "Sauces"] as const;
type MenuCat = typeof MENU_CATS[number];

/* ─── MENU OVERLAY ────────────────────────────────────── */
function MenuOverlay({ open, onClose, addToCart }: {
  open: boolean; onClose: () => void; addToCart: (n: string, p: number) => void;
}) {
  const [activeTab, setActiveTab] = useState<MenuCat>("All");

  const filtered = activeTab === "All" ? MENU_ITEMS : MENU_ITEMS.filter(i => i.cat === activeTab);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 600,
      background: "var(--black)",
      transform: open ? "translateY(0)" : "translateY(100%)",
      transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)",
      display: "flex", flexDirection: "column", overflowY: "auto",
    }}>
      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        background: "var(--black)", borderBottom: "1px solid var(--orange)",
        padding: "1.25rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Full Menu
          </div>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--orange)", textTransform: "uppercase", marginTop: "0.15rem" }}>
            Out of this world chicken
          </div>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      {/* Category tabs */}
      <div style={{
        position: "sticky", top: "72px", zIndex: 10,
        background: "var(--black-2)", borderBottom: "1px solid var(--orange)",
        display: "flex", gap: 0, overflowX: "auto",
      }}>
        {MENU_CATS.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            style={{
              fontFamily: "'Anton', sans-serif", fontSize: "0.9rem", letterSpacing: "0.12em",
              textTransform: "uppercase", padding: "1rem 1.5rem", border: "none", cursor: "pointer",
              background: activeTab === cat ? "var(--orange)" : "transparent",
              color: activeTab === cat ? "var(--black)" : "var(--gray)",
              borderRight: "1px solid var(--orange)",
              transition: "background 0.2s, color 0.2s", whiteSpace: "nowrap", flexShrink: 0,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 0, flex: 1,
      }}>
        {filtered.map((item) => (
          <MenuItemCard key={item.name} item={item} addToCart={addToCart} />
        ))}
      </div>

      {/* Footer strip */}
      <div style={{
        borderTop: "1px solid var(--orange)", padding: "1.25rem 2rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gray)",
      }}>
        <span>Pluto Chicken — Bank Colony, Pakistan</span>
        <span style={{ color: "var(--orange)" }}>Click any item to add to order</span>
      </div>
    </div>
  );
}

function MenuItemCard({ item, addToCart }: {
  item: typeof MENU_ITEMS[number]; addToCart: (n: string, p: number) => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <article
      onClick={() => addToCart(item.name, item.price)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "2rem 2.5rem",
        background: hovered ? "var(--black-2)" : "var(--black)",
        borderRight: "1px solid var(--orange)", borderBottom: "1px solid var(--orange)",
        cursor: "pointer", transition: "background 0.2s",
        display: "flex", flexDirection: "column", gap: "0.75rem", minHeight: 200,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{
          fontFamily: "'Anton', sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em",
          textTransform: "uppercase", color: "var(--orange)",
        }}>{item.cat}</span>
        <span style={{ fontSize: "1.4rem" }}>{item.emoji}</span>
      </div>
      <h3 style={{
        fontFamily: "'Anton', sans-serif", fontSize: "1.5rem", textTransform: "uppercase",
        color: hovered ? "var(--orange)" : "var(--white)", transition: "color 0.2s", lineHeight: 1.1,
      }}>{item.name}</h3>
      {item.desc && (
        <p style={{ fontSize: "0.8rem", fontWeight: 300, color: "var(--gray)", lineHeight: 1.6 }}>{item.desc}</p>
      )}
      <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.5rem", color: "var(--orange)" }}>
          ${item.price.toFixed(2)}
        </span>
        <span style={{
          fontFamily: "'Anton', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em",
          textTransform: "uppercase", color: hovered ? "var(--orange)" : "var(--gray)",
          transition: "color 0.2s", border: `1px solid ${hovered ? "var(--orange)" : "var(--gray)"}`,
          padding: "0.25rem 0.65rem",
        }}>
          + Add
        </span>
      </div>
    </article>
  );
}

/* ─── CONTACT OVERLAY ─────────────────────────────────── */
function ContactOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "review", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSending(true);
    const subjectLine = form.subject === "problem"
      ? `[Problem Report] from ${form.name}`
      : form.subject === "review"
      ? `[Review] from ${form.name}`
      : `[General] from ${form.name}`;
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:mf5126609@gmail.com?subject=${encodeURIComponent(subjectLine)}&body=${body}`, "_blank");
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 600);
  }

  function handleClose() {
    setSent(false);
    setForm({ name: "", email: "", subject: "review", message: "" });
    onClose();
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "var(--black-3)", border: "1px solid #27272a",
    color: "var(--white)", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem",
    padding: "0.85rem 1rem", outline: "none", transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Anton', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em",
    textTransform: "uppercase", color: "var(--orange)", display: "block", marginBottom: "0.4rem",
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 600,
      background: "var(--black)",
      transform: open ? "translateY(0)" : "translateY(100%)",
      transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)",
      display: "flex", flexDirection: "column", overflowY: "auto",
    }}>
      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        background: "var(--black)", borderBottom: "1px solid var(--orange)",
        padding: "1.25rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Contact Us
          </div>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--orange)", textTransform: "uppercase", marginTop: "0.15rem" }}>
            We read every message
          </div>
        </div>
        <CloseButton onClick={handleClose} />
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "3rem 2rem" }}>
        <div style={{ width: "100%", maxWidth: 640 }}>

          {sent ? (
            /* Success state */
            <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
              <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>🚀</div>
              <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "3rem", textTransform: "uppercase", color: "var(--orange)", marginBottom: "1rem" }}>
                Message Sent!
              </h2>
              <p style={{ color: "var(--gray)", fontSize: "0.95rem", marginBottom: "2.5rem", lineHeight: 1.7 }}>
                Thanks for reaching out, {form.name}. We'll get back to you shortly at <span style={{ color: "var(--white)" }}>{form.email}</span>.
              </p>
              <button
                onClick={handleClose}
                style={{
                  fontFamily: "'Anton', sans-serif", fontSize: "1.2rem", textTransform: "uppercase",
                  background: "var(--orange)", color: "var(--black)", border: "none",
                  padding: "0.9rem 2.5rem", cursor: "pointer",
                }}
              >
                Back to Menu
              </button>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ borderBottom: "1px solid var(--orange)", paddingBottom: "2rem", marginBottom: "0.5rem" }}>
                <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: "clamp(2.5rem, 8vw, 5rem)", textTransform: "uppercase", lineHeight: 1, marginBottom: "0.75rem" }}>
                  Drop Us A <span style={{ WebkitTextStroke: "1.5px var(--orange)", color: "transparent" }}>Signal</span>
                </h2>
                <p style={{ color: "var(--gray)", fontSize: "0.85rem", lineHeight: 1.7 }}>
                  Report a problem, share a review, or just say hello. Our crew checks messages daily.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                <div>
                  <label style={labelStyle}>Your Name</label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="Buzz Lightyear" required
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "var(--orange)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "#27272a")}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email Address</label>
                  <input
                    name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="you@galaxy.com" required
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "var(--orange)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "#27272a")}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>What's This About?</label>
                <select
                  name="subject" value={form.subject} onChange={handleChange}
                  style={{ ...inputStyle, cursor: "pointer" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "var(--orange)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#27272a")}
                >
                  <option value="review">⭐ Share a Review</option>
                  <option value="problem">🚨 Report a Problem</option>
                  <option value="general">📡 General Inquiry</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>Your Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  placeholder="Tell us what's on your mind..."
                  required rows={5}
                  style={{ ...inputStyle, resize: "vertical", minHeight: 140 }}
                  onFocus={e => (e.currentTarget.style.borderColor = "var(--orange)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "#27272a")}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                style={{
                  fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", textTransform: "uppercase",
                  background: sending ? "var(--gray)" : "var(--orange)", color: "var(--black)",
                  border: "none", padding: "1.1rem 2rem", cursor: sending ? "not-allowed" : "pointer",
                  letterSpacing: "0.08em", transition: "background 0.2s", alignSelf: "flex-start",
                }}
                onMouseEnter={e => { if (!sending) e.currentTarget.style.background = "var(--white)"; }}
                onMouseLeave={e => { if (!sending) e.currentTarget.style.background = "var(--orange)"; }}
              >
                {sending ? "Launching..." : "Send Message 🚀"}
              </button>

              <p style={{ fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)" }}>
                Or email us directly at{" "}
                <a href="mailto:mf5126609@gmail.com" style={{ color: "var(--orange)", textDecoration: "none" }}>
                  mf5126609@gmail.com
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── CART FAB ────────────────────────────────────────── */
function SocialFabs() {
  const [waHovered, setWaHovered] = useState(false);
  const [igHovered, setIgHovered] = useState(false);
  const phone = "923199458773";
  const message = encodeURIComponent("Hi! I'd like to place an order from Pluto Chicken 🚀");
  const waHref = `https://wa.me/${phone}?text=${message}`;
  const igHref = "https://instagram.com/_pluuuuuto";

  const fabBase: React.CSSProperties = {
    textDecoration: "none", color: "#fff",
    fontFamily: "'Anton', sans-serif", fontSize: "0.95rem",
    letterSpacing: "0.08em", textTransform: "uppercase",
    padding: "0.9rem 1.3rem",
    display: "flex", alignItems: "center", gap: "0.6rem",
    transition: "background 0.2s, transform 0.2s, box-shadow 0.2s",
  };

  return (
    <div style={{
      position: "fixed", bottom: "2rem", left: "2rem", zIndex: 200,
      display: "flex", flexDirection: "column", gap: "0.65rem",
    }}>
      {/* Instagram */}
      <a
        href={igHref}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIgHovered(true)}
        onMouseLeave={() => setIgHovered(false)}
        style={{
          ...fabBase,
          background: igHovered
            ? "linear-gradient(135deg,#f77737,#e1306c,#833ab4)"
            : "linear-gradient(135deg,#f58529,#dd2a7b,#8134af)",
          transform: igHovered ? "translateY(-2px)" : "translateY(0)",
          boxShadow: igHovered
            ? "0 6px 28px rgba(225,48,108,0.55)"
            : "0 4px 20px rgba(225,48,108,0.35)",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
        Instagram
      </a>

      {/* WhatsApp */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setWaHovered(true)}
        onMouseLeave={() => setWaHovered(false)}
        style={{
          ...fabBase,
          background: waHovered ? "#20d366" : "#25d366",
          transform: waHovered ? "translateY(-2px)" : "translateY(0)",
          boxShadow: waHovered
            ? "0 6px 28px rgba(37,211,102,0.55)"
            : "0 4px 20px rgba(37,211,102,0.35)",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 32 32" fill="currentColor">
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.827.737 5.48 2.027 7.788L0 32l8.468-2.004A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.27 13.27 0 01-6.784-1.857l-.487-.29-5.025 1.189 1.212-4.902-.319-.503A13.267 13.267 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.27-9.862c-.398-.2-2.355-1.163-2.72-1.295-.366-.133-.632-.2-.898.2-.266.398-1.03 1.295-1.264 1.562-.232.265-.465.298-.863.1-.398-.2-1.682-.62-3.203-1.977-1.184-1.057-1.983-2.362-2.215-2.76-.232-.398-.025-.613.175-.811.178-.178.398-.465.597-.697.2-.232.266-.398.398-.664.133-.265.067-.498-.033-.697-.1-.2-.898-2.163-1.23-2.96-.324-.778-.654-.672-.898-.685l-.764-.013c-.266 0-.697.1-1.063.498-.366.398-1.396 1.363-1.396 3.326s1.43 3.858 1.629 4.124c.2.265 2.814 4.296 6.82 6.026.953.412 1.697.657 2.278.841.957.305 1.828.262 2.517.159.768-.115 2.355-.963 2.688-1.893.333-.93.333-1.727.232-1.893-.1-.165-.366-.265-.764-.464z"/>
        </svg>
        WhatsApp
      </a>
    </div>
  );
}

function CartFab({ count, onClick }: { count: number; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  if (count === 0) return null;
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "fixed", bottom: "2rem", right: "2rem", zIndex: 200,
        background: hovered ? "var(--white)" : "var(--orange)",
        color: "var(--black)", border: "none", cursor: "pointer",
        fontFamily: "'Anton', sans-serif", fontSize: "1rem",
        letterSpacing: "0.1em", textTransform: "uppercase",
        padding: "1rem 1.5rem", display: "flex", alignItems: "center", gap: "0.75rem",
        transition: "background 0.2s, transform 0.2s",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        boxShadow: "0 4px 24px rgba(255,107,0,0.4)",
      }}
    >
      🛒 Your Order
      <span style={{
        background: "var(--black)", color: "var(--orange)",
        fontSize: "0.85rem", padding: "0.15rem 0.5rem", minWidth: "1.5rem", textAlign: "center",
      }}>
        {count}
      </span>
    </button>
  );
}

/* ─── CART DRAWER ─────────────────────────────────────── */
function CartDrawer({
  open, onClose, cart, changeQty, total, onOrderPlaced,
}: {
  open: boolean; onClose: () => void;
  cart: Cart; changeQty: (n: string, d: number) => void; total: number;
  onOrderPlaced: () => void;
}) {
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function checkout() {
    if (submitting) return;
    setSubmitting(true);
    const items = Object.entries(cart).map(([name, { price, qty }]) => ({ name, price, qty }));
    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, total: total.toFixed(2) }),
      });
    } catch (_) {
      // still show success to user even if network fails
    }
    setSubmitting(false);
    setCheckoutDone(true);
    onOrderPlaced();
    setTimeout(() => { setCheckoutDone(false); onClose(); }, 2000);
  }

  const names = Object.keys(cart);

  return (
    <>
      {/* overlay */}
      {open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
            zIndex: 300, backdropFilter: "blur(2px)",
          }}
        />
      )}
      {/* drawer */}
      <div style={{
        position: "fixed", top: 0, right: open ? 0 : -480,
        width: "100%", maxWidth: 480, height: "100%",
        background: "var(--black-2)", borderLeft: "1px solid var(--orange)",
        zIndex: 400, display: "flex", flexDirection: "column",
        transition: "right 0.35s cubic-bezier(0.4,0,0.2,1)",
      }}>
        {/* header */}
        <div style={{ padding: "1.5rem 2rem", borderBottom: "1px solid var(--orange)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Your Order</h3>
          <CloseButton onClick={onClose} />
        </div>

        {/* items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem 2rem" }}>
          {names.length === 0 ? (
            <p style={{ textAlign: "center", color: "var(--gray)", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.15em", marginTop: "3rem" }}>
              Your order is empty.<br />Add something from the menu!
            </p>
          ) : (
            names.map((name) => {
              const { price, qty } = cart[name];
              return (
                <div key={name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.25rem 0", borderBottom: "1px solid #27272a", gap: "1rem" }}>
                  <div>
                    <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", textTransform: "uppercase" }}>{name}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.4rem" }}>
                      <QtyBtn onClick={() => changeQty(name, -1)}>−</QtyBtn>
                      <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "1rem", minWidth: "1.5rem", textAlign: "center" }}>{qty}</span>
                      <QtyBtn onClick={() => changeQty(name, 1)}>+</QtyBtn>
                    </div>
                  </div>
                  <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.1rem", color: "var(--orange)", flexShrink: 0 }}>
                    ${(price * qty).toFixed(2)}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* footer */}
        <div style={{ padding: "1.5rem 2rem", borderTop: "1px solid var(--orange)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--gray)" }}>Total</span>
            <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "2rem", color: "var(--orange)" }}>${total.toFixed(2)}</span>
          </div>
          <CheckoutButton onClick={checkout} done={checkoutDone} />
        </div>
      </div>
    </>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "none", border: `1px solid ${hovered ? "var(--orange)" : "var(--gray)"}`,
        color: hovered ? "var(--orange)" : "var(--white)",
        fontFamily: "'Anton', sans-serif", fontSize: "1rem",
        padding: "0.4rem 0.9rem", cursor: "pointer", textTransform: "uppercase",
        transition: "border-color 0.2s, color 0.2s",
      }}
    >
      Close
    </button>
  );
}

function QtyBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "var(--orange)" : "none",
        border: "1px solid var(--orange)",
        color: hovered ? "var(--black)" : "var(--orange)",
        fontFamily: "'Anton', sans-serif", fontSize: "1rem",
        width: 28, height: 28, cursor: "pointer",
        transition: "background 0.2s, color 0.2s",
      }}
    >
      {children}
    </button>
  );
}

function CheckoutButton({ onClick, done }: { onClick: () => void; done: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "100%", fontFamily: "'Anton', sans-serif", fontSize: "1.4rem",
        textTransform: "uppercase",
        background: done ? "var(--white)" : hovered ? "var(--white)" : "var(--orange)",
        color: "var(--black)", border: "none", padding: "1.1rem", cursor: "pointer",
        letterSpacing: "0.1em", transition: "background 0.2s",
      }}
    >
      {done ? "Order Launched! 🚀" : "Launch Order 🚀"}
    </button>
  );
}

/* ─── TOAST ───────────────────────────────────────────── */
function Toast({ msg, visible }: { msg: string; visible: boolean }) {
  return (
    <div style={{
      position: "fixed", bottom: "6rem", right: "2rem", zIndex: 500,
      background: "var(--black-3)", border: "1px solid var(--orange)",
      color: "var(--white)", fontFamily: "'Anton', sans-serif", fontSize: "0.95rem",
      textTransform: "uppercase", letterSpacing: "0.1em",
      padding: "0.85rem 1.5rem",
      transform: visible ? "translateY(0)" : "translateY(20px)",
      opacity: visible ? 1 : 0,
      transition: "opacity 0.3s, transform 0.3s",
      pointerEvents: "none",
    }}>
      {msg}
    </div>
  );
}

/* ─── LOCATIONS ───────────────────────────────────────── */
const LOCATIONS = [
  {
    id: "alpha",
    tag: "01 / ALPHA BASE",
    name: "Bank Colony",
    address: "Bank Colony, Near DAM",
    city: "Pakistan",
    hours: "11AM – 3AM Daily",
    phone: "03199458773",
    note: "Flagship · Dine-in + Takeaway",
  },
];

function Locations() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="locations" style={{ borderTop: "1px solid var(--orange)" }}>
      {/* Section header */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "2rem 2.5rem", borderBottom: "1px solid var(--orange)",
      }}>
        <h2 style={{
          fontFamily: "'Anton', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          textTransform: "uppercase", letterSpacing: "0.04em", margin: 0,
        }}>
          Find Us
        </h2>
        <div style={{
          fontFamily: "'Anton', sans-serif", fontSize: "0.7rem", letterSpacing: "0.25em",
          textTransform: "uppercase", color: "var(--orange)",
        }}>
          {LOCATIONS.length} Locations
        </div>
      </div>

      {/* Location cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {LOCATIONS.map((loc, i) => {
          const isHovered = hovered === loc.id;
          return (
            <div
              key={loc.id}
              onMouseEnter={() => setHovered(loc.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                padding: "2.5rem",
                borderRight: i < LOCATIONS.length - 1 ? "1px solid var(--orange)" : undefined,
                borderBottom: "1px solid var(--orange)",
                background: isHovered ? "var(--black-2)" : "var(--black)",
                transition: "background 0.2s",
                display: "flex", flexDirection: "column", gap: "1.4rem",
              }}
            >
              <div style={{
                fontFamily: "'Anton', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em",
                textTransform: "uppercase", color: "var(--orange)",
              }}>
                {loc.tag}
              </div>
              <div>
                <div style={{
                  fontFamily: "'Anton', sans-serif", fontSize: "1.6rem",
                  textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "0.5rem",
                }}>
                  {loc.name}
                </div>
                <div style={{ color: "var(--gray)", fontSize: "0.85rem", lineHeight: 1.6 }}>
                  {loc.address}<br />{loc.city}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                  <span style={{ color: "var(--orange)", fontSize: "0.7rem" }}>⏱</span>
                  <span style={{ color: "var(--gray)", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>{loc.hours}</span>
                </div>
                <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                  <span style={{ color: "var(--orange)", fontSize: "0.7rem" }}>📞</span>
                  <a href={`tel:${loc.phone.replace(/\D/g, "")}`} style={{
                    color: "var(--gray)", fontSize: "0.82rem", textDecoration: "none",
                    letterSpacing: "0.06em",
                    transition: "color 0.2s",
                  }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--white)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--gray)")}
                  >
                    {loc.phone}
                  </a>
                </div>
              </div>
              <div style={{
                marginTop: "auto",
                fontFamily: "'Anton', sans-serif", fontSize: "0.62rem", letterSpacing: "0.2em",
                textTransform: "uppercase", color: isHovered ? "var(--orange)" : "#444",
                transition: "color 0.2s",
              }}>
                {loc.note}
              </div>
            </div>
          );
        })}
      </div>

      {/* Contact strip */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        borderBottom: "1px solid var(--orange)",
      }}>
        {[
          { label: "Email", value: "mf5126609@gmail.com", href: "mailto:mf5126609@gmail.com" },
          { label: "Phone", value: "03199458773", href: "tel:03199458773" },
          { label: "Instagram", value: "@_pluuuuuto", href: "https://instagram.com/_pluuuuuto" },
        ].map((item, i, arr) => (
          <div key={item.label} style={{
            padding: "1.75rem 2.5rem",
            borderRight: i < arr.length - 1 ? "1px solid var(--orange)" : undefined,
          }}>
            <div style={{
              fontFamily: "'Anton', sans-serif", fontSize: "0.62rem", letterSpacing: "0.22em",
              textTransform: "uppercase", color: "var(--gray)", marginBottom: "0.4rem",
            }}>
              {item.label}
            </div>
            <a href={item.href} style={{
              fontFamily: "'Anton', sans-serif", fontSize: "0.9rem", letterSpacing: "0.05em",
              textTransform: "uppercase", color: "var(--white)", textDecoration: "none", transition: "color 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--orange)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--white)")}
            >
              {item.value}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── FOOTER ──────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--orange)",
      padding: "2rem 2.5rem",
      display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem",
      fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--gray)",
    }}>
      <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.6rem", color: "var(--white)", letterSpacing: "0.05em" }}>
        Pluto<span style={{ color: "var(--orange)" }}>.</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{ width: 8, height: 8, background: "var(--orange)", borderRadius: "50%", flexShrink: 0 }} />
        Bank Colony, Near DAM · Pakistan
      </div>
      <div>Open Late — 11AM to 3AM</div>
      <div>© 2024 Pluto Chicken. All rights reserved.</div>
    </footer>
  );
}

/* ─── STYLES ──────────────────────────────────────────── */
const globalStyles = `
  .site-wrap {
    max-width: 1600px;
    margin: 0 auto;
    border-left: 1px solid var(--orange);
    border-right: 1px solid var(--orange);
  }

  .hero-section {
    display: flex;
    flex-direction: column;
    min-height: 85vh;
  }
  .hero-img-col {
    width: 100%;
    min-height: 300px;
    border-bottom: 1px solid var(--orange);
    flex-shrink: 0;
  }
  .hero-text-col {
    width: 100%;
    display: flex;
    flex-direction: column;
    color: #ffffff;
  }

  .menu-grid {
    display: grid;
    grid-template-columns: 1fr;
  }

  .menu-grid > article {
    border-right: 1px solid var(--orange);
    border-bottom: 1px solid var(--orange);
    position: relative;
    overflow: hidden;
  }

  .card-featured {
    background: var(--black-2);
    padding: 2.5rem;
    min-height: 400px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .card-standard {
    background: var(--black-3);
    padding: 2rem 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 260px;
  }

  .card-hover-fill {
    padding: 2rem 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 260px;
  }

  .card-beef {
    display: flex;
    flex-direction: column;
    background: var(--black);
  }

  .beef-text {
    padding: 2rem 2.5rem;
    border-bottom: 1px solid var(--orange);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 280px;
  }

  .beef-img {
    min-height: 220px;
    overflow: hidden;
    background: #1a0a00;
  }

  .card-darkmatter {
    background: var(--black-2);
    padding: 2rem 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 300px;
  }

  .card-wings {
    background: var(--black);
    padding: 2rem 2.5rem;
  }

  .wings-flavors {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .card-banner {
    position: relative;
    height: 320px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0d0500;
    cursor: default;
  }

  .card-sides {
    background: var(--black-3);
  }

  @media (min-width: 768px) {
    .hero-section { flex-direction: row; }
    .hero-img-col {
      width: 60% !important;
      border-bottom: none !important;
      border-right: 1px solid var(--orange);
      min-height: 85vh !important;
    }
    .hero-text-col { width: 40% !important; }

    .menu-grid { grid-template-columns: repeat(2, 1fr); }

    .card-beef { flex-direction: row !important; }
    .beef-text { width: 50%; border-bottom: none !important; border-right: 1px solid var(--orange); }
    .beef-img { width: 50%; min-height: 100% !important; }

    .wings-flavors { grid-template-columns: repeat(3, 1fr); }
  }

  @media (min-width: 1024px) {
    .menu-grid { grid-template-columns: repeat(4, 1fr); }
    .card-featured  { grid-column: span 2; }
    .card-beef      { grid-column: span 2; }
    .card-darkmatter { grid-column: span 2; }
    .card-wings     { grid-column: span 2; }
    .card-banner    { grid-column: span 4; }
    .card-sides     { grid-column: span 2; }
    .cta-card-wrapper { grid-column: span 2; }
  }
`;

/* ─── APP ─────────────────────────────────────────────── */
export default function App() {
  const { cart, addToCart, changeQty, clearCart, total, count, toastMsg, toastVisible } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = globalStyles;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  return (
    <>
      <Nav onMenuClick={() => setMenuOpen(true)} onContactClick={() => setContactOpen(true)} />
      <div className="site-wrap">
        <Hero onExplore={() => setMenuOpen(true)} />
        <MenuGrid addToCart={addToCart} />
        <Locations />
        <Footer />
      </div>
      <SocialFabs />
      <CartFab count={count} onClick={() => setCartOpen(true)} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        changeQty={changeQty}
        total={total}
        onOrderPlaced={clearCart}
      />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} addToCart={addToCart} />
      <ContactOverlay open={contactOpen} onClose={() => setContactOpen(false)} />
      <Toast msg={toastMsg} visible={toastVisible} />
    </>
  );
}
