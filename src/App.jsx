import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CardProvider } from './context/CardContext'
import Navbar from './components/Navbar'
import Store from './pages/Store'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'

const App = () => {
  return (
    <CardProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Store />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </CardProvider>
  )
}

export default App