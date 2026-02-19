import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        title: "Welcome Farmer",
        dashboard: "Farmer Dashboard",
        detect: "Real Crop Disease Detection",
        weather: "Weather Advisory",
        recommend: "Crop Recommendation",
        btnDetect: "Detect Disease",
        btnWeather: "Get Weather",
        btnRecommend: "Recommend Crop"
      },
    },
    te: {
      translation: {
        title: "రైతుకు స్వాగతం",
        dashboard: "రైతు డాష్‌బోర్డ్",
        detect: "పంట వ్యాధి గుర్తింపు",
        weather: "వాతావరణ సూచనలు",
        recommend: "పంట సిఫార్సు",
        btnDetect: "వ్యాధి గుర్తించు",
        btnWeather: "వాతావరణం చూడండి",
        btnRecommend: "పంట సిఫార్సు"
      },
    },
  },
  lng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
