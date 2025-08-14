import { useState } from 'react'

export default function SearchBar({ onSearch, loading }) {
  const [text, setText] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (loading) return
    onSearch(text.trim())
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        type="text"
        placeholder="Enter city name..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 rounded-2xl px-4 py-3 bg-slate-800/70 border border-slate-700 outline-none focus:ring-2 focus:ring-sky-400"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-2xl px-5 py-3 bg-sky-500 hover:bg-sky-400 disabled:opacity-60 disabled:cursor-not-allowed font-semibold"
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}