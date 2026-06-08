// CitySelector.jsx — Pill buttons to pick a city
import React from "react";
import { CITIES } from "./cities.js";
import "../CssComponent/CitySelector.css";

export default function CitySelector({ selected, onChange }) {
  return (
    <div className="city-selector">
      <select value={selected}
      onChange={(e)=>onChange(e.target.value)}
      >
        {Object.entries(CITIES).map(([key, city]) => (

          <option
            key={key}
            value={key}
            onClick={() => onChange(value)}
            className={`selected-city${selected === key ? " active" : ""}`}
        >
          {city.name}
        </option>
        
          
      ))}
      </select>
    </div>
  );
}