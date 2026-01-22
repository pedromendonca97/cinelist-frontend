import { api } from "./api.js" 

export async function getPopularMovies(page = 1) {
  const response = await api.get("/movies", {
    params: { page }
  })

  return response.data
}

export async function searchMovies(query, page = 1) {
  const response = await api.get("/movie/search", {
    params: {
      q: query,
      page
    }
  })

  return response.data
}

export async function getMovieById(id) {
  const response = await api.get(`/movies/${id}`)

  return response.data
}
