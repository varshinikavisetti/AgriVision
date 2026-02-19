import { useState } from "react";

const MOCK_PRICES = {
  Rice: "₹2,200 / quintal",
  Wheat: "₹2,100 / quintal",
  Cotton: "₹6,500 / quintal",
  Maize: "₹1,900 / quintal",
  Tomato: "₹1,200 / quintal",
  Potato: "₹1,500 / quintal",
  Onion: "₹1,300 / quintal",
  Groundnut: "₹5,500 / quintal",
};

export default function MarketPrices() {
  const [crop, setCrop] = useState("");
  const [price, setPrice] = useState("");

  const fetchPrice = () => {
    if (!crop) {
      setPrice("Please select a crop.");
      return;
    }

    const p = MOCK_PRICES[crop] || "Price not available.";
    setPrice(p);
  };

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #ffffff, #f6fffa)",
        borderRadius: 18,
        boxShadow: "0 12px 34px rgba(0,0,0,0.08)",
        padding: 20,
        marginBottom: 24,
        animation: "slideUp .4s ease",
      }}
    >
      <h2 style={{ margin: "0 0 12px" }}>💰 Market Price Tracker</h2>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <select
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
          style={{
            borderRadius: 999,
            border: "1px solid #c8e6c9",
            padding: "6px 10px",
          }}
        >
          <option value="">Select Crop</option>
          <option>Rice</option>
          <option>Wheat</option>
          <option>Cotton</option>
          <option>Maize</option>
          <option>Tomato</option>
          <option>Potato</option>
          <option>Onion</option>
          <option>Groundnut</option>
        </select>

        <button
          onClick={fetchPrice}
          style={{
            borderRadius: 999,
            padding: "8px 16px",
            border: "none",
            cursor: "pointer",
            color: "#fff",
            fontWeight: 600,
            background: "linear-gradient(135deg, #2e7d32, #66bb6a)",
            transition: "transform .15s ease, box-shadow .15s ease",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.boxShadow = "0 12px 28px rgba(46,125,50,0.45)")
          }
          onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          Get Market Price
        </button>
      </div>

      {price && (
        <p style={{ marginTop: 12 }}>
          <b>Current Price:</b> {price}
        </p>
      )}

      <p style={{ color: "#6b7280", marginTop: 8 }}>
        Note: Prices are indicative. Live mandi API can be integrated later.
      </p>
    </div>
  );
}
