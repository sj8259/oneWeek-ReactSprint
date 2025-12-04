import React, { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'demo'

export default function App() {
  const [city, setCity] = useState('London')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!city.trim()) return

    const fetchWeather = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        )
        
        if (!response.ok) {
          throw new Error(response.status === 404 ? 'City not found' : 'Failed to fetch weather data')
        }

        const data = await response.json()
        setWeather(data)
      } catch (err) {
        setError(err.message)
        setWeather(null)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [city])

  const handleSearch = (searchCity) => {
    setCity(searchCity)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌤️ Live Weather App</h1>
        <p>Real-time weather using useEffect and OpenWeatherMap API</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      <main className="weather-container">
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && weather && <WeatherCard weather={weather} />}
      </main>
    </div>
  )
}
