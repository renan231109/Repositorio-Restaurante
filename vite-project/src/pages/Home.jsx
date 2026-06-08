export default function Home() {
  return (
    <main className="page page-home">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Cantina Bella Massa</span>
          <h1>Um restaurante italiano com sabor autêntico e atendimento acolhedor</h1>
          <p>
            Experimente massas artesanais, molhos preparados na hora e ingredientes selecionados.
            Cada prato é uma homenagem à tradição italiana com um toque contemporâneo.
          </p>
          <p className="hero-text-small">
            Aberto todos os dias das 11h às 22h. Reserve sua mesa ou escolha seu prato favorito no cardápio.
          </p>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80"
            alt="Prato italiano"
          />
        </div>
      </section>

      <section className="section section-about">
        <h2>Quem somos</h2>
        <p>
          A Cantina Bella Massa nasceu da paixão por massas frescas e receitas tradicionais da Itália. Nosso objetivo é oferecer um ambiente acolhedor, pratos saborosos e um serviço rápido para quem busca uma refeição especial.
        </p>
      </section>

      <section className="section section-highlights">
        <div className="highlight-card">
          <h3>Cardápio sempre atualizado</h3>
          <p>
            Os pratos são carregados diretamente da API do cardápio, garantindo informações reais e sempre atuais.
          </p>
        </div>
        <div className="highlight-card">
          <h3>Favoritos compartilhados</h3>
          <p>
            Marque seus pratos preferidos e acompanhe o total de favoritos na navegação, com estado global via Context API.
          </p>
        </div>
        <div className="highlight-card">
          <h3>Responsivo e profissional</h3>
          <p>
            Layout moderno, tipografia elegante e adaptável para quem visita pelo celular, tablet ou desktop.
          </p>
        </div>
      </section>
    </main>
  )
}
