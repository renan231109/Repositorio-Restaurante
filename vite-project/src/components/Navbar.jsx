import { NavLink } from 'react-router-dom'
import { useApiContext } from '../context/ApiContext.jsx'

export default function Navbar() {
  const { favoritos } = useApiContext()

  return (
    <nav className="navbar-wrapper">
      <div className="navbar-brand">Cantina Bella Massa</div>
      <ul className="navbar">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Início
          </NavLink>
        </li>
        <li>
          <NavLink to="/cardapio" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Cardápio
          </NavLink>
        </li>
        <li>
          <NavLink to="/contato" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Contato
          </NavLink>
        </li>
      </ul>
      <div className="navbar-favoritos">Favoritos: {favoritos.length}</div>
    </nav>
  )
}
