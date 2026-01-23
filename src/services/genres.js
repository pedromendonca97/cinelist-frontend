import { api } from "./api"

export async function getGenres() {
  const response = await api.get("/genres")

  return response.data
}
