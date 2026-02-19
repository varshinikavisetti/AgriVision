import { useState } from "react";
import { useTranslation } from "react-i18next";

const RULES = {
  Kharif: {
    Black: { crops: "Cotton, Soybean", reason: "Black soil retains moisture during monsoon." },
    Red: { crops: "Groundnut, Millets", reason: "Red soil drains well for rainfed crops." },
    Alluvial: { crops: "Rice, Sugarcane", reason: "Alluvial soil is fertile and suits water-loving crops." },
    Sandy: { crops: "Bajra (Pearl Millet), Watermelon", reason: "Sandy soil drains quickly; hardy crops work best." },
    Loamy: { crops: "Maize, Pulses", reason: "Loamy soil balances nutrients and drainage." },
    Clayey: { crops: "Rice, Jute", reason: "Clayey soil holds water well for paddy-like crops." },
  },
  Rabi: {
    Black: { crops: "Wheat, Chickpea", reason: "Black soil supports winter cereals and legumes." },
    Red: { crops: "Safflower, Lentil", reason: "Red soil with winter irrigation suits oilseeds and pulses." },
    Alluvial: { crops: "Wheat, Mustard", reason: "Alluvial soil is ideal for winter crops." },
    Sandy: { crops: "Barley, Cumin", reason: "Sandy soil suits low-water winter crops." },
    Loamy: { crops: "Peas, Vegetables", reason: "Loamy soil is great for winter vegetables." },
    Clayey: { crops: "Linseed, Wheat", reason: "Clayey soil retains winter moisture." },
  },
  Zaid: {
    Black: { crops: "Sunflower, Fodder crops", reason: "Heat-tolerant crops suit short summer season." },
    Red: { crops: "Vegetables (Okra, Tomato)", reason: "Red soil with irrigation supports vegetables." },
    Alluvial: { crops: "Watermelon, Cucumber", reason: "Alluvial soil suits short-duration fruits." },
    Sandy: { crops: "Melon, Cucumber", reason: "Sandy soil suits quick-growing summer fruits." },
    Loamy: { crops: "Vegetables (Bottle gourd, Okra)", reason: "Loamy soil supports summer vegetables." },
    Clayey: { crops: "Fodder crops", reason: "Clayey soil retains moisture for fodder." },
  },
  Summer: {
    Black: { crops: "Sesame, Groundnut", reason: "Oilseeds tolerate summer heat in black soil." },
    Red: { crops: "Chillies, Vegetables", reason: "Red soil with irrigation suits summer vegetables." },
    Alluvial: { crops: "Vegetables, Fodder", reason: "Alluvial soil supports intensive summer farming." },
    Sandy: { crops: "Groundnut, Sesame", reason: "Sandy soil suits drought-tolerant summer crops." },
    Loamy: { crops: "Maize (fodder), Vegetables", reason: "Loamy soil supports mixed summer cropping." },
    Clayey: { crops: "Rice (with irrigation)", reason: "Clayey soil holds water for irrigated paddy." },
  },
  Winter: {
    Black: { crops: "Wheat, Gram", reason: "Black soil retains winter moisture for cereals." },
    Red: { crops: "Mustard, Lentil", reason: "Red soil suits oilseeds and pulses in winter." },
    Alluvial: { crops: "Wheat, Potato", reason: "Alluvial soil is fertile for winter crops." },
    Sandy: { crops: "Barley, Cumin", reason: "Sandy soil suits low-water winter crops." },
    Loamy: { crops: "Peas, Carrot", reason: "Loamy soil suits root crops and legumes." },
    Clayey: { crops: "Wheat, Linseed", reason: "Clayey soil retains winter moisture." },
  },
};

export default function CropRecommend() {
  const { t } = useTranslation();

  const [soil, setSoil] = useState("");
  const [season, setSeason] = useState("");
  const [result, setResult] = useState(null);

  const recommend = () => {
    if (!soil || !season) {
      setResult({ crops: t("selectAll") || "Please select both soil and season.", reason: "" });
      return;
    }

    const data = RULES[season]?.[soil];
    if (data) {
      setResult(data);
    } else {
      setResult({ crops: "Maize", reason: "General-purpose fallback crop." });
    }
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
      <h2 style={{ margin: "0 0 12px" }}>🌱 {t("recommend") || "Crop Recommendation"}</h2>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
        <div>
          <label>Soil Type</label>
          <br />
          <select
            value={soil}
            onChange={(e) => setSoil(e.target.value)}
            style={selectStyle}
          >
            <option value="">Select Soil</option>
            <option>Black</option>
            <option>Red</option>
            <option>Alluvial</option>
            <option>Sandy</option>
            <option>Loamy</option>
            <option>Clayey</option>
          </select>
        </div>

        <div>
          <label>Season</label>
          <br />
          <select
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            style={selectStyle}
          >
            <option value="">Select Season</option>
            <option>Kharif</option>
            <option>Rabi</option>
            <option>Zaid</option>
            <option>Summer</option>
            <option>Winter</option>
          </select>
        </div>
      </div>

      <button
        onClick={recommend}
        style={{
          borderRadius: 999,
          padding: "10px 18px",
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
        {t("btnRecommend") || "Recommend Crop"}
      </button>

      {result && (
        <div style={{ marginTop: 14 }}>
          <p><b>Recommended Crops:</b> {result.crops}</p>
          {result.reason && (
            <p style={{ color: "#4b5563" }}>
              <b>Why:</b> {result.reason}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

const selectStyle = {
  borderRadius: 999,
  border: "1px solid #c8e6c9",
  padding: "6px 10px",
};
