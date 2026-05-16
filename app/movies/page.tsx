import axios from 'axios'
import SearchMovies from './SearchMovies'

const API_KEY = 'ea55a17f'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

async function getFeaturedMovies(): Promise<Movie[]> {
  const response = await axios.get(
    `https://www.omdbapi.com/?s=avengers&apikey=${API_KEY}`
  )
  return response.data.Search || []
}

export default async function MoviesPage() {
  const featured = await getFeaturedMovies()

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-pink-500 to-purple-600 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
          🎬 Galería de Películas y Series
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          {/* SSR */}
          <div className="bg-white/90 rounded-2xl shadow-2xl p-6 border-4 border-white">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <h2 className="text-2xl font-bold text-gray-800">⭐ Destacadas - SSR</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {featured.slice(0, 4).map((movie) => (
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

            <div className="mt-4 p-3 bg-green-50 rounded-lg border-2 border-green-200">
              <p className="text-xs text-green-800">
                ✅ Películas cargadas en el servidor - SEO friendly
              </p>
            </div>
          </div>

          {/* CSR */}
          <SearchMovies />

        </div>
      </div>
    </div>
  )
}