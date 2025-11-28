import React, { useState, useEffect } from "react";

export default function App() {
  const [cards, setCards] = useState([]);
  const [form, setForm] = useState({
    city: "",
    country: "",
    unit: "°C",
    temperature: "",
    feels: "",
    condition: "",
    humidity: "",
    wind: "",
  });
  const [error, setError] = useState("");

  // 🌐 Load + Save cards locally
  useEffect(() => {
    const saved = localStorage.getItem("weather_cards");
    if (saved) setCards(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("weather_cards", JSON.stringify(cards));
  }, [cards]);

  // ➕ Add card
  const handleAdd = () => {
    if (!form.city.trim()) return setError("⚠️ City name is required!");
    if (form.temperature && isNaN(form.temperature))
      return setError("🌡️ Temperature must be numeric!");
    if (form.humidity && isNaN(form.humidity))
      return setError("💧 Humidity must be numeric!");
    setError("");

    const newCard = {
      ...form,
      id: Date.now(),
      updated: new Date().toISOString(),
    };
    setCards([...cards, newCard]);
    setForm({
      city: "",
      country: "",
      unit: "°C",
      temperature: "",
      feels: "",
      condition: "",
      humidity: "",
      wind: "",
    });
  };

  const handleRemove = (id) => setCards(cards.filter((c) => c.id !== id));
  const handleClear = () => {
    if (window.confirm("🗑️ Are you sure you want to remove all cards?")) {
      setCards([]);
      localStorage.removeItem("weather_cards");
    }
  };

  const timeAgo = (date) => {
    const diff = Math.floor((Date.now() - new Date(date)) / 60000);
    if (diff < 1) return "just now";
    if (diff === 1) return "1 min ago";
    return `${diff} mins ago`;
  };

  // 🌦️ Professional emoji/icon mapping
  const getIcon = (condition) => {
    if (!condition) return "🌤️";
    const c = condition.toLowerCase();
    if (c.includes("storm")) return "⛈️";
    if (c.includes("rain")) return "🌧️";
    if (c.includes("snow")) return "❄️";
    if (c.includes("cloud")) return "☁️";
    if (c.includes("fog") || c.includes("haze")) return "🌫️";
    if (c.includes("wind")) return "💨";
    return "🌞";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(120deg, #1E3A8A 0%, #3B82F6 50%, #60A5FA 100%)",
        padding: "40px 20px",
        fontFamily: "'Inter', sans-serif",
        color: "#0f172a",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.5rem",
          fontWeight: 700,
          color: "#F8FAFC",
          textShadow: "0 2px 6px rgba(0,0,0,0.3)",
          marginBottom: "20px",
        }}
      >
        🌍 Weather Dashboard Pro
      </h1>

      {/* 🌈 Input Form */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "12px",
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >
        {Object.entries(form).map(([key, val]) => (
          <input
            key={key}
            placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
            value={val}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
              fontSize: "0.95rem",
              boxShadow: "inset 0 1px 3px rgba(0,0,0,0.1)",
              outline: "none",
              transition: "all 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.border = "1px solid #3B82F6")}
            onBlur={(e) => (e.target.style.border = "1px solid #CBD5E1")}
          />
        ))}
      </div>

      {error && (
        <p
          style={{
            textAlign: "center",
            marginTop: "10px",
            color: "#FCA5A5",
            fontWeight: "500",
          }}
        >
          {error}
        </p>
      )}

      {/* ⚙️ Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          marginTop: "25px",
        }}
      >
        <button
          onClick={handleAdd}
          style={{
            padding: "10px 22px",
            background: "#22C55E",
            color: "white",
            fontWeight: 600,
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#16A34A")}
          onMouseLeave={(e) => (e.target.style.background = "#22C55E")}
        >
          ➕ Add Card
        </button>
        <button
          onClick={handleClear}
          style={{
            padding: "10px 22px",
            background: "#EF4444",
            color: "white",
            fontWeight: 600,
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#DC2626")}
          onMouseLeave={(e) => (e.target.style.background = "#EF4444")}
        >
          🧹 Clear All
        </button>
      </div>

      {/* 🪶 Empty State */}
      {cards.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            color: "white",
            marginTop: "80px",
            animation: "fadeIn 1s ease-in-out",
          }}
        >
          <p style={{ fontSize: "1.4rem", fontWeight: 600 }}>No cities added 🌎</p>
          <p style={{ opacity: 0.9 }}>Start by adding your first weather card ☀️</p>
        </div>
      ) : (
        // 🌤️ Cards Grid
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "24px",
            marginTop: "40px",
            maxWidth: "1100px",
            marginInline: "auto",
          }}
        >
          {cards.map((card, index) => (
            <div
              key={card.id}
              style={{
                background:
                  "linear-gradient(160deg, #F8FAFC 0%, #E0F2FE 100%)",
                borderRadius: "20px",
                padding: "20px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                transform: "translateY(0)",
                opacity: 0,
                animation: `cardPop 0.5s ease forwards ${index * 0.1}s`,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 28px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0,0,0,0.15)";
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <h2
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    color: "#1E3A8A",
                  }}
                >
                  📍 {card.city}, {card.country}
                </h2>
                <button
                  onClick={() => handleRemove(card.id)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#EF4444",
                    fontSize: "1.3rem",
                    cursor: "pointer",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.transform = "scale(1.25)")}
                  onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                >
                  ❌
                </button>
              </div>

              <div
                style={{
                  fontSize: "2.2rem",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#0C4A6E",
                }}
              >
                {card.temperature ? Math.round(card.temperature) : "--"}
                {card.unit} {getIcon(card.condition)}
              </div>

              <p style={{ color: "#475569", fontSize: "0.95rem", marginTop: "6px" }}>
                👤 Feels like {card.feels || "--"}
                {card.unit}
              </p>

              <p style={{ fontSize: "0.95rem", color: "#334155", marginTop: "6px" }}>
                💧 {card.humidity || "--"}% | 💨{" "}
                {card.wind ? parseFloat(card.wind).toFixed(1) : "--"} km/h
              </p>

              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#64748B",
                  marginTop: "8px",
                  fontStyle: "italic",
                }}
              >
                ⏰ Updated {timeAgo(card.updated)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes cardPop {
            0% {
              opacity: 0;
              transform: translateY(25px) scale(0.98);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}
