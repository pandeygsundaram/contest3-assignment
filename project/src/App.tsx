import React, { useState } from "react";

export function App() {
  const [sixes, setSixes] = useState(7); // MS Dhoni's legendary Jersey #7
  const [isFlying, setIsFlying] = useState(false);
  const [distance, setDistance] = useState<number | null>(null);

  const hitHelicopterShot = () => {
    if (isFlying) return;
    setIsFlying(true);
    // Generate a random high distance for Dhoni's lofted shot (e.g., between 95m and 125m)
    const randomDistance = Math.floor(Math.random() * (125 - 95 + 1)) + 95;
    setDistance(randomDistance);
    
    setTimeout(() => {
      setIsFlying(false);
      setSixes((prev) => prev + 1);
    }, 2000);
  };

  return (
    <main className="project-page" style={{ position: "relative", overflow: "hidden" }}>
      <section className="hero" style={{ textAlign: "center", position: "relative" }}>
        <p className="kicker">🏆 Cricket Legend Tribute</p>
        <h1 style={{ fontSize: "clamp(32px, 6vw, 64px)", color: "#111", margin: "10px 0" }}>
          Dhoni Ki Shot Unchi! 🏏
        </h1>
        <p className="lede" style={{ fontSize: "16px", color: "#555", margin: "10px auto 20px", maxWidth: "500px" }}>
          Experience the power of Thala's iconic helicopter shot. Watch the ball fly high into the stands!
        </p>

        {/* Cricket Pitch / Animation Box */}
        <div style={{
          height: "240px",
          background: "linear-gradient(to top, #137547, #054a29)",
          borderRadius: "12px",
          position: "relative",
          overflow: "hidden",
          border: "4px solid #f39c12",
          boxShadow: "inset 0 0 20px rgba(0,0,0,0.4)",
          margin: "20px 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px"
        }}>
          {/* Sky / Stands indicator */}
          <div style={{ color: "#fff", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", opacity: 0.8 }}>
            {isFlying ? "🚀 BALL FLYING HIGH IN THE STANDS! 🚀" : "🏏 STANDS ARE WAITING..."}
          </div>

          {/* Flying Ball */}
          <div style={{
            position: "absolute",
            bottom: isFlying ? "220px" : "30px",
            transform: isFlying ? "scale(2.5) rotate(360deg)" : "scale(1) rotate(0deg)",
            opacity: isFlying ? 0.9 : 0.4,
            transition: isFlying ? "bottom 2s cubic-bezier(0.1, 0.8, 0.3, 1), transform 2s ease-in-out" : "none",
            fontSize: "36px",
            userSelect: "none",
            zIndex: 10
          }}>
            🔴
          </div>

          {/* Dhoni Batting silhouette or emoji */}
          <div style={{
            fontSize: "48px",
            position: "absolute",
            bottom: "10px",
            transform: isFlying ? "scale(1.1) rotate(-30deg)" : "scale(1)",
            transition: "transform 0.2s"
          }}>
            🏌️‍♂️
          </div>

          {/* Distance overlay */}
          {distance && !isFlying && (
            <div style={{
              background: "#f39c12",
              color: "#000",
              fontWeight: "bold",
              padding: "5px 15px",
              borderRadius: "20px",
              fontSize: "14px",
              animation: "bounce 0.5s infinite alternate",
              boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
              zIndex: 5
            }}>
              Last Shot: {distance} Meters! 🔥
            </div>
          )}
        </div>

        {/* Action Buttons & Counter */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" }}>
          <button
            onClick={hitHelicopterShot}
            disabled={isFlying}
            style={{
              background: isFlying ? "#7f8c8d" : "#f1c40f",
              color: "#000",
              border: "2px solid #000",
              borderRadius: "30px",
              padding: "12px 30px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: isFlying ? "not-allowed" : "pointer",
              boxShadow: isFlying ? "none" : "4px 4px 0px #000",
              transform: isFlying ? "translate(4px, 4px)" : "none",
              transition: "all 0.1s ease"
            }}
          >
            {isFlying ? "Helicopter Spinning... 🚁" : "🚀 HIT HELICOPTER SHOT!"}
          </button>

          <div style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
            <div style={{ background: "#eee", padding: "10px 20px", border: "2px solid #000", borderRadius: "8px" }}>
              <div style={{ fontSize: "11px", fontWeight: "bold", color: "#666" }}>TOTAL SIXES</div>
              <div style={{ fontSize: "24px", fontWeight: "900", color: "#2c3e50" }}>{sixes}</div>
            </div>
            <div style={{ background: "#eee", padding: "10px 20px", border: "2px solid #000", borderRadius: "8px" }}>
              <div style={{ fontSize: "11px", fontWeight: "bold", color: "#666" }}>JERSEY NO.</div>
              <div style={{ fontSize: "24px", fontWeight: "900", color: "#d35400" }}>#7</div>
            </div>
          </div>
        </div>

        {/* Famous Quote */}
        <p style={{ fontStyle: "italic", fontSize: "14px", color: "#777", marginTop: "25px" }}>
          "Dhoni finishes off in style. A magnificent strike into the crowd! India lift the World Cup after 28 years!" 🎙️
        </p>
      </section>
    </main>
  );
}
