import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ApiProvider } from './context/ApiContext.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Cardapio from './pages/Cardapio.jsx'
import Contato from './pages/Contato.jsx'
import './App.css'

export default function App() {
  return (
    <ApiProvider>
      <BrowserRouter>
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cardapio" element={<Cardapio />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </ApiProvider>
  )
}

