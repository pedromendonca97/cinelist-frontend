"use client"

import MovieCard from "@/components/MovieCard"

export default function MoviePage({ params }) {
  return <MovieCard movieId={params.id} />
}
