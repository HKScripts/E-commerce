import { useShop } from "../context/CartContext"
function Cart() {
  const { cart, removeFromCart, total } = useShop()
  if (cart.length === 0) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Your Cart is empty!</h2>
  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Cart</h2>
      {cart.map(item => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '20px', borderBottom: '1px solid #ddd', padding: '15px' }}>
          <img src={item.image} style={{ width: '70px', height: '70px', objectFit: 'contain' }} />
          <p style={{ flex: 1 }}>{item.title.slice(0, 50)}</p>
          <b>₹{Math.round(item.price * 80)}</b>
          <button onClick={() => removeFromCart(item.id)} style={{ background: 'red', color: 'white', border: 'none', padding: '7px 12px', borderRadius: '8px', cursor: 'pointer' }}>Delete ❌</button>
        </div>
      ))}
      <h3 style={{ textAlign: 'right', marginTop: '20px' }}>Total: ₹{Math.round(total * 80)}</h3>
    </div>
  )
}
export default Cart