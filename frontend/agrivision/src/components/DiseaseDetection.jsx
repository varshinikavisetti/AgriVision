import { useRef, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

const TREATMENTS = {
  Tomato_Late_blight: "Remove infected leaves, apply fungicide containing chlorothalonil or mancozeb.",
  Tomato_Early_blight: "Use crop rotation, remove infected debris, apply fungicide.",
  Tomato_Septoria_leaf_spot: "Remove infected leaves, improve air circulation, use copper fungicide.",
  Tomato_Bacterial_spot: "Use disease-free seeds, avoid overhead irrigation, apply copper sprays.",
  Tomato_healthy: "No disease detected. Maintain good irrigation and nutrition.",
  Potato_Late_blight: "Remove infected plants, apply protective fungicide, avoid wet foliage.",
  Potato_Early_blight: "Rotate crops, use certified seeds, apply fungicide if needed.",
  Pepper_bell_Bacterial_spot: "Use resistant varieties, avoid leaf wetness, apply copper sprays.",
};

export default function DiseaseDetection() {
  const { t } = useTranslation();

  const imgRef = useRef(null);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(
    t("uploadHint") || "Upload a leaf image to detect disease."
  );
  const [loading, setLoading] = useState(false);

  const onFileChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    imgRef.current.src = URL.createObjectURL(f);
    setResult(t("imageLoaded") || "Image loaded. Click Detect.");
  };

  const detect = async () => {
    if (!file) {
      setResult(t("noImage") || "Please upload an image first.");
      return;
    }

    setLoading(true);
    setResult(t("analyzing") || "Analyzing image with real ML model...");

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 60000,
      });

      const { disease, confidence, tips } = res.data;

      localStorage.setItem("lastDisease", disease);
      const history = JSON.parse(localStorage.getItem("scanHistory") || "[]");
      history.push({ disease, time: new Date().toLocaleString() });
      localStorage.setItem("scanHistory", JSON.stringify(history));

      const treatment =
        TREATMENTS[disease] || tips || "Consult local agriculture officer for treatment.";

      setResult(`Disease: ${disease} (${confidence}%). Treatment: ${treatment}`);
    } catch (err) {
      console.error(err);
      setResult(
        t("backendError") ||
          "Error connecting to ML server. Make sure backend is running on http://127.0.0.1:5000"
      );
    } finally {
      setLoading(false);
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
      <h2 style={{ margin: "0 0 12px" }}>🌿 {t("detect")}</h2>

      <input
        type="file"
        accept="image/*"
        onChange={onFileChange}
        style={{
          borderRadius: 999,
          border: "1px solid #c8e6c9",
          padding: "6px 10px",
        }}
      />

      <div style={{ marginTop: 12 }}>
        <img
          ref={imgRef}
          width="200"
          alt="preview"
          style={{
            borderRadius: 16,
            border: "1px dashed #a5d6a7",
            padding: 8,
            background: "#f3fbf6",
            transition: "transform .2s ease",
          }}
        />
      </div>

      <button
        onClick={detect}
        disabled={loading}
        style={{
          marginTop: 14,
          borderRadius: 999,
          padding: "10px 18px",
          border: "none",
          cursor: "pointer",
          color: "#fff",
          fontWeight: 600,
          background: loading
            ? "#9ca3af"
            : "linear-gradient(135deg, #2e7d32, #66bb6a)",
          transition: "transform .15s ease, box-shadow .15s ease",
        }}
        onMouseOver={(e) =>
          !loading &&
          (e.currentTarget.style.boxShadow = "0 12px 28px rgba(46,125,50,0.45)")
        }
        onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
      >
        {loading ? t("detecting") || "Detecting..." : t("btnDetect")}
      </button>

      <p style={{ marginTop: 12, color: "#1f2937", lineHeight: 1.5 }}>
        {result}
      </p>
    </div>
  );
}
