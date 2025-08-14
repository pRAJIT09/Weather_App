const API_KEY = import.meta.env.VITE_OWM_KEY
const BASE = 'https://api.openweathermap.org/data/2.5'
const DEFAULT_PARAMS = 'units=metric'

function mapWeather(json) {
  return {
    name: json.name,
    country: json.sys?.country,
    temp: json.main?.temp,
    feelsLike: json.main?.feels_like,
    humidity: json.main?.humidity,
    wind: json.wind?.speed,
    desc: json.weather?.[0]?.description,
    icon: json.weather?.[0]?.icon,
    dt: json.dt,
    coord: json.coord,
  }
}

export async function fetchWeatherByCity(city) {
  const res = await fetch(`${BASE}/weather?q=${encodeURIComponent(city)}&${DEFAULT_PARAMS}&appid=${API_KEY}`)
  if (!res.ok) throw new Error('City not found')
  const json = await res.json()
  return mapWeather(json)
}

export async function fetchWeatherByCoords(lat, lon) {
  const res = await fetch(`${BASE}/weather?lat=${lat}&lon=${lon}&${DEFAULT_PARAMS}&appid=${API_KEY}`)
  if (!res.ok) throw new Error('Coords failed')
  const json = await res.json()
  return mapWeather(json)
}

export async function fetchForecastByCity(city) {
  const res = await fetch(`${BASE}/forecast?q=${encodeURIComponent(city)}&${DEFAULT_PARAMS}&appid=${API_KEY}`)
  if (!res.ok) throw new Error('Forecast not found')
  const json = await res.json()
  return json.list || []
}

export async function fetchForecastByCoords(lat, lon) {
  const res = await fetch(`${BASE}/forecast?lat=${lat}&lon=${lon}&${DEFAULT_PARAMS}&appid=${API_KEY}`)
  if (!res.ok) throw new Error('Forecast coords failed')
  const json = await res.json()
  return json.list || []
}