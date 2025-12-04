import React from 'react'

export default function WeatherCard({ weather }) {
  const { name, sys, main, weather: conditions, wind } = weather
  const condition = conditions[0]
  const iconUrl = `https://openweathermap.org/img/wn/${condition.icon}@2x.png`

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{name}, {sys.country}</h2>
        <img src={iconUrl} alt={condition.description} className="weather-icon" />
      </div>

      <div className="weather-temp">
        <span className="temp-value">{Math.round(main.temp)}°C</span>
        <p className="weather-description">{condition.description}</p>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Feels like</span>
          <span className="detail-value">{Math.round(main.feels_like)}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{wind.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{main.pressure} hPa</span>
        </div>
      </div>
    </div>
  )
}
