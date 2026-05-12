import { createContext, useState, useEffect } from "react"
import { toast } from "react-toastify"

export const CartContext = createContext()

function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {

    const savedCart = localStorage.getItem("cart")

    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    )

  }, [cart])

  function addToCart(product) {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {

      const updatedCart = cart.map((item) =>

        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

      setCart(updatedCart)

      toast.success("Quantity Updated ✅")

    } else {

      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ])

      toast.success("Added to Cart 🛒")
    }
  }

  function increaseQuantity(productId) {

    const updatedCart = cart.map((item) =>

      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )

    setCart(updatedCart)

    toast.success("Quantity Increased ➕")
  }

  function decreaseQuantity(productId) {

    const updatedCart = cart
      .map((item) =>

        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)

    setCart(updatedCart)

    toast.info("Quantity Decreased ➖")
  }

  function removeFromCart(productId) {

    const updatedCart = cart.filter(
      (item) => item.id !== productId
    )

    setCart(updatedCart)

    toast.error("Removed from Cart ❌")
  }

  function clearCart() {

    setCart([])

    localStorage.removeItem("cart")
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider