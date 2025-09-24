export default function HomePage() {
  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1 style={{ fontSize: "40px", color: "#1E90FF" }}>🌪️ Hurricane Katrina</h1>
      <p style={{ fontSize: "18px", marginTop: "15px" }}>
        Hurricane Katrina was one of the most devastating natural disasters in US history. Learn about its causes, effects, and lessons.
      </p>

      {/* Gallery */}
      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "25px", flexWrap: "wrap" }}>
        <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d" alt="Katrina 1" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d" alt="Katrina 2" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d" alt="Katrina 3" style={{ width: "250px", borderRadius: "8px" }} />
      </div>
    </div>
  );
}
