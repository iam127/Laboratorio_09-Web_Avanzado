'use client'
import { useState } from 'react'
import axios from 'axios'

const API_KEY = 'ea55a17f'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

export default function SearchMovies() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)

  const searchMovies = async () => {
    if (!query) return
    setLoading(true)
    const response = await axios.get(
      `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
    )
    setMovies(response.data.Search || [])
    setLoading(false)
  }

  return (
    <div className="bg-white/90 rounded-2xl shadow-2xl p-6 border-4 border-white">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
        <h2 className="text-2xl font-bold text-gray-800">🔍 Buscar - CSR</h2>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar película o serie..."
          className="text-gray-700 w-full p-3 border-2 border-gray-300 rounded-lg"
        />
        <button
          onClick={searchMovies}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600"
        >
          Buscar
        </button>
      </div>

      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-500 mx-auto"></div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="bg-gray-50 rounded-xl p-3 border-2 border-gray-200">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}
              alt={movie.Title}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h3 className="font-bold text-gray-800 mt-2 text-sm">{movie.Title}</h3>
            <p className="text-gray-500 text-xs">{movie.Year} • {movie.Type}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg border-2 border-blue-200">
        <p className="text-xs text-blue-800">
          🔄 Búsqueda dinámica - Los datos se cargan en el navegador
        </p>
      </div>
    </div>
  )
}