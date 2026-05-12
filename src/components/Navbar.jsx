import { Link } from "react-router-dom"
import { useContext, useState } from "react"

import { CartContext } from "../context/CartContext"
import { AuthContext } from "../context/AuthContext"
import { ThemeContext } from "../context/ThemeContext"

function Navbar() {

  const { cart } = useContext(CartContext)

  const { user, logout } = useContext(AuthContext)

  const { darkMode, toggleTheme } = useContext(ThemeContext)

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-black text-white p-4">

      <div className="flex justify-between items-center">

        {/* ShopEasy logo — clicks to home */}
        <Link
          to="/"
          className="text-2xl font-bold hover:text-gray-300"
        >
          ShopEasy
        </Link>

        {/* Hamburger for mobile */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">

          <Link to="/">Home</Link>

          <Link to="/wishlist">Wishlist</Link>

          <Link to="/cart">
            Cart ({cart.length})
          </Link>

          <Link to="/orders">My Orders</Link>

          {user ? (
            <>
              <p>{user}</p>

              <button
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded-lg"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}

          <button
            onClick={toggleTheme}
            className="bg-white text-black px-3 py-1 rounded-lg"
          >
            {darkMode ? "Light" : "Dark"}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="flex flex-col gap-4 mt-4 md:hidden">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/wishlist" onClick={() => setMenuOpen(false)}>
            Wishlist
          </Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            Cart ({cart.length})
          </Link>

          <Link to="/orders" onClick={() => setMenuOpen(false)}>
            My Orders
          </Link>

          {user ? (
            <>
              <p>{user}</p>

              <button
                onClick={() => {
                  logout()
                  setMenuOpen(false)
                }}
                className="bg-red-500 px-3 py-1 rounded-lg w-fit"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
          )}

          <button
            onClick={toggleTheme}
            className="bg-white text-black px-3 py-1 rounded-lg w-fit"
          >
            {darkMode ? "Light" : "Dark"}
          </button>

        </div>
      )}

    </nav>
  )
}

export default Navbar