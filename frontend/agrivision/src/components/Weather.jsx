import { useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function Weather() {
  const { t } = useTranslation();

  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY; // from .env

  const getWeather = async () => {
    if (!city) {
      setError(t("enterCity") || "Please enter a city name.");
      return;
    }

    if (!API_KEY) {
      setError("Missing API key. Set VITE_OPENWEATHER_API_KEY in .env file.");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        {
          params: {
            q: city,
            appid: API_KEY,
            units: "metric",
          },
          timeout: 15000,
        }
      );

      setData(res.data);
    } catch (err) {
      console.error(err);
      setError(
        t("weatherError") ||
          "Failed to fetch weather. Check city name or API key."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, marginBottom: 12 }}>
      <h2>🌦️ {t("weather") || "Weather Advisory"}</h2>

      <input
        placeholder={t("enterCity") || "Enter city (e.g., Vizag)"}
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather} style={{ marginLeft: 8 }}>
        {loading ? (t("loading") || "Loading...") : t("btnWeather") || "Get Weather"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div style={{ marginTop: 8 }}>
          <p>
            {t("temperature") || "Temperature"}: {data.main.temp} °C
          </p>
          <p>
            {t("humidity") || "Humidity"}: {data.main.humidity} %
          </p>
          <p>
            {t("advice") || "Advice"}:{" "}
            {data.main.temp > 25
              ? t("warmAdvice") ||
                "Warm climate: Rice/Sugarcane suitable. Irrigate more."
              : t("coolAdvice") ||
                "Cool climate: Wheat/Pulses suitable. Moderate irrigation."}
          </p>
        </div>
      )}
    </div>
  );
}
