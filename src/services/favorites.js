import { api } from "./api"

export async function addFavorite(movie) {
  const payload = {
    movieId: movie.id,
    title: movie.title,
    posterPath: movie.poster_path
  }

  const response = await api.post("/favorites", payload)
  return response.data
}

export async function getFavorites() {
  const response = await api.get("/favorites")
  return response.data
}

export async function removeFavorites(movieId) {
  const response = await api.delete(`/favorites/${movieId}`)
  return response.data
}
