const API_BASE = 'https://jhonatanwll.github.io/aula_api_restaurante'

export async function fetchPratos() {
  const response = await fetch(`${API_BASE}/pratos.json`)
  if (!response.ok) {
    throw new Error('Não foi possível carregar os pratos do cardápio.')
  }
  return response.json()
}

export async function fetchCategorias() {
  const response = await fetch(`${API_BASE}/categorias.json`)
  if (!response.ok) {
    throw new Error('Não foi possível carregar as categorias.')
  }
  return response.json()
}

export async function fetchPrato(id) {
  const response = await fetch(`${API_BASE}/pratos/${id}.json`)
  if (!response.ok) {
    throw new Error(`Não foi possível carregar o prato ${id}.`)
  }
  return response.json()
}
