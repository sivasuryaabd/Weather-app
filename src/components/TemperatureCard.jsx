// TemperatureCard.jsx — Displays current temp, feels-like, dew point, and range bar
import React from "react";
// import "./TemperatureCard.css";

export default function TemperatureCard({ data }) {
  const pct = ((data.temp - 20) / 25) * 100;
  return (
    <div className="card temperature-card">
      <p className="section-label">Temperature</p>
      <div className="temp-display">
        <span className="temp-value">{data.temp}°</span>
        <span className="temp-unit">C</span>
      </div>
      <div className="temp-meta">
        <div>
          <p className="meta-label">Feels like</p>
          <p className="meta-value">{data.feels}°C</p>
        </div>
        <div>
          <p className="meta-label">Dew point</p>
          <p className="meta-value">{data.dewpoint}°C</p>
        </div>
      </div>
      <div className="temp-range">
        <div className="range-labels">
          <span>20°C</span><span>45°C</span>
        </div>
        <div className="range-bar">
          <div className="range-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}