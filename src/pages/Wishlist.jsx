import { useContext } from "react"

import { WishlistContext } from "../context/WishlistContext"

function Wishlist() {

  const {
    wishlist,
    removeFromWishlist
  } = useContext(WishlistContext)

  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        Wishlist Page
      </h1>

      {wishlist.length === 0 ? (

        <h2 className="text-2xl">
          No Products in Wishlist
        </h2>

      ) : (

        wishlist.map((item) => (

          <div
            key={item.id}
            className="border p-4 mb-4 rounded-lg flex gap-6 items-center"
          >

            <img
              src={item.image}
              alt={item.title}
              className="w-32 h-32 object-contain"
            />

            <div>

              <h2 className="font-bold mb-2">
                {item.title}
              </h2>

              <p className="mb-4">
                ₹{item.price}
              </p>

              <button
                onClick={() => removeFromWishlist(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                Remove
              </button>

            </div>

          </div>

        ))
      )}

    </div>
  )
}

export default Wishlist