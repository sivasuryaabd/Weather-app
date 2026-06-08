// App.jsx — Root component: assembles all sub-components
import React, { useState } from "react";
import { CITIES, MOCK_DATA } from "./components/cities";

import CitySelector           from "./components/CitySelector";
import WeatherCard            from "./components/WeatherCard";
import TemperatureCard        from "./components/TemperatureCard";
import HumidityCard           from "./components/HumidityCard";
import WindCard               from "./components/WindCard";
import UVIndexCard            from "./components/UVIndexCard";
import PressureVisibilityCard from "./components/PressureVisibilityCard";
import HourlyForecast         from "./components/HourlyForecast";
import WeeklyForecast         from "./components/WeeklyForecast";
import CityCompare            from "./components/CityCompare";

import "./App.css";




export default function App() {
  const [selectedCity, setSelectedCity] = useState("chennai");
  const city = CITIES[selectedCity];
  const data = MOCK_DATA[selectedCity];

  return (
    <div className="app">
      <nav>
      <header className="app-header">
          <h1>
            <i className="ti ti-cloud-sun" aria-hidden="true" />
            <span>TN</span> Weather Dashboard
          </h1>
          <p className="subtitle">Tamil Nadu · Real-time climate overview</p>
       
      </header>

      {/* City selection */}
      <CitySelector selected={selectedCity} onChange={setSelectedCity} />
    </nav>
      {/* Primary weather cards — 2 or 3 per row */}
      <section className="grid-primary" aria-label="Current weather">
        <WeatherCard            data={data} city={city} />
        <TemperatureCard        data={data} />
        <HumidityCard           data={data} />
        <WindCard               data={data} />
        <UVIndexCard            data={data} />
        <PressureVisibilityCard data={data} />
      </section>

      {/* Forecast + comparison section */}
      <section className="grid-secondary" aria-label="Forecast and comparison">
        <HourlyForecast data={data} />
        <WeeklyForecast data={data} />
        <CityCompare />
      </section>

      <footer className="app-footer">
        <i className="ti ti-info-circle" aria-hidden="true" />
        Weather data based on typical seasonal patterns for Tamil Nadu, India
      </footer>
    </div>
  );
}