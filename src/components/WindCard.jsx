// WindCard.jsx — Compass rose SVG + wind speed
import React from "react";
// import "./WindCard.css";

const DIRS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

export default function WindCard({ data }) {
  const deg = (data.wind * 17) % 360;
  const dirIdx = Math.round(deg / 45) % 8;
  const needleX = 40 + 24 * Math.sin((deg * Math.PI) / 180);
  const needleY = 40 - 24 * Math.cos((deg * Math.PI) / 180);

  const level =
    data.wind < 15 ? "Light breeze" : data.wind < 25 ? "Moderate" : "Strong wind";

  return (
    <div className="card wind-card">
      <p className="section-label">Wind</p>
      <div className="wind-content">
        <svg width={80} height={80} viewBox="0 0 80 80" aria-label={`Wind direction: ${DIRS[dirIdx]}`}>
          <circle cx={40} cy={40} r={36} fill="none" stroke="var(--border)" strokeWidth={1} />
          {["N", "E", "S", "W"].map((d, i) => (
            <text key={d}
              x={40 + [0, 30, 0, -30][i]}
              y={40 + [-30, 6, 36, 6][i]}
              textAnchor="middle" fontSize={9}
              fill="var(--color-text-secondary)">{d}</text>
          ))}
          <line x1={40} y1={40} x2={needleX} y2={needleY}
            stroke="#D85A30" strokeWidth={2.5} strokeLinecap="round" />
          <circle cx={40} cy={40} r={3} fill="#D85A30" />
        </svg>
        <div className="wind-info">
          <p className="wind-speed">{data.wind} <span className="unit">km/h</span></p>
          <p className="direction">Direction: {DIRS[dirIdx]}</p>
          <p className="level">{level}</p>
        </div>
      </div>
    </div>
  );
}