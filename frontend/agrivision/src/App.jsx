import { useTranslation } from "react-i18next";
import "./i18n";
import "./App.css";

import Dashboard from "./components/Dashboard";
import DiseaseDetection from "./components/DiseaseDetection";
import CropRecommend from "./components/CropRecommend";
import MarketPrices from "./components/MarketPrices";

export default function App() {
  const { t, i18n } = useTranslation();

  return (
    <div className="app">
      <div className="header">
        <h1>🌾 {t("title")}</h1>
        <div className="lang-switch">
          <button onClick={() => i18n.changeLanguage("en")}>English</button>
          <button onClick={() => i18n.changeLanguage("te")}>తెలుగు</button>
        </div>
      </div>

      <div className="section">
        <Dashboard />
      </div>

      <div className="section">
        <DiseaseDetection />
      </div>

      <div className="section">
        <CropRecommend />
      </div>

      <div className="section">
        <MarketPrices />
      </div>
    </div>
  );
}
