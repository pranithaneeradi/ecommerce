import { Link } from "react-router-dom"

function ProductCard({
  id,
  title,
  price,
  image,
  rating
}) {

  return (
    <div
      className="
        border
        border-purple-700
        rounded-2xl
        p-6
        shadow-lg
        bg-gradient-to-b
        from-black
        to-purple-950
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-purple-500/50
        hover:shadow-2xl
        hover:-translate-y-2
        cursor-pointer
      "
    >

      <Link to={`/product/${id}`}>

        <img
          src={image}
          alt={title}
          className="
            h-52
            w-full
            object-contain
            mb-4
            transition-transform
            duration-300
            hover:scale-110
          "
        />

        <h2 className="text-xl font-bold mb-3 line-clamp-2 text-white">
          {title}
        </h2>

        <p className="text-2xl font-bold text-purple-400 mb-3">
          ₹{price}
        </p>

        {rating && (
          <div className="flex items-center gap-2 mb-4">

            <span className="text-yellow-400 text-lg">
              ⭐
            </span>

            <p className="text-white">
              {rating.rate} ({rating.count} reviews)
            </p>

          </div>
        )}

        <button
          className="
            bg-purple-700
            hover:bg-purple-800
            hover:scale-105
            active:scale-95
            transition-all
            duration-300
            text-white
            px-6
            py-3
            rounded-xl
            w-full
            font-semibold
            shadow-lg
            hover:shadow-purple-500/50
          "
        >
          View Product
        </button>

      </Link>

    </div>
  )
}

export default ProductCard