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
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/5 via-transparent to-gray-950"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="relative max-w-5xl mx-auto px-8 py-12">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-1 h-8 bg-yellow-500 rounded-full"></div>
                <h1 className="text-5xl font-black tracking-tight">
                  CINE<span className="text-yellow-500">APP</span>
                </h1>
              </div>
              <p className="text-gray-500 text-sm ml-4">Tu plataforma de películas y series favoritas</p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-xs font-bold">SSR ACTIVO</span>
              </div>
              <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-4 py-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="text-yellow-400 text-xs font-bold">CSR ACTIVO</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 pb-16 flex flex-col gap-12">

        <div className="h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent"></div>

        {/* SSR Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span className="text-green-400 text-xs font-black uppercase tracking-widest">Server Side</span>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Películas Populares</h2>
              <p className="text-gray-600 text-xs">Renderizado en servidor • SEO optimizado</p>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-5">
            {featured.slice(0, 6).map((movie) => (
              <div key={movie.imdbID} className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="relative overflow-hidden">
                  <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x440/1f2937/6b7280?text=N/A'}
                    alt={movie.Title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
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

          <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">
            <p className="text-green-400 text-xs leading-relaxed">
              <span className="font-black">¿Por qué SSR aquí?</span> Las películas populares no cambian con frecuencia. Renderizarlas en el servidor mejora el SEO y el tiempo de carga inicial, ya que el HTML llega completo al navegador.
            </p>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

        {/* CSR Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-3 py-1.5">
              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></div>
              <span className="text-yellow-400 text-xs font-black uppercase tracking-widest">Client Side</span>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Buscador de Películas</h2>
              <p className="text-gray-600 text-xs">Interactivo • Tiempo real • Sin recargar la página</p>
            </div>
          </div>
          <SearchMovies />
          <div className="mt-4 bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4">
            <p className="text-yellow-400 text-xs leading-relaxed">
              <span className="font-black">¿Por qué CSR aquí?</span> El buscador necesita responder al usuario en tiempo real. Usar CSR permite actualizar los resultados mientras escribe sin recargar la página, ofreciendo una experiencia fluida e interactiva.
            </p>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

        {/* Comparison Table */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-800 flex items-center gap-2">
            <span className="text-yellow-500">📊</span>
            <h3 className="text-white font-black text-sm uppercase tracking-wide">Comparación SSR vs CSR</h3>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-gray-800/50">
                <th className="text-left px-5 py-3 text-gray-500 text-xs font-bold uppercase tracking-wide">Aspecto</th>
                <th className="text-left px-5 py-3 text-green-400 text-xs font-bold uppercase tracking-wide">SSR</th>
                <th className="text-left px-5 py-3 text-yellow-400 text-xs font-bold uppercase tracking-wide">CSR</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['SEO', '✅ Excelente', '❌ Limitado'],
                ['Carga inicial', '✅ Rápida', '⚠️ Con spinner'],
                ['Interactividad', '⚠️ Limitada', '✅ Total'],
                ['Carga servidor', '❌ Mayor', '✅ Menor'],
                ['Datos frescos', '⚠️ Al recargar', '✅ En tiempo real'],
              ].map(([feat, ssr, csr], i) => (
                <tr key={i} className={`border-t border-gray-800 ${i % 2 === 0 ? '' : 'bg-gray-800/20'}`}>
                  <td className="px-5 py-3 text-gray-300 text-xs font-semibold">{feat}</td>
                  <td className="px-5 py-3 text-gray-300 text-xs">{ssr}</td>
                  <td className="px-5 py-3 text-gray-300 text-xs">{csr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-800 pt-6 flex items-center justify-between">
          <p className="text-gray-600 text-xs">🎬 CineApp — Laboratorio Next.js · SSR + CSR</p>
          <p className="text-gray-700 text-xs">Powered by OMDb API</p>
        </div>

      </div>
    </div>
  )
}