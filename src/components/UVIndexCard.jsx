// UVIndexCard.jsx — UV index with color-coded gradient slider
import React from "react";
import { uvLabel } from "./cities";
// import "./UVIndexCard.css";

export default function UVIndexCard({ data }) {
  const uv = uvLabel(data.uv);
  const advice =
    data.uv >= 8
      ? "Use SPF 50+ sunscreen"
      : data.uv >= 5
      ? "Sunscreen recommended"
      : "Minimal protection needed";

  return (
    <div className="card uv-card">
      <p className="section-label">UV Index</p>
      <div className="uv-content">
        <div className="uv-circle" style={{ background: uv.color + "22" }}>
          <span className="uv-value" style={{ color: uv.color }}>{data.uv}</span>
        </div>
        <div className="uv-info">
          <p className="uv-level" style={{ color: uv.color }}>{uv.label}</p>
          <p className="uv-advice">{advice}</p>
        </div>
      </div>
      <div className="uv-bar-wrap">
        <div className="uv-bar" />
        <div
          className="uv-dot"
          style={{ left: `calc(${(data.uv / 11) * 100}% - 6px)`, background: uv.color }}
        />
      </div>
      <div className="uv-range-labels">
        <span>0</span><span>11+</span>
      </div>
    </div>
  );
}