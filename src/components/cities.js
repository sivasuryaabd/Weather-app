// cities.js — All city metadata and mock weather data

export const CITIES = {
  madurai: { name: "Madurai", lat: 9.93, lon: 78.12, region: "Southern TN" },
  chennai: { name: "Chennai", lat: 13.08, lon: 80.27, region: "Coastal TN" },
  ramanathapuram: { name: "Ramanathapuram", lat: 9.37, lon: 78.83, region: "Southern TN" },
  trichy: { name: "Trichy", lat: 10.79, lon: 78.70, region: "Central TN" },
  coimbatore: { name: "Coimbatore", lat: 11.00, lon: 76.96, region: "Western TN" },
};

export const MOCK_DATA = {
  madurai:        { temp: 36, feels: 40, humidity: 68, wind: 14, pressure: 1007, visibility: 8,  condition: "Sunny",        uv: 9,  dewpoint: 28, rain: 0 },
  chennai:        { temp: 33, feels: 38, humidity: 78, wind: 18, pressure: 1010, visibility: 10, condition: "Partly Cloudy", uv: 7,  dewpoint: 27, rain: 2 },
  ramanathapuram: { temp: 34, feels: 39, humidity: 72, wind: 20, pressure: 1009, visibility: 9,  condition: "Hazy",          uv: 8,  dewpoint: 27, rain: 1 },
  trichy:         { temp: 35, feels: 41, humidity: 65, wind: 12, pressure: 1006, visibility: 7,  condition: "Hot & Sunny",   uv: 10, dewpoint: 26, rain: 0 },
  coimbatore:     { temp: 29, feels: 32, humidity: 60, wind: 22, pressure: 1012, visibility: 12, condition: "Breezy",        uv: 6,  dewpoint: 20, rain: 3 },
};

export const HOURLY = [6, 8, 10, 12, 14, 16, 18, 20].map((h, i) => ({
  hour: `${h}:00`,
  offset: [-3, -1, 1, 3, 5, 4, 2, -1][i],
}));

export const WEEKLY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => ({
  day: d,
  offset: [1, -1, 0, 2, -2, 3, -1][i],
  rain: [10, 30, 15, 5, 40, 20, 25][i],
}));

// Helpers
export function conditionIcon(cond) {
  if (cond.includes("Sunny") || cond.includes("Hot")) return "ti-sun";
  if (cond.includes("Cloud")) return "ti-cloud";
  if (cond.includes("Rain")) return "ti-cloud-rain";
  if (cond.includes("Hazy")) return "ti-haze";
  if (cond.includes("Breezy")) return "ti-wind";
  return "ti-sun";
}

export function uvLabel(uv) {
  if (uv <= 2) return { label: "Low", color: "#3B6D11" };
  if (uv <= 5) return { label: "Moderate", color: "#BA7517" };
  if (uv <= 7) return { label: "High", color: "#D85A30" };
  if (uv <= 10) return { label: "Very High", color: "#E24B4A" };
  return { label: "Extreme", color: "#A32D2D" };
}