import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export default function Dashboard() {
  const { t } = useTranslation();

  const [scanCount, setScanCount] = useState(0);
  const [lastDisease, setLastDisease] = useState("None");
  const [healthStatus, setHealthStatus] = useState("Healthy");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const storedCount = parseInt(localStorage.getItem("scanCount") || "0", 10);
    const storedLast = localStorage.getItem("lastDisease") || "None";
    const storedHistory = JSON.parse(localStorage.getItem("scanHistory") || "[]");

    setScanCount(storedCount);
    setLastDisease(storedLast);
    setHistory(storedHistory);

    setHealthStatus(
      storedLast && storedLast !== "None" && !storedLast.includes("healthy")
        ? "Attention Needed"
        : "Healthy"
    );
  }, []);

  const resetAll = () => {
    localStorage.setItem("scanCount", "0");
    localStorage.setItem("lastDisease", "None");
    localStorage.setItem("scanHistory", JSON.stringify([]));

    setScanCount(0);
    setLastDisease("None");
    setHistory([]);
    setHealthStatus("Healthy");
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16,
        marginBottom: 20,
      }}
    >
      <div style={cardStyle}>
        <h3 style={cardTitle}>📊 Total Scans</h3>
        <p style={big}>{scanCount}</p>
      </div>

      <div style={cardStyle}>
        <h3 style={cardTitle}>🦠 Last Detected</h3>
        <p style={{ fontWeight: 600 }}>{lastDisease}</p>
      </div>

      <div style={cardStyle}>
        <h3 style={cardTitle}>🌿 Crop Health</h3>
        <p
          style={{
            color: healthStatus === "Healthy" ? "#2e7d32" : "#f59e0b",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          {healthStatus}
        </p>
      </div>

      <div style={cardStyle}>
        <h3 style={cardTitle}>🕒 Recent Scans</h3>
        {history.length === 0 ? (
          <p style={{ color: "#6b7280" }}>No scans yet</p>
        ) : (
          <ul style={{ paddingLeft: 18, margin: 0 }}>
            {history.slice(-3).reverse().map((item, idx) => (
              <li key={idx} style={{ marginBottom: 4 }}>
                {item.disease} –{" "}
                <span style={{ color: "#6b7280", fontSize: 12 }}>
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ gridColumn: "1 / -1", textAlign: "right" }}>
        <button
          onClick={resetAll}
          style={{
            borderRadius: 999,
            padding: "6px 12px",
            border: "1px solid #e5e7eb",
            background: "#fff",
            cursor: "pointer",
            transition: "all .2s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)")}
          onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          Reset Dashboard
        </button>
      </div>
    </div>
  );
}

const cardStyle = {
  borderRadius: 14,
  padding: 16,
  background: "#ffffff",
  boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
  transition: "transform .2s ease, box-shadow .2s ease",
};

const cardTitle = {
  margin: "0 0 6px",
  fontSize: 13,
  color: "#6b7280",
  letterSpacing: ".02em",
};

const big = {
  fontSize: 28,
  fontWeight: "bold",
};
