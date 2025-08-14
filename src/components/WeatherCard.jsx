export default function WeatherCard({ data }) {
  const { name, country, temp, desc, icon, feelsLike, humidity, wind, dt } = data
  return (
    <div className="rounded-2xl p-6 bg-slate-800/60 border border-slate-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{name}, {country}</h2>
          <p className="text-slate-300 text-sm">Updated {new Date(dt * 1000).toLocaleString()}</p>
        </div>
        <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt={desc} className="w-20 h-20" />
      </div>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="rounded-xl p-4 bg-slate-900/50">
          <div className="text-4xl font-bold">{Math.round(temp)}°C</div>
          <div className="text-slate-300">{desc}</div>
        </div>
        <div className="rounded-xl p-4 bg-slate-900/50">
          <div className="text-2xl font-bold">{Math.round(feelsLike)}°C</div>
          <div className="text-slate-300">Feels like</div>
        </div>
        <div className="rounded-xl p-4 bg-slate-900/50">
          <div className="text-2xl font-bold">{humidity}%</div>
          <div className="text-slate-300">Humidity</div>
        </div>
        <div className="rounded-xl p-4 bg-slate-900/50">
          <div className="text-2xl font-bold">{Math.round(wind)} m/s</div>
          <div className="text-slate-300">Wind</div>
        </div>
      </div>
    </div>
  )
}