import { useContext } from "react"
import { Link } from "react-router-dom"

import { CartContext } from "../context/CartContext"
import { WishlistContext } from "../context/WishlistContext"

function ProductCard({
  id,
  title,
  price,
  image,
  rating
}) {

  const { addToCart } = useContext(CartContext)

  const { addToWishlist } = useContext(WishlistContext)

  const product = {
    id,
    title,
    price,
    image
  }

  return (
    <div className="border rounded-xl p-4 shadow-lg">

      <Link to={`/product/${id}`}>

        <img
          src={image}
          alt={title}
          className="w-full h-48 object-contain rounded-lg"
        />

        <h2 className="text-xl font-bold mt-3">
          {title}
        </h2>

      </Link>

      <p className="text-gray-600 mt-2">
        ₹{price}
      </p>

      <div className="flex items-center gap-2 mt-2 mb-4">

        <p className="text-yellow-500 text-xl">
          ⭐
        </p>

        <p>
          {rating?.rate}
        </p>

        <p className="text-gray-500">
          ({rating?.count} reviews)
        </p>

      </div>

      <div className="flex gap-3">

        <button
          onClick={() => addToCart(product)}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Add to Cart
        </button>

        <button
          onClick={() => addToWishlist(product)}
          className="bg-pink-500 text-white px-4 py-2 rounded-lg"
        >
          ❤️
        </button>

      </div>

    </div>
  )
}

export default ProductCard