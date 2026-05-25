import { BrowserRouter, Routes, Route, Link } from "react-router-dom"

import Home from "./pages/Home"
import Products from "./pages/Products"
import About from "./pages/About"

function App() {
  return (
    <BrowserRouter>
      <header>
        <h2>Mini Products App</h2>

        <nav>
          <Link to="/">Главная</Link>
          <Link to="/products">Товары</Link>
          <Link to="/about">О проекте</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App