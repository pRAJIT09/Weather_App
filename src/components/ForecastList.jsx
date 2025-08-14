function groupDaily(items) {
  const byDay = new Map()
  items.forEach((it) => {
    const d = new Date(it.dt * 1000)
    const dayKey = d.toISOString().slice(0, 10)
    const hour = d.getUTCHours()
    const arr = byDay.get(dayKey) || []
    arr.push({ ...it, _hour: hour })
    byDay.set(dayKey, arr)
  })
  const days = []
  for (const [k, arr] of byDay.entries()) {
    arr.sort((a, b) => Math.abs((a._hour ?? 0) - 12) - Math.abs((b._hour ?? 0) - 12))
    days.push(arr[0])
  }
  days.sort((a, b) => a.dt - b.dt)
  return days.slice(0, 5)
}

export default function ForecastList({ items }) {
  if (!items?.length) return null
  const days = groupDaily(items)
  return (
    <div className="rounded-2xl p-6 bg-slate-800/60 border border-slate-700">
      <h3 className="text-xl font-semibold mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {days.map((d) => (
          <div key={d.dt} className="rounded-xl p-4 bg-slate-900/50 text-center">
            <div className="text-sm text-slate-300">{new Date(d.dt * 1000).toLocaleDateString()}</div>
            <img className="mx-auto w-16 h-16" src={`https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`} alt={d.weather[0].description} />
            <div className="text-lg font-semibold">{Math.round(d.main.temp)}°C</div>
            <div className="text-slate-300 text-sm capitalize">{d.weather[0].description}</div>
          </div>
        ))}
      </div>
    </div>
  )
}