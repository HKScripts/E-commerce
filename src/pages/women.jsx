import { useShop } from "../context/CartContext"
function Men() {
  const { products, addToCart, search } = useShop()
  const filtered = products.filter(p => p.category === "women's clothing" && p.title.toLowerCase().includes(search.toLowerCase()))
  return (
    <div style={{ padding: '20px', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
      <h2 style={{ width: '100%' }}>Women's Collection</h2>
      {filtered.map(p => (
        <div key={p.id} style={{ width: '220px', border: '1px solid #ddd', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <img src={p.image} style={{ width: '100%', height: '180px', objectFit: 'contain' }} />
          <p>{p.title.slice(0, 40)}...</p>
          <b>₹{Math.round(p.price * 80)}</b><br />
          <button onClick={() => addToCart(p)} style={{ background: '#ff9900', border: 'none', padding: '8px 15px', borderRadius: '20px', marginTop: '10px' }}>Add to Cart</button>
        </div>
      ))}
    </div>
  )
}
export default Men