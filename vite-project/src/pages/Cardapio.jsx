import { useEffect, useState } from 'react'
import { useApiContext } from '../context/ApiContext.jsx'
import CardPrato from '../components/CardPrato.jsx'
import { fetchPratos } from '../services/api.js'

export default function Cardapio() {
  const [pratos, setPratos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const { toggleFavorito, estaFavorito } = useApiContext()

  useEffect(() => {
    async function carregarPratos() {
      try {
        const dados = await fetchPratos()
        setPratos(dados)
      } catch (error) {
        setErro(error.message || 'Erro ao carregar o cardápio.')
      } finally {
        setCarregando(false)
      }
    }

    carregarPratos()
  }, [])

  return (
    <main className="page page-cardapio">
      <header className="page-header">
        <h1>Cardápio</h1>
        <p>Selecione os pratos que mais combinam com seu apetite e marque como favorito.</p>
      </header>

      {carregando ? (
        <p className="status-message">Carregando o cardápio...</p>
      ) : erro ? (
        <p className="status-message status-error">{erro}</p>
      ) : pratos.length === 0 ? (
        <p className="status-message">Nenhum prato disponível no momento.</p>
      ) : (
        <section className="cardapio-grid">
          {pratos.map((produto) => (
            <CardPrato
              key={produto.id}
              produto={produto}
              favorito={estaFavorito(produto)}
              onToggleFavorito={toggleFavorito}
            />
          ))}
        </section>
      )}
    </main>
  )
}
