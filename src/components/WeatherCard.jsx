// WeatherCard.jsx — Shows weather condition + icon for selected city
import React from "react";
import { conditionIcon } from "./cities";
// import "./WeatherCard.css";

export default function WeatherCard({ data, city }) {
  const icon = conditionIcon(data.condition);
  return (
    <div className="card weather-card">
      <div className="weather-icon-wrap">
        <i className={`ti ${icon}`} aria-hidden="true" />
      </div>
      <div className="weather-info">
        <p className="label">{city.region} · Live Weather</p>
        <p className="condition">{data.condition}</p>
        <p className="location">
          <i className="ti ti-map-pin" aria-hidden="true" /> {city.name}, Tamil Nadu
        </p>
      </div>
    </div>
  );
}