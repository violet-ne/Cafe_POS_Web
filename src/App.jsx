import { useState } from "react";
import { products, money } from "./products";
import "./App.css";

export default function App() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [paid, setPaid] = useState("");
  const [lastChange, setLastChange] = useState(0);
  const [showHistory, setShowHistory] = useState(false);

  // Derive categories
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter visible products
  const visible = products.filter(
    (p) => category === "All" || p.category === category
  );

  // Cart total
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const paidCents = Math.round(Number(paid) * 100);

  function addToCart(product) {
    const found = cart.find((i) => i.id === product.id);
    if (found) changeQty(product.id, 1);
    else setCart([...cart, { ...product, qty: 1 }]);
  }

  function changeQty(id, amount) {
    setCart(
      cart
        .map((i) => (i.id === id ? { ...i, qty: i.qty + amount } : i))
        .filter((i) => i.qty > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  function checkout() {
    const order = {
      id: orders.length + 1,
      items: cart,
      total,
      paid: paidCents,
      change: paidCents - total,
      time: new Date().toLocaleTimeString(),
    };
    setOrders([...orders, order]);
    setLastChange(order.change);
    setCart([]);
    setPaid("");
  }

  // Quick cash buttons
  const quickPays = [0, 500, 1000, 2000, 5000].filter((v) => v >= total || total === 0);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1>☕ Cafe POS</h1>
        </div>
        <button className="history-toggle" onClick={() => setShowHistory(!showHistory)}>
          📋 History ({orders.length})
        </button>
      </header>

      <div className="main-layout">
        {/* Left: Products */}
        <section className="products-section">
          {/* Category filter */}
          <div className="category-bar">
            {categories.map((c) => (
              <button
                key={c}
                className={`category-btn ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Product grid */}
          <div className="product-grid">
            {visible.map((p) => (
              <button
                key={p.id}
                className="product-card"
                onClick={() => addToCart(p)}
              >
                <div className="product-image">
                  {p.image}
                </div>
                <div className="product-info">
                  <span className="product-name">{p.name}</span>
                  <span className="product-price">{money(p.price)}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Right: Cart & Payment */}
        <section className="cart-section">
          <div className="cart-header">
            <h2>Current Order</h2>
            {cart.length > 0 && (
              <button className="clear-btn" onClick={clearCart}>Clear</button>
            )}
          </div>

          <div className="cart-items">
            {cart.length === 0 ? (
              <div className="cart-empty">Add items from the menu</div>
            ) : (
              cart.map((i) => (
                <div key={i.id} className="cart-item">
                  <span className="item-name">{i.image} {i.name}</span>
                  <div className="item-controls">
                    <button className="qty-btn" onClick={() => changeQty(i.id, -1)}>−</button>
                    <span className="qty">{i.qty}</span>
                    <button className="qty-btn" onClick={() => changeQty(i.id, 1)}>+</button>
                  </div>
                  <span className="item-total">{money(i.price * i.qty)}</span>
                </div>
              ))
            )}
          </div>

          <div className="payment">
            <div className="total-row">
              <span className="label">Total</span>
              <span className="total-amount">{money(total)}</span>
            </div>

            <div className="change-indicator" style={{
              color: paidCents >= total ? "#4caf50" : paidCents > 0 ? "#ff9800" : "#888"
            }}>
              {paidCents >= total
                ? `Change: ${money(paidCents - total)}`
                : paidCents > 0
                ? `Need: ${money(total - paidCents)}`
                : ""}
            </div>

            <input
              type="number"
              className="paid-input"
              placeholder="Cash received"
              value={paid}
              onChange={(e) => setPaid(e.target.value)}
              step="0.25"
            />

            {/* Quick pay buttons */}
            <div className="quick-pay">
              {quickPays.slice(-4).map((amount) => (
                <button
                  key={amount}
                  className="quick-pay-btn"
                  onClick={() => setPaid((amount / 100).toFixed(2))}
                >
                  {money(amount)}
                </button>
              ))}
            </div>

            <button
              className="pay-btn"
              onClick={checkout}
              disabled={cart.length === 0 || paidCents < total}
            >
              Pay &amp; Finish Order
            </button>
          </div>
        </section>
      </div>

      {/* Order History Panel */}
      {showHistory && (
        <div className="history-panel">
          <div className="history-header">
            <h2>Order History</h2>
            <button className="close-btn" onClick={() => setShowHistory(false)}>✕</button>
          </div>
          {orders.length === 0 ? (
            <div className="cart-empty">No orders yet</div>
          ) : (
            <div className="history-list">
              {[...orders].reverse().map((o) => (
                <div key={o.id} className="history-item">
                  <div className="history-meta">
                    <span className="history-id">Order #{o.id}</span>
                    <span className="history-time">{o.time}</span>
                  </div>
                  <div className="history-details">
                    {o.items.map((i) => (
                      <span key={i.id} className="history-item-chip">
                        {i.qty}× {i.name}
                      </span>
                    ))}
                  </div>
                  <div className="history-totals">
                    <span>{money(o.total)}</span>
                    <span>Paid {money(o.paid)}</span>
                    <span className="change">{money(o.change)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
