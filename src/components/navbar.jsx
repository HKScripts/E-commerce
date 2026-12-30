import { Link } from "react-router-dom"
import { useShop } from "../context/CartContext"

function Navbar() {
  const { cart, search, setSearch } = useShop()
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#111', color: 'white', alignItems: 'center' }}>
      <Link to="/" style={{ color: 'white', fontWeight: 'bold', fontSize: '22px', textDecoration: 'none' }}>MyShop</Link>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/men" style={{ color: 'white', textDecoration: 'none' }}>Men</Link>
        <Link to="/women" style={{ color: 'white', textDecoration: 'none' }}>Women</Link>
      </div>
      <input 
        placeholder="Search products..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '8px 12px', borderRadius: '20px', border: 'none', width: '250px' }}
      />
      <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>🛒 Cart <sup>{cart.length}</sup></Link>
    </nav>
  )
}
export default Navbar