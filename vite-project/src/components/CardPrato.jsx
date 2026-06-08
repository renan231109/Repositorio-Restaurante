export default function CardPrato({ produto, onToggleFavorito, favorito }) {
  const { nome, descricao, categoria, preco, imagem, disponivel } = produto

  function comprarAgora() {
    alert('Compra realizada com sucesso!')
  }

  return (
    <article className="card-prato">
      <img src={imagem} alt={nome} className="card-prato-imagem" />
      <div className="card-prato-body">
        <div className="card-prato-top">
          <h3>{nome}</h3>
          <span className="card-prato-categoria">{categoria}</span>
        </div>
        <p>{descricao}</p>
        <div className="card-prato-info">
          <span className="card-prato-preco">R$ {preco.toFixed(2)}</span>
          <span className={`card-prato-status ${disponivel ? 'disponivel' : 'indisponivel'}`}>
            {disponivel ? 'Disponível' : 'Indisponível'}
          </span>
        </div>
        <button type="button" className="button-primary" onClick={comprarAgora}>
          Comprar agora
        </button>
        <button
          type="button"
          className="button-primary"
          onClick={() => onToggleFavorito(produto)}
        >
          {favorito ? 'Remover favorito' : 'Adicionar favorito'}
        </button>
      </div>
    </article>
  )
}
