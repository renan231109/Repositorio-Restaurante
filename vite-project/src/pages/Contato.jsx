export default function Contato() {
  return (
    <main className="page page-contato">
      <header className="page-header">
        <h1>Contato</h1>
        <p>Entre em contato para reservar sua mesa ou tirar dúvidas sobre o cardápio.</p>
      </header>

      <section className="section contato-grid">
        <div className="contato-card">
          <h2>Nosso endereço</h2>
          <p>Rua das Flores, 123</p>
          <p>Bairro Centro, Cidade Exemplo</p>
          <p>Telefone: (11) 99999-9999</p>
          <p>Email: contato@cantinabellamassa.com</p>
        </div>

        <form className="contato-card contato-form">
          <label>
            Nome
            <input type="text" name="nome" placeholder="Seu nome" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="seu@email.com" />
          </label>
          <label>
            Mensagem
            <textarea name="mensagem" rows="5" placeholder="Escreva sua mensagem" />
          </label>
          <button type="submit" className="button-primary">Enviar mensagem</button>
        </form>
      </section>
    </main>
  )
}
