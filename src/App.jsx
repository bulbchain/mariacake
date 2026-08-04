import LandingPage from './Components/LandingPage'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductsPage from './Components/ProductsPage'
import FlavorDetails from './Components/FlavorDetails'
import Flavors from './Components/pages/Flavors'
import Cart from './Components/pages/Cart'
import Checkout from './Components/pages/Checkout'
import Header from './Components/Header'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/flavors/:slug" element={<FlavorDetails />} />
        <Route path="/flavors" element={<Flavors />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/shop" element={<Flavors />} />
      </Routes>
    </Router>
  )
}

export default App
