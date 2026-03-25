import { NavLink } from 'react-router-dom'
import './Navbar.css'

const links = [
  { to: '/',          label: 'Home' },
  { to: '/sobre',     label: 'Sobre o Casamento' },
  { to: '/fotos',     label: 'Fotos do Casal' },
  { to: '/duvidas',   label: 'Dúvidas' },
  { to: '/presentes', label: 'Lista de Presentes' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__ring">💍</span>
        <span className="navbar__title">Nosso Grande Dia</span>
      </div>
      <nav className="navbar__nav">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              'navbar__link' + (isActive ? ' navbar__link--active' : '')
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
