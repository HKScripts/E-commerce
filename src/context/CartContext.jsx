 import { createContext, useContext, useState, useEffect } from "react"
import axios from "axios"

const CartContext = createContext()
export const useShop = () => useContext(CartContext)

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState("")

 
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err))
  }, [])

  const addToCart = (item) => setCart([...cart, item])
  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id))
  

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <CartContext.Provider value={{ products, cart, addToCart, removeFromCart, total, search, setSearch }}>
      {children}
    </CartContext.Provider>
  )
}