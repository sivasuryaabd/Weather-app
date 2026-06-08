// HumidityCard.jsx — Circular SVG gauge for humidity percentage
import React from "react";
// import "./HumidityCard.css";

export default function HumidityCard({ data }) {
  const pct = data.humidity;
  const r = 36, cx = 50, cy = 50;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  const level =
    pct < 50 ? "Comfortable" : pct < 70 ? "Moderate" : "High humidity";

  return (
    <div className="card humidity-card">
      <p className="section-label">Humidity</p>
      <div className="humidity-content">
        <svg width={100} height={100} viewBox="0 0 100 100" aria-label={`Humidity: ${pct}%`}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="orange" strokeWidth={8} />
          <circle
            cx={cx} cy={cy} r={r} fill="none"
            stroke="#378ADD" strokeWidth={8}
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={16} fontWeight={500} fill="var(--color-text-primary)">{pct}%</text>
        </svg>
        <div className="humidity-info">
          <p className="level">{level}</p>
          <p className="rain-info">
            <i className="ti ti-droplet" aria-hidden="true" /> Rainfall: {data.rain} mm
          </p>
        </div>
      </div>
    </div>
  );
}