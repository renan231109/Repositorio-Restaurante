import { createContext, useContext, useState, useEffect } from 'react'

const ApiContext = createContext()

export function ApiProvider({ children }) {
  const [favoritos, setFavoritos] = useState(() => {
    const salvo = localStorage.getItem('favoritos')
    return salvo ? JSON.parse(salvo) : []
  })

  useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(favoritos))
  }, [favoritos])

  function toggleFavorito(produto) {
    setFavoritos((current) => {
      if (current.some((item) => item.id === produto.id)) {
        return current.filter((item) => item.id !== produto.id)
      }
      return [...current, produto]
    })
  }

  function estaFavorito(produto) {
    return favoritos.some((item) => item.id === produto.id)
  }

  return (
    <ApiContext.Provider value={{ favoritos, toggleFavorito, estaFavorito }}>
      {children}
    </ApiContext.Provider>
  )
}

export function useApiContext() {
  return useContext(ApiContext)
}
