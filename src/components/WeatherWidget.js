import React, { useState, useEffect } from "react";

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Paris");
  const [coords, setCoords] = useState({ lat: 48.8566, lon: 2.3522 });
  const [loading, setLoading] = useState(false);

  const cities = {
    "Paris": { lat: 48.8566, lon: 2.3522 },
    "Lyon": { lat: 45.7640, lon: 4.8357 },
    "Marseille": { lat: 43.2965, lon: 5.3698 },
    "Toulouse": { lat: 43.6047, lon: 1.4442 },
    "Nice": { lat: 43.7102, lon: 7.2620 },
    "Tokyo": { lat: 35.6762, lon: 139.6503 },
    "New York": { lat: 40.7128, lon: -74.0060 }
  };

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=temperature_2m&timezone=auto`
        );
        const data = await response.json();
        setWeather(data);
      } catch (error) {
        console.error("Erreur météo:", error);
      }
      setLoading(false);
    };

    fetchWeather();
  }, [coords.lat, coords.lon]);

  const getWeatherEmoji = (code) => {
    if (code === 0) return "☀️";
    if (code <= 3) return "⛅";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "🌨️";
    return "⛈️";
  };

  const handleCityChange = (cityName) => {
    setCity(cityName);
    setCoords(cities[cityName]);
  };

  if (loading) {
    return (
      <div className="weather-container">
        <div className="pokeball-loader"></div>
      </div>
    );
  }

  return (
    <div className="weather-container">
      <h1 className="weather-title">🌤️ MÉTÉO POKÉMON 🌤️</h1>
      
      <div className="city-selector">
        {Object.keys(cities).map((cityName) => (
          <button
            key={cityName}
            className={`city-btn ${city === cityName ? "active" : ""}`}
            onClick={() => handleCityChange(cityName)}
          >
            {cityName}
          </button>
        ))}
      </div>

      {weather && (
        <div className="weather-card">
          <div className="weather-header">
            <h2>{city}</h2>
            <span className="weather-emoji">
              {getWeatherEmoji(weather.current.weather_code)}
            </span>
          </div>

          <div className="weather-main">
            <div className="temperature-display">
              {Math.round(weather.current.temperature_2m)}°C
            </div>
          </div>

          <div className="weather-details">
            <div className="detail-item">
              <span className="detail-icon">💧</span>
              <span className="detail-label">Humidité</span>
              <span className="detail-value">{weather.current.relative_humidity_2m}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">💨</span>
              <span className="detail-label">Vent</span>
              <span className="detail-value">{Math.round(weather.current.wind_speed_10m)} km/h</span>
            </div>
          </div>

          <div className="hourly-forecast">
            <h3>Prévisions horaires</h3>
            <div className="hourly-grid">
              {weather.hourly.temperature_2m.slice(0, 12).map((temp, index) => (
                <div key={index} className="hourly-item">
                  <span className="hourly-time">{index}h</span>
                  <span className="hourly-temp">{Math.round(temp)}°C</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;
