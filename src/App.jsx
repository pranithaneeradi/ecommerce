import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useEffect, useState, useContext } from "react"

import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import ProtectedRoute from "./components/ProtectedRoute"
import Footer from "./components/Footer"

import Cart from "./pages/Cart"
import Wishlist from "./pages/Wishlist"
import ProductDetails from "./pages/ProductDetails"
import Login from "./pages/Login"
import Checkout from "./pages/Checkout"
import Orders from "./pages/Orders"

import { ThemeContext } from "./context/ThemeContext"

function App() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [sortOption, setSortOption] = useState("default")

  const { darkMode } = useContext(ThemeContext)

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })

  }, [])

  let filteredProducts = products.filter((product) => {

    const matchesSearch =
      product.title.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === "all" || product.category === category

    return matchesSearch && matchesCategory
  })

  if (sortOption === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortOption === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price)
  } else if (sortOption === "a-z") {
    filteredProducts.sort((a, b) => a.title.localeCompare(b.title))
  } else if (sortOption === "z-a") {
    filteredProducts.sort((a, b) => b.title.localeCompare(a.title))
  }

  return (
    <div className={
      darkMode
        ? "bg-black text-white min-h-screen"
        : "bg-white text-black min-h-screen"
    }>

      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={
              <div className="p-10">

                <h1 className="text-4xl font-bold mb-8">
                  E-Commerce Store
                </h1>

                <input
                  type="text"
                  placeholder="Search products..."
                  className="border p-3 rounded-lg w-full mb-6 text-black"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <div className="flex gap-4 mb-8 flex-wrap">

                  <select
                    className="border p-3 rounded-lg text-black"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="all">All Categories</option>
                    <option value="electronics">Electronics</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="men's clothing">Men's Clothing</option>
                    <option value="women's clothing">Women's Clothing</option>
                  </select>

                  <select
                    className="border p-3 rounded-lg text-black"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                  >
                    <option value="default">Default Sorting</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                    <option value="a-z">Name: A to Z</option>
                    <option value="z-a">Name: Z to A</option>
                  </select>

                </div>

                {loading ? (
                  <h1 className="text-2xl font-bold">
                    Loading...
                  </h1>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        id={product.id}
                        title={product.title}
                        price={product.price}
                        image={product.image}
                        rating={product.rating}
                      />
                    ))}

                  </div>
                )}

              </div>
            }
          />

          <Route path="/login" element={<Login />} />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

        </Routes>

        <Footer />

      </BrowserRouter>

    </div>
  )
}

export default App