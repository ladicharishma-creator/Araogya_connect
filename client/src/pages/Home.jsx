export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1 style={{ color: "green", fontSize: "32px" }}>
        Rural Healthcare Platform
      </h1>
      <p style={{ fontSize: "18px", marginTop: "20px" }}>
        Welcome! Your app is working correctly.
      </p>
      <a href="/symptoms" style={{ 
        display: "inline-block",
        marginTop: "20px",
        padding: "12px 24px",
        background: "#4f46e5",
        color: "white",
        borderRadius: "8px",
        textDecoration: "none"
      }}>
        Try Symptom Checker
      </a>
    </div>
  );
}