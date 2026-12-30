import { Routes, Route } from "react-router-dom"
import Navbar from "./components/navbar"
import Home from "./pages/home"
import Men from "./pages/men"
import Women from "./pages/women"
import Cart from "./pages/cart"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  )
}
export default App