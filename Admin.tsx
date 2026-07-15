import { useState, useEffect } from "react";
import { useLocation } from "wouter";

type OrderItem = { name: string; price: number; qty: number };
type Order = {
  id: number;
  items: OrderItem[];
  total: string;
  status: string;
  createdAt: string;
};

const STATUS_COLORS: Record<string, string> = {
  pending: "#ff6b00",
  preparing: "#facc15",
  ready: "#22c55e",
  completed: "#71717a",
};

const STATUS_OPTIONS = ["pending", "preparing", "ready", "completed"];

export default function Admin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [, navigate] = useLocation();

  async function fetchOrders() {
    try {
      const res = await fetch("/api/orders");
      if (!res.ok) throw new Error("Failed to load orders");
      const data = await res.json();
      setOrders(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: number, status: string) {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
    } catch (e) {
      alert(e instanceof Error ? e.message : "Unknown error");
    }
  }

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 15000);
    return () => clearInterval(interval);
  }, []);

  const pendingCount = orders.filter((o) => o.status === "pending").length;

  return (
    <div style={{ minHeight: "100vh", background: "var(--black)", color: "var(--white)", fontFamily: "'Inter', sans-serif" }}>
      {/* Admin Nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "var(--black)", borderBottom: "1px solid var(--orange)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1.25rem 1.5rem",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.4rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Pluto Chicken
          </div>
          <div style={{
            fontFamily: "'Anton', sans-serif", fontSize: "0.75rem", letterSpacing: "0.2em",
            textTransform: "uppercase", color: "var(--orange)",
            border: "1px solid var(--orange)", padding: "0.2rem 0.6rem",
          }}>
            Mission Control
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          {pendingCount > 0 && (
            <div style={{
              fontFamily: "'Anton', sans-serif", fontSize: "0.85rem",
              background: "var(--orange)", color: "var(--black)",
              padding: "0.25rem 0.75rem", letterSpacing: "0.1em", textTransform: "uppercase",
            }}>
              {pendingCount} NEW
            </div>
          )}
          <button
            onClick={() => navigate("/")}
            style={{
              fontFamily: "'Anton', sans-serif", fontSize: "1rem", letterSpacing: "0.05em",
              textTransform: "uppercase", background: "none", border: "none",
              color: "var(--gray)", cursor: "pointer",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--white)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--gray)")}
          >
            ← Back to Menu
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Header */}
        <div style={{ marginBottom: "2.5rem", borderBottom: "1px solid var(--orange)", paddingBottom: "1.5rem" }}>
          <h1 style={{
            fontFamily: "'Anton', sans-serif", fontSize: "clamp(2rem, 6vw, 4rem)",
            textTransform: "uppercase", letterSpacing: "0.02em",
          }}>
            Orders
          </h1>
          <p style={{ color: "var(--gray)", fontSize: "0.85rem", marginTop: "0.5rem" }}>
            Auto-refreshes every 15 seconds · {orders.length} total orders
          </p>
        </div>

        {loading && (
          <div style={{ textAlign: "center", color: "var(--gray)", padding: "4rem", fontFamily: "'Anton', sans-serif", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Loading...
          </div>
        )}

        {error && (
          <div style={{ textAlign: "center", color: "var(--orange)", padding: "4rem", fontFamily: "'Anton', sans-serif", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {error}
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div style={{
            textAlign: "center", padding: "6rem 2rem",
            border: "1px solid #27272a",
          }}>
            <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "3rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1rem", color: "var(--gray)" }}>
              No Orders Yet
            </div>
            <p style={{ color: "var(--gray)", fontSize: "0.9rem" }}>
              Orders will appear here as customers place them.
            </p>
          </div>
        )}

        {/* Orders grid */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} onStatusChange={updateStatus} />
          ))}
        </div>
      </div>
    </div>
  );
}

function OrderCard({ order, onStatusChange }: { order: Order; onStatusChange: (id: number, status: string) => void }) {
  const color = STATUS_COLORS[order.status] ?? "var(--gray)";
  const date = new Date(order.createdAt);
  const timeStr = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const dateStr = date.toLocaleDateString([], { month: "short", day: "numeric" });

  return (
    <div style={{
      background: "var(--black-2)",
      border: `1px solid ${order.status === "pending" ? "var(--orange)" : "#27272a"}`,
      padding: "1.5rem 2rem",
      display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "flex-start",
    }}>
      {/* Order ID + time */}
      <div style={{ minWidth: 80 }}>
        <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.5rem", textTransform: "uppercase" }}>
          #{order.id}
        </div>
        <div style={{ fontSize: "0.7rem", color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "0.25rem" }}>
          {dateStr} · {timeStr}
        </div>
      </div>

      {/* Items */}
      <div style={{ flex: 1, minWidth: 200 }}>
        {order.items.map((item, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: "space-between",
            padding: "0.4rem 0",
            borderBottom: i < order.items.length - 1 ? "1px solid #27272a" : "none",
            fontSize: "0.9rem",
          }}>
            <span>
              <span style={{ fontFamily: "'Anton', sans-serif", fontSize: "1rem", textTransform: "uppercase" }}>×{item.qty}</span>
              {" "}{item.name}
            </span>
            <span style={{ color: "var(--orange)", fontFamily: "'Anton', sans-serif" }}>
              ${(item.price * item.qty).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div style={{ textAlign: "right", minWidth: 80 }}>
        <div style={{ fontFamily: "'Anton', sans-serif", fontSize: "1.75rem", color: "var(--orange)" }}>
          ${parseFloat(order.total).toFixed(2)}
        </div>
      </div>

      {/* Status selector */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", minWidth: 160 }}>
        <div style={{
          display: "inline-block", fontFamily: "'Anton', sans-serif", fontSize: "0.75rem",
          letterSpacing: "0.2em", textTransform: "uppercase",
          color, borderBottom: `2px solid ${color}`, paddingBottom: "0.25rem", marginBottom: "0.5rem",
        }}>
          {order.status}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {STATUS_OPTIONS.filter((s) => s !== order.status).map((s) => (
            <StatusButton key={s} label={s} color={STATUS_COLORS[s] ?? "var(--gray)"} onClick={() => onStatusChange(order.id, s)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusButton({ label, color, onClick }: { label: string; color: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Anton', sans-serif", fontSize: "0.65rem",
        letterSpacing: "0.15em", textTransform: "uppercase",
        border: `1px solid ${color}`,
        color: hovered ? "var(--black)" : color,
        background: hovered ? color : "transparent",
        padding: "0.3rem 0.65rem", cursor: "pointer",
        transition: "background 0.15s, color 0.15s",
      }}
    >
      {label}
    </button>
  );
}
