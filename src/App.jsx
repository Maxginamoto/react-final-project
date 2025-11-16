import React, { useState, useEffect } from "react";
import "./App.css";

const SAMPLE_PRODUCTS = [
  {
    id: "p1",
    name: "Fiddle Leaf Fig",
    price: 34.99,
    category: "Foliage",
    img: "https://cdn.shopify.com/s/files/1/0062/8532/8445/products/Bambino_FIddleLeafFIg_3_BB.jpg?v=1641843293",
  },
  {
    id: "p2",
    name: "Snake Plant",
    price: 19.99,
    category: "Foliage",
    img: "https://cdn.shopify.com/s/files/1/0062/8532/8445/products/Snake_Plant_BB_3.jpg?v=1610741570",
  },
  {
    id: "p3",
    name: "Monstera Deliciosa",
    price: 29.5,
    category: "Statement",
    img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p4",
    name: "Pothos",
    price: 12.0,
    category: "Trailing",
    img: "https://images.unsplash.com/photo-1535930749574-1399327ce78f?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p5",
    name: "Peace Lily",
    price: 22.0,
    category: "Flowering",
    img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p6",
    name: "ZZ Plant",
    price: 24.5,
    category: "Low-light",
    img: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=60",
  },
];

function currency(v) {
  return v.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

function CartIcon({ count }) {
  return (
    <div className="cartIcon" aria-hidden>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 4h-2l-1 2v2h2l3.6 7.59-1.35 2.44C8.89 18.37 9.48 19 10.22 19h8.56v-2H10.22l1.1-2h6.14c.58 0 1.06-.36 1.25-.9l1.9-5.6H6.21" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="cartBadge">{count}</span>
    </div>
  );
}

function Header({ page, goTo, cartCount }) {
  return (
    <header className="header">
      <div className="brand" onClick={() => goTo("landing")}>
        <h1 style={{ margin: 0 }}>Paradise Nursery</h1>
        <small style={{ opacity: 0.8 }}>Houseplants & Joy</small>
      </div>

      <nav className="nav">
        {page !== "products" && (
          <button className="linkBtn" onClick={() => goTo("products")}>
            Products
          </button>
        )}
        {page !== "cart" && (
          <button className="linkBtn" onClick={() => goTo("cart")}>
            Cart
          </button>
        )}

        <button className="cartBtn" onClick={() => goTo("cart")} aria-label="Open cart">
          <CartIcon count={cartCount} />
        </button>
      </nav>
    </header>
  );
}

function Landing({ goTo }) {
  return (
    <div className="landing">
      <div className="landingOverlay" />
      <div className="landingContent">
        <h2 style={{ fontSize: 48 }}>Welcome to Paradise Nursery</h2>
        <p style={{ maxWidth: 680, lineHeight: 1.6 }}>
          Paradise Nursery brings the outdoors into your home. We curate healthy, beautiful
          houseplants for every space and experience level — from low-light champions to
          dramatic statement plants. Start your plant collection with us.
        </p>
        <div style={{ marginTop: 24 }}>
          <button className="primary" onClick={() => goTo("products")}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  function handleError(e) {
    e.currentTarget.src = "https://via.placeholder.com/800x600?text=Plant+image";
  }

  return (
    <div className="card">
      <div className="thumbWrap">
        <img
          src={product.img}
          alt={product.name}
          className="thumb"
          onError={handleError}
          loading="lazy"
        />
      </div>

      <div style={{ padding: 12 }}>
        <h3 style={{ margin: "6px 0" }}>{product.name}</h3>
        <div style={{ color: "#333", fontWeight: 600 }}>{currency(product.price)}</div>
        <div style={{ marginTop: 8 }}>
          <button className="secondary" onClick={() => onAdd(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

function Products({ products, onAdd }) {
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <div className="productsPage">
      <h2>Shop Houseplants</h2>
      {categories.map((cat) => (
        <section key={cat} style={{ marginBottom: 28 }}>
          <h3 style={{ marginBottom: 12 }}>{cat}</h3>
          <div className="grid">
            {products
              .filter((p) => p.category === cat)
              .map((p) => (
                <ProductCard key={p.id} product={p} onAdd={onAdd} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function CartPage({ cart, products, onInc, onDec, onRemove, goTo }) {
  const items = Object.keys(cart).map((id) => {
    const product = products.find((p) => p.id === id);
    return { ...product, qty: cart[id] };
  });

  const totalItems = items.reduce((s, it) => s + it.qty, 0);
  const totalCost = items.reduce((s, it) => s + it.qty * it.price, 0);

  function handleImgError(e) {
    e.currentTarget.src = "https://via.placeholder.com/400x260?text=Plant+image";
  }

  return (
    <div className="cartPage">
      <h2>Shopping Cart</h2>
      <div className="cartSummary">
        <div>Total plants: <strong>{totalItems}</strong></div>
        <div>Total cost: <strong>{currency(totalCost)}</strong></div>
      </div>

      <div>
        {items.length === 0 ? (
          <div style={{ padding: 24 }}>
            Your cart is empty. <button className="linkBtn" onClick={() => goTo("products")}>Continue shopping</button>
          </div>
        ) : (
          <div>
            {items.map((it) => (
              <div key={it.id} className="cartItem">
                <img src={it.img} alt={it.name} className="cartThumb" onError={handleImgError} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginTop: 0 }}>{it.name}</h4>
                  <div>Unit price: {currency(it.price)}</div>
                  <div style={{ marginTop: 8 }}>
                    <button className="smallBtn" onClick={() => onDec(it.id)}>-</button>
                    <span style={{ margin: "0 10px" }}>{it.qty}</span>
                    <button className="smallBtn" onClick={() => onInc(it.id)}>+</button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700 }}>{currency(it.price * it.qty)}</div>
                  <div style={{ marginTop: 8 }}>
                    <button className="dangerBtn" onClick={() => onRemove(it.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
              <button className="linkBtn" onClick={() => goTo("products")}>
                Continue shopping
              </button>
              <button
                className="primary"
                onClick={() => alert("Checkout - total: " + currency(totalCost) + " (demo)")}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("landing");
  const [products] = useState(SAMPLE_PRODUCTS);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("pn_cart");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("pn_cart", JSON.stringify(cart));
  }, [cart]);

  const cartCount = Object.values(cart).reduce((s, n) => s + n, 0);

  function goTo(p) {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(product) {
    setCart((c) => ({ ...c, [product.id]: (c[product.id] || 0) + 1 }));
  }

  function inc(id) {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  }
  function dec(id) {
    setCart((c) => {
      const current = c[id] || 0;
      if (current <= 1) {
        const next = { ...c };
        delete next[id];
        return next;
      }
      return { ...c, [id]: current - 1 };
    });
  }
  function removeItem(id) {
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
  }

  return (
    <div className="app">
      <Header page={page} goTo={goTo} cartCount={cartCount} />

      <main className="main">
        {page === "landing" && <Landing goTo={goTo} />}
        {page === "products" && <Products products={products} onAdd={addToCart} />}
        {page === "cart" && (
          <CartPage
            cart={cart}
            products={products}
            onInc={inc}
            onDec={dec}
            onRemove={removeItem}
            goTo={goTo}
          />
        )}
      </main>

      <footer className="footer">
        <div>© {new Date().getFullYear()} Paradise Nursery</div>
        <div style={{ opacity: 0.8 }}>Made with care — demo shop</div>
      </footer>
    </div>
  );
}
