import { useNavigate } from "react-router-dom"

function Orders() {

  const navigate = useNavigate()

  const orders = JSON.parse(localStorage.getItem("orders") || "[]").reverse()

  const steps = [
    { key: "ordered",     label: "Order Placed",     icon: "✅" },
    { key: "shipped",     label: "Shipped",           icon: "📦" },
    { key: "outdelivery", label: "Out for Delivery",  icon: "🚚" },
    { key: "arriving",    label: "Arriving Tomorrow", icon: "🏠" },
  ]

  function getStepIndex(status) {
    return steps.findIndex((s) => s.key === status)
  }

  return (
    <div className="p-10 max-w-2xl mx-auto">

      <h1 className="text-4xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (

        <div className="text-center mt-20">
          <p className="text-2xl mb-4">No orders yet 🛒</p>
          <button
            onClick={() => navigate("/")}
            className="bg-black text-white px-6 py-3 rounded-xl"
          >
            Start Shopping
          </button>
        </div>

      ) : (

        orders.map((order) => (

          <div key={order.id} className="border rounded-xl p-6 shadow-lg mb-8">

            {/* Order Header */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-gray-500 text-sm">Order placed</p>
                <p className="font-bold">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">Total</p>
                <p className="font-bold">₹{order.total.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">Payment</p>
                <p className="font-bold">{order.paymentMode}</p>
              </div>
            </div>

            <hr className="mb-6" />

            {/* Tracking Steps */}
            <div className="mb-6">

              <p className="font-bold text-lg mb-4">Arriving Tomorrow</p>

              <div className="relative">

                {steps.map((step, index) => {

                  const currentIndex = getStepIndex(order.status)
                  const isDone = index <= currentIndex

                  return (
                    <div key={step.key} className="flex items-start gap-4 mb-4">

                      {/* Circle + Line */}
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          isDone ? "bg-teal-500 text-white" : "bg-gray-200 text-gray-400"
                        }`}>
                          {isDone ? "✓" : index + 1}
                        </div>
                        {index < steps.length - 1 && (
                          <div className={`w-1 h-8 ${isDone ? "bg-teal-500" : "bg-gray-200"}`} />
                        )}
                      </div>

                      {/* Step Info */}
                      <div className="pt-1">
                        <p className={`font-bold ${isDone ? "text-black" : "text-gray-400"}`}>
                          {step.icon} {step.label}
                        </p>
                        {isDone && index === currentIndex && (
                          <p className="text-gray-500 text-sm mt-1">
                            {order.date}
                          </p>
                        )}
                      </div>

                    </div>
                  )
                })}

              </div>
            </div>

            <hr className="mb-4" />

            {/* Order Items */}
            <h3 className="font-bold text-lg mb-3">Items Ordered</h3>

            {order.items.map((item) => (
              <div key={item.id} className="flex gap-4 items-center mb-4">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-contain border rounded-lg"
                />

                <div className="flex-1">
                  <p className="font-bold text-sm">{item.title}</p>
                  <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                  <p className="text-sm">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>

              </div>
            ))}

          </div>
        ))
      )}

    </div>
  )
}

export default Orders