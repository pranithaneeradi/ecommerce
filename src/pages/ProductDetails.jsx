import { useParams } from "react-router-dom"
import { useEffect, useState, useContext } from "react"
import { CartContext } from "../context/CartContext"
import { WishlistContext } from "../context/WishlistContext"
import { toast } from "react-toastify"

function ProductDetails() {

  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const { addToCart } = useContext(CartContext)
  const { addToWishlist } = useContext(WishlistContext)

  useEffect(() => {

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })

  }, [id])

  if (loading) {
    return (
      <div className="p-10 text-2xl font-bold">
        Loading...
      </div>
    )
  }

  return (
    <div className="p-10 max-w-4xl mx-auto">

      <div className="flex flex-col md:flex-row gap-10">

        {/* Product Image */}
        <div className="flex items-center justify-center border rounded-xl p-6 w-full md:w-1/2 shadow-lg">
          <img
            src={product.image}
            alt={product.title}
            className="w-64 h-64 object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center w-full md:w-1/2">

          {/* Category */}
          <p className="text-sm uppercase text-gray-400 mb-2">
            {product.category}
          </p>

          {/* Title */}
          <h1 className="text-2xl font-bold mb-4">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500 text-xl">⭐</span>
            <p className="font-bold">{product.rating?.rate}</p>
            <p className="text-gray-400">
              ({product.rating?.count} reviews)
            </p>
          </div>

          {/* Price */}
          <p className="text-3xl font-bold text-green-600 mb-4">
            ₹{product.price}
          </p>

          {/* Description */}
          <p className="text-gray-500 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Buttons */}
          <div className="flex gap-4">

            <button
              onClick={() => {
                addToCart(product)
              }}
              className="bg-black text-white px-6 py-3 rounded-xl font-bold flex-1"
            >
              🛒 Add to Cart
            </button>

            <button
              onClick={() => {
                addToWishlist(product)
              }}
              className="bg-pink-500 text-white px-6 py-3 rounded-xl font-bold flex-1"
            >
              ❤️ Wishlist
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails