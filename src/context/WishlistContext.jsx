import { createContext, useState, useEffect } from "react"
import { toast } from "react-toastify"

export const WishlistContext = createContext()

function WishlistProvider({ children }) {

  const [wishlist, setWishlist] = useState(() => {

    const savedWishlist =
      localStorage.getItem("wishlist")

    return savedWishlist
      ? JSON.parse(savedWishlist)
      : []
  })

  useEffect(() => {

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    )

  }, [wishlist])

  function addToWishlist(product) {

    const exists = wishlist.find(
      (item) => item.id === product.id
    )

    if (exists) {

      toast.info("Already in Wishlist ❤️")

      return
    }

    setWishlist([...wishlist, product])

    toast.success("Added to Wishlist ❤️")
  }

  function removeFromWishlist(productId) {

    const updatedWishlist = wishlist.filter(
      (item) => item.id !== productId
    )

    setWishlist(updatedWishlist)

    toast.error("Removed from Wishlist ❌")
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export default WishlistProvider