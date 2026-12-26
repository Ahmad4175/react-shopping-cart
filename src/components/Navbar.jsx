import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CardContext } from '../context/CardContext'

const Navbar = () => {
  const { totalItems } = useContext(CardContext)

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">Store</Link>
        <Link to="/about">About</Link>
        <Link to="/cart">🛒 Cart ({totalItems})</Link>
      </div>
    </nav>
  )
}

export default Navbar