import { useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";

export default function SymptomChecker() {
  const { t, i18n } = useTranslation();
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const checkSymptoms = async () => {
    setLoading(true);
    try {
      const res = await axios.post("https://rural-healthcare.onrender.com/api/symptoms/check", {
        symptoms,
        language: i18n.language,
      });
      setResult(res.data.diagnosis);
    } catch (err) {
      setResult("Error getting diagnosis. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 24 }}>
      <div style={{ marginBottom: 16 }}>
        <button onClick={() => i18n.changeLanguage("en")}>English</button>
        <button onClick={() => i18n.changeLanguage("te")} style={{ margin: "0 8px" }}>తెలుగు</button>
        <button onClick={() => i18n.changeLanguage("hi")}>हिंदी</button>
      </div>
      <h2>{t("checkSymptoms")}</h2>
      <textarea
        rows={5}
        style={{ width: "100%", padding: 12, borderRadius: 8 }}
        placeholder={t("symptoms")}
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
      />
      <button
        onClick={checkSymptoms}
        disabled={loading}
        style={{ marginTop: 12, padding: "10px 24px", borderRadius: 8, background: "#4f46e5", color: "#fff", border: "none", cursor: "pointer" }}
      >
        {loading ? "Checking..." : t("checkSymptoms")}
      </button>
      {result && (
        <div style={{ marginTop: 24, background: "#f0fdf4", padding: 16, borderRadius: 8, whiteSpace: "pre-wrap" }}>
          {result}
        </div>
      )}
    </div>
  );
}