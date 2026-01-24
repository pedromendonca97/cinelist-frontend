import { api } from "./api.js"

export async function login(email, password) {
  const response = await api.post("/login", {
    email,
    password
  })

  return response.data
}

export async function register(name, email, password) {
  const response = await api.post("/register", {
    name,
    email,
    password
  })

  return response.data
}

export async function update(name, email, password) {
  const response = await api.patch("/update", {
    name,
    email,
    password
  })

  return response
}
