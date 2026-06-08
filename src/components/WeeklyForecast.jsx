// WeeklyForecast.jsx — 7-day forecast with temp bars and rain percentage
import React from "react";
import { WEEKLY } from "./cities";
// import "./WeeklyForecast.css";

export default function WeeklyForecast({ data }) {
  const base = data.temp;

  return (
    <div className="card weekly-card">
      <p className="section-label">7-Day Forecast</p>
      <div className="weekly-list">
        {WEEKLY.map((w) => {
          const t = base + w.offset;
          const icon = w.rain > 25 ? "ti-cloud-rain" : w.offset > 2 ? "ti-sun" : "ti-cloud-sun";
          const iconColor = w.rain > 25 ? "#378ADD" : "#BA7517";
          const barColor = t > 34 ? "#E24B4A" : t > 30 ? "#EF9F27" : "#1D9E75";
          const barWidth = `${((t - 20) / 25) * 100}%`;
          return (
            <div key={w.day} className="week-row">
              <span className="day-name">{w.day}</span>
              <i className={`ti ${icon}`} style={{ fontSize: 16, color: iconColor }} aria-hidden="true" />
              <div className="week-bar">
                <div className="week-fill" style={{ width: barWidth, background: barColor }} />
              </div>
              <span className="week-temp">{t}°C</span>
              <span className="week-rain">{w.rain}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}