// PressureVisibilityCard.jsx — Atmospheric pressure and visibility
import React from "react";
// import "./PressureVisibilityCard.css";

export default function PressureVisibilityCard({ data }) {
  const pressureLevel = data.pressure > 1013 ? "High" : "Low";
  const visLevel =
    data.visibility >= 10 ? "Excellent" : data.visibility >= 7 ? "Good" : "Moderate";

  return (
    <div className="card pv-card">
      <p className="section-label">Pressure & Visibility</p>
      <div className="pv-content">
        <div className="pv-block">
          <div className="pv-header">
            <i className="ti ti-gauge" aria-hidden="true" style={{ color: "#534AB7" }} />
            <span>Pressure</span>
          </div>
          <p className="pv-value">{data.pressure}</p>
          <p className="pv-sub">hPa · {pressureLevel}</p>
        </div>
        <div className="divider" />
        <div className="pv-block">
          <div className="pv-header">
            <i className="ti ti-eye" aria-hidden="true" style={{ color: "#1D9E75" }} />
            <span>Visibility</span>
          </div>
          <p className="pv-value">{data.visibility} km</p>
          <p className="pv-sub">{visLevel}</p>
        </div>
      </div>
    </div>
  );
}