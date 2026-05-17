import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        welcome: "Welcome to Rural Health",
        symptoms: "Describe your symptoms",
        book: "Book Appointment",
        checkSymptoms: "Check Symptoms with AI",
        medicines: "Medicine Tracker",
      }
    },
    te: {
      translation: {
        welcome: "గ్రామీణ ఆరోగ్యానికి స్వాగతం",
        symptoms: "మీ లక్షణాలు వివరించండి",
        book: "అపాయింట్‌మెంట్ బుక్ చేయండి",
        checkSymptoms: "AI తో లక్షణాలు తనిఖీ చేయండి",
        medicines: "మందుల ట్రాకర్",
      }
    },
    hi: {
      translation: {
        welcome: "ग्रामीण स्वास्थ्य में आपका स्वागत है",
        symptoms: "अपने लक्षण बताएं",
        book: "अपॉइंटमेंट बुक करें",
        checkSymptoms: "AI से लक्षण जांचें",
        medicines: "दवा ट्रैकर",
      }
    }
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;