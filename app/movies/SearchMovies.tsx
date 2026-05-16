'use client'
import { useState, useEffect } from 'react'
import axios from 'axios'

const API_KEY = 'ea55a17f'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

interface MovieDetail {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
  Genre: string
  Director: string
  Actors: string
  Plot: string
  imdbRating: string
  Runtime: string
  Language: string
  Country: string
  Awards: string
  Rated: string
}

export default function SearchMovies() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [selected, setSelected] = useState<MovieDetail | null>(null)
  const [loadingDetail, setLoadingDetail] = useState(false)

  useEffect(() => {
    if (query.length < 2) {
      setMovies([])
      setSearched(false)
      return
    }
    const delay = setTimeout(async () => {
      setLoading(true)
      setSearched(true)
      setSelected(null)
      try {
        const response = await axios.get(
          `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
        )
        setMovies(response.data.Search || [])
      } catch {
        setMovies([])
      }
      setLoading(false)
    }, 500)
    return () => clearTimeout(delay)
  }, [query])

  const getDetail = async (id: string) => {
    setLoadingDetail(true)
    setSelected(null)
    const response = await axios.get(
      `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
    )
    setSelected(response.data)
    setLoadingDetail(false)
  }

  return (
    <div className="flex flex-col gap-5">

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-red-500/20 rounded-2xl blur-xl"></div>
        <div className="relative bg-gray-900/90 backdrop-blur border border-yellow-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></div>
            <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest">Client Side Rendering</span>
          </div>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca películas, series, documentales..."
              className="w-full bg-gray-800 text-white placeholder-gray-500 pl-12 pr-10 py-4 rounded-xl border border-gray-700 focus:outline-none focus:border-yellow-500 transition text-sm"
            />
            {query && (
              <button
                onClick={() => { setQuery(''); setMovies([]); setSelected(null) }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white text-xl transition"
              >×</button>
            )}
          </div>
          <p className="text-gray-600 text-xs mt-3">⚡ Resultados en tiempo real mientras escribes</p>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-yellow-500/20 rounded-full"></div>
            <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin absolute top-0"></div>
          </div>
          <p className="text-gray-500 text-sm">Buscando títulos...</p>
        </div>
      )}

      {/* No results */}
      {!loading && searched && movies.length === 0 && (
        <div className="text-center py-16 bg-gray-900/50 rounded-2xl border border-gray-800">
          <p className="text-6xl mb-4">🎭</p>
          <p className="text-white font-bold text-lg">Sin resultados</p>
          <p className="text-gray-500 text-sm mt-2">No encontramos títulos para <span className="text-yellow-400">"{query}"</span></p>
        </div>
      )}

      {/* Results */}
      {!loading && movies.length > 0 && !selected && (
        <div>
          <div className="flex items-center gap-3 mb-3">
            <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">{movies.length} títulos encontrados</p>
            <div className="h-px flex-1 bg-gray-800"></div>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                onClick={() => getDetail(movie.imdbID)}
                className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/10 cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x440/1f2937/6b7280?text=Sin+imagen'}
                    alt={movie.Title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center shadow-xl scale-50 group-hover:scale-100 transition-transform duration-300">
                      <span className="text-black font-black text-lg">▶</span>
                    </div>
                  </div>
                  <span className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-black px-2 py-0.5 rounded capitalize">
                    {movie.Type}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="font-bold text-white text-xs leading-tight line-clamp-2">{movie.Title}</h3>
                    <p className="text-gray-400 text-xs mt-0.5">{movie.Year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Loading detail */}
      {loadingDetail && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-yellow-500/20 rounded-full"></div>
            <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin absolute top-0"></div>
          </div>
          <p className="text-gray-500 text-sm">Cargando detalle...</p>
        </div>
      )}

      {/* Movie Detail */}
      {selected && !loadingDetail && (
        <div className="relative bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">

          {/* Backdrop */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={selected.Poster !== 'N/A' ? selected.Poster : 'https://via.placeholder.com/800x300/1f2937/6b7280'}
              alt=""
              className="w-full h-full object-cover scale-110 blur-md opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-gray-900"></div>
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 left-4 bg-black/60 hover:bg-black/90 text-white text-xs font-bold px-4 py-2 rounded-full backdrop-blur border border-white/10 transition"
            >
              ← Volver
            </button>
            <div className="absolute top-4 right-4 flex items-center gap-1 bg-yellow-500 text-black text-sm font-black px-3 py-1.5 rounded-full shadow-lg">
              ⭐ {selected.imdbRating}
            </div>
          </div>

          <div className="px-6 pb-6">
            {/* Poster + title */}
            <div className="flex gap-5 -mt-14 mb-5">
              <img
                src={selected.Poster !== 'N/A' ? selected.Poster : 'https://via.placeholder.com/300x440/1f2937/6b7280?text=N/A'}
                alt={selected.Title}
                className="w-28 h-40 object-cover rounded-xl shadow-2xl border-2 border-gray-700 flex-shrink-0 relative z-10"
              />
              <div className="pt-16">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-0.5 rounded capitalize border border-yellow-500/30">{selected.Type}</span>
                  <span className="bg-gray-800 text-gray-400 text-xs px-2 py-0.5 rounded border border-gray-700">{selected.Rated}</span>
                </div>
                <h3 className="text-2xl font-black text-white leading-tight">{selected.Title}</h3>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                  <span>{selected.Year}</span>
                  <span>•</span>
                  <span>{selected.Runtime}</span>
                </div>
              </div>
            </div>

            {/* Genres */}
            <div className="flex gap-2 flex-wrap mb-4">
              {selected.Genre.split(', ').map((g) => (
                <span key={g} className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full border border-gray-700 font-medium">{g}</span>
              ))}
            </div>

            {/* Plot */}
            <p className="text-gray-300 text-sm leading-relaxed mb-5 border-l-2 border-yellow-500 pl-4 italic">
              "{selected.Plot}"
            </p>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🎬', label: 'Director', value: selected.Director },
                { icon: '🎭', label: 'Actores', value: selected.Actors },
                { icon: '🌍', label: 'País', value: selected.Country },
                { icon: '🗣️', label: 'Idioma', value: selected.Language },
                { icon: '🏆', label: 'Premios', value: selected.Awards },
              ].map(({ icon, label, value }) => (
                <div key={label} className="bg-gray-800/50 rounded-xl p-3 border border-gray-700/50">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wide mb-1">{icon} {label}</p>
                  <p className="text-gray-200 text-xs leading-relaxed">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}