// HourlyForecast.jsx — Scrollable hourly temperature forecast strip
import React from "react";
import { HOURLY } from "./cities";
// import "./HourlyForecast.css";

export default function HourlyForecast({ data }) {
  const base = data.temp;

  return (
    <div className="card hourly-card">
      <p className="section-label">Hourly Forecast</p>
      <div className="hourly-strip">
        {HOURLY.map((h) => {
          const t = base + h.offset;
          const icon = t > base + 2 ? "ti-sun" : t < base - 1 ? "ti-cloud" : "ti-cloud-sun";
          const color = t > base + 2 ? "#BA7517" : "#378ADD";
          return (
            <div key={h.hour} className="hour-block">
              <p className="hour-label">{h.hour}</p>
              <i className={`ti ${icon}`} style={{ fontSize: 18, color }} aria-hidden="true" />
              <p className="hour-temp">{t}°</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}