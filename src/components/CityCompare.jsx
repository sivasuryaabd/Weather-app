// CityCompare.jsx — Side-by-side bar comparison across all 5 cities
import React from "react";
import { CITIES, MOCK_DATA } from "./cities";
// import "./CityCompare.css";

const METRICS = [
  { key: "temp",     label: "Temp (°C)",    icon: "ti-thermometer", color: "#D85A30" },
  { key: "humidity", label: "Humidity (%)", icon: "ti-droplet",     color: "#378ADD" },
  { key: "wind",     label: "Wind (km/h)",  icon: "ti-wind",        color: "#1D9E75" },
];

export default function CityCompare() {
  return (
    <div className="card compare-card">
      <p className="section-label">City Comparison</p>
      {METRICS.map((m) => {
        const vals = Object.entries(MOCK_DATA).map(([k, v]) => ({
          key: k,
          name: CITIES[k].name,
          val: v[m.key],
        }));
        const max = Math.max(...vals.map((x) => x.val));
        return (
          <div key={m.key} className="metric-block">
            <div className="metric-header">
              <i className={`ti ${m.icon}`} aria-hidden="true" />
              <span>{m.label}</span>
            </div>
            {vals.map((v) => (
              <div key={v.key} className="compare-row">
                <span className="city-name">{v.name}</span>
                <div className="compare-bar">
                  <div
                    className="compare-fill"
                    style={{ width: `${(v.val / max) * 100}%`, background: m.color }}
                  />
                </div>
                <span className="compare-val">{v.val}</span>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}