import MovieCard from "@/components/MovieCard"

export default function Home() {
  const fakeMovies = Array.from({ length: 8 })

  return (
    <div className="max-w-7xl mx-auto px-6">
      <h1 className="text-2xl font-semibold mb-6">Filmes em destaque</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {fakeMovies.map((_, index) => (
          <MovieCard key={index} />
        ))}
      </div>
    </div>
  )
}
