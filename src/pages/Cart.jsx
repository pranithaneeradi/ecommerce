import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function Cart() {

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
  } = useContext(CartContext)

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )

  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        Cart Page
      </h1>

      <h2 className="text-2xl font-bold mb-4">
        Total: ₹{totalPrice.toFixed(2)}
      </h2>

      <Link to="/checkout">
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg mb-6">
          Proceed to Checkout
        </button>
      </Link>

      {cart.map((item) => (
        <div
          key={item.id}
          className="border p-4 mb-4 rounded-lg flex gap-6 items-center"
        >

          <img
            src={item.image}
            alt={item.title}
            className="w-32 h-32 object-contain"
          />

          <div className="flex-1">

            <h2 className="font-bold mb-2">
              {item.title}
            </h2>

            <p className="mb-3">
              ₹{item.price}
            </p>

            <div className="flex gap-4 items-center mb-4">

              <button
                onClick={() => decreaseQuantity(item.id)}
                className="bg-gray-300 px-3 py-1 rounded-lg"
              >
                -
              </button>

              <p className="font-bold">
                {item.quantity}
              </p>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="bg-gray-300 px-3 py-1 rounded-lg"
              >
                +
              </button>

            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Remove
            </button>

          </div>

        </div>
      ))}

    </div>
  )
}

export default Cart