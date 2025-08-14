import { useEffect, useState } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import ForecastList from './components/ForecastList'
import { fetchWeatherByCity, fetchWeatherByCoords, fetchForecastByCity, fetchForecastByCoords } from './utils/api'

export default function App() {
  const [query, setQuery] = useState('')
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!('geolocation' in navigator)) return
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords
      try {
        setLoading(true)
        setError('')
        const [w, f] = await Promise.all([
          fetchWeatherByCoords(latitude, longitude),
          fetchForecastByCoords(latitude, longitude),
        ])
        setWeather(w)
        setForecast(f)
      } catch (e) {
        setError('Could not fetch your location weather. Try searching a city.')
      } finally {
        setLoading(false)
      }
    })
  }, [])

  const handleSearch = async (text) => {
    if (!text) return
    setQuery(text)
    try {
      setLoading(true)
      setError('')
      const [w, f] = await Promise.all([
        fetchWeatherByCity(text),
        fetchForecastByCity(text),
      ])
      setWeather(w)
      setForecast(f)
    } catch (e) {
      setError('City not found. Please check the spelling and try again.')
      setWeather(null)
      setForecast([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Weather</h1>
          <p className="text-slate-300 mt-2">Search by city or use your location</p>
        </header>
        <SearchBar onSearch={handleSearch} loading={loading} />
        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-sm">
            {error}
          </div>
        )}
        {loading && (
          <div className="mt-6 animate-pulse rounded-2xl p-6 bg-slate-800/60 border border-slate-700">
            Loading...
          </div>
        )}
        {!loading && weather && (
          <div className="space-y-6">
            <WeatherCard data={weather} />
            <ForecastList items={forecast} />
          </div>
        )}
        {!loading && !weather && !error && (
          <div className="mt-10 text-center text-slate-300">
            Try searching for <span className="font-semibold">Kathmandu</span>, <span className="font-semibold">London</span>, or <span className="font-semibold">Tokyo</span>.
          </div>
        )}
      </div>
    </div>
  )
}