import { Link, useNavigate } from "react-router-dom"
import { useContext, useState } from "react"

import { CartContext } from "../context/CartContext"
import { AuthContext } from "../context/AuthContext"
import { ThemeContext } from "../context/ThemeContext"

function Navbar() {

  const { cart } = useContext(CartContext)

  const { isLoggedIn, logout } = useContext(AuthContext)

  const { darkMode, toggleTheme } = useContext(ThemeContext)

  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)

  function handleLogout() {

    logout()

    navigate("/login")
  }

  return (
    <nav className="bg-black text-white px-8 py-5 shadow-lg sticky top-0 z-50">

      <div className="flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-4xl font-bold"
        >
          ShopEasy
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-xl">

          <Link to="/">
            Home
          </Link>

          {isLoggedIn && (
            <>
              <Link to="/wishlist">
                Wishlist
              </Link>

              <Link to="/cart">
                Cart ({cart.length})
              </Link>

              <Link to="/orders">
                My Orders
              </Link>
            </>
          )}

          {!isLoggedIn ? (

            <Link to="/login">
              Login
            </Link>

          ) : (

            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          )}

          <button
            onClick={toggleTheme}
            className="bg-white text-black px-4 py-2 rounded-lg font-bold"
          >
            {darkMode ? "Light" : "Dark"}
          </button>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="flex flex-col gap-5 mt-6 md:hidden text-lg">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          {isLoggedIn && (
            <>
              <Link
                to="/wishlist"
                onClick={() => setMenuOpen(false)}
              >
                Wishlist
              </Link>

              <Link
                to="/cart"
                onClick={() => setMenuOpen(false)}
              >
                Cart ({cart.length})
              </Link>

              <Link
                to="/orders"
                onClick={() => setMenuOpen(false)}
              >
                My Orders
              </Link>
            </>
          )}

          {!isLoggedIn ? (

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>

          ) : (

            <button
              onClick={() => {
                handleLogout()
                setMenuOpen(false)
              }}
              className="bg-red-500 px-4 py-2 rounded-lg w-fit"
            >
              Logout
            </button>

          )}

          <button
            onClick={toggleTheme}
            className="bg-white text-black px-4 py-2 rounded-lg font-bold w-fit"
          >
            {darkMode ? "Light" : "Dark"}
          </button>

        </div>
      )}

    </nav>
  )
}

export default Navbar