import { useContext, useState } from "react"
import { CartContext } from "../context/CartContext"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

function Checkout() {

  const { cart, clearCart } = useContext(CartContext)
  const navigate = useNavigate()

  const [paymentMode, setPaymentMode] = useState("")
  const [upiOption, setUpiOption] = useState("")
  const [step, setStep] = useState(1)

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: ""
  })

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  function handleAddressChange(e) {
    setAddress({ ...address, [e.target.name]: e.target.value })
  }

  function handleAddressSubmit() {

    if (
      !address.fullName ||
      !address.phone ||
      !address.house ||
      !address.street ||
      !address.city ||
      !address.state ||
      !address.pincode
    ) {
      toast.error("Please fill all address fields ❌")
      return
    }

    if (address.phone.length !== 10) {
      toast.error("Please enter valid 10 digit phone number ❌")
      return
    }

    if (address.pincode.length !== 6) {
      toast.error("Please enter valid 6 digit pincode ❌")
      return
    }

    toast.success("Address Saved ✅")
    setStep(2)
  }

  function placeOrder() {

    if (!paymentMode) {
      toast.error("Please select a payment method ❌")
      return
    }

    if (paymentMode === "upi" && !upiOption) {
      toast.error("Please select GPay or PhonePe ❌")
      return
    }

    const newOrder = {
      id: Date.now(),
      items: cart,
      total: totalPrice,
      address: address,
      paymentMode: paymentMode === "cod"
        ? "Cash on Delivery"
        : upiOption === "gpay"
        ? "Google Pay"
        : "PhonePe",
      date: new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }),
      status: "ordered"
    }

    const existingOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    )

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, newOrder])
    )

    toast.success("Order Placed Successfully 🎉")
    clearCart()
    navigate("/orders")
  }

  return (
    <div className="p-10 max-w-2xl mx-auto">

      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      {/* Step Indicator */}
      <div className="flex items-center gap-4 mb-10">

        <div className={`flex items-center gap-2 ${
          step >= 1 ? "text-green-600" : "text-gray-400"
        }`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
            step >= 1 ? "bg-green-600 text-white" : "bg-gray-200"
          }`}>
            1
          </div>
          <p className="font-bold">Address</p>
        </div>

        <div className={`flex-1 h-1 rounded ${
          step >= 2 ? "bg-green-600" : "bg-gray-200"
        }`} />

        <div className={`flex items-center gap-2 ${
          step >= 2 ? "text-green-600" : "text-gray-400"
        }`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
            step >= 2 ? "bg-green-600 text-white" : "bg-gray-200"
          }`}>
            2
          </div>
          <p className="font-bold">Payment</p>
        </div>

      </div>

      {/* STEP 1 — Address Form */}
      {step === 1 && (

        <div className="border rounded-xl p-6 shadow-lg mb-8">

          <h2 className="text-2xl font-bold mb-6">
            📍 Delivery Address
          </h2>

          <div className="flex flex-col gap-4">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={address.fullName}
              onChange={handleAddressChange}
              className="border p-3 rounded-lg w-full text-black"
            />

            <input
              type="number"
              name="phone"
              placeholder="Phone Number (10 digits)"
              value={address.phone}
              onChange={handleAddressChange}
              className="border p-3 rounded-lg w-full text-black"
            />

            <input
              type="text"
              name="house"
              placeholder="House / Flat / Apartment No"
              value={address.house}
              onChange={handleAddressChange}
              className="border p-3 rounded-lg w-full text-black"
            />

            <input
              type="text"
              name="street"
              placeholder="Street / Area / Locality"
              value={address.street}
              onChange={handleAddressChange}
              className="border p-3 rounded-lg w-full text-black"
            />

            <div className="flex gap-4">

              <input
                type="text"
                name="city"
                placeholder="City"
                value={address.city}
                onChange={handleAddressChange}
                className="border p-3 rounded-lg w-full text-black"
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={address.state}
                onChange={handleAddressChange}
                className="border p-3 rounded-lg w-full text-black"
              />

            </div>

            <input
              type="number"
              name="pincode"
              placeholder="Pincode (6 digits)"
              value={address.pincode}
              onChange={handleAddressChange}
              className="border p-3 rounded-lg w-full text-black"
            />

          </div>

          <button
            onClick={handleAddressSubmit}
            className="bg-black text-white px-8 py-4 rounded-xl text-xl font-bold w-full mt-6"
          >
            Continue to Payment →
          </button>

        </div>
      )}

      {/* STEP 2 — Payment */}
      {step === 2 && (

        <div>

          {/* Address Summary */}
          <div className="border rounded-xl p-4 shadow mb-6 bg-green-50">

            <div className="flex justify-between items-center">

              <div>
                <p className="font-bold text-green-700 mb-1">
                  📍 Delivering to
                </p>
                <p className="font-bold">{address.fullName}</p>
                <p className="text-gray-600 text-sm">
                  {address.house}, {address.street},
                </p>
                <p className="text-gray-600 text-sm">
                  {address.city}, {address.state} - {address.pincode}
                </p>
                <p className="text-gray-600 text-sm">
                  📞 {address.phone}
                </p>
              </div>

              <button
                onClick={() => setStep(1)}
                className="text-blue-500 text-sm underline"
              >
                Change
              </button>

            </div>

          </div>

          {/* Order Summary */}
          <div className="border rounded-xl p-6 shadow-lg mb-8">

            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

            {cart.map((item) => (
              <div key={item.id} className="flex justify-between mb-3">
                <p>{item.title}</p>
                <p>₹{(item.price * item.quantity).toFixed(2)} × {item.quantity}</p>
              </div>
            ))}

            <hr className="my-4" />

            <h2 className="text-2xl font-bold">
              Total: ₹{totalPrice.toFixed(2)}
            </h2>

          </div>

          {/* Payment Mode */}
          <div className="border rounded-xl p-6 shadow-lg mb-8">

            <h2 className="text-2xl font-bold mb-6">
              Select Payment Method
            </h2>

            {/* UPI Option */}
            <div
              onClick={() => setPaymentMode("upi")}
              className={`border-2 rounded-xl p-4 mb-4 cursor-pointer ${
                paymentMode === "upi"
                  ? "border-blue-500 bg-blue-50 text-black"
                  : "border-gray-300"
              }`}
            >
              <p className="font-bold text-lg">💳 UPI Payment</p>

              {paymentMode === "upi" && (
                <div className="mt-4">

                  <div className="flex gap-4 mb-6">

                    <div
                      onClick={(e) => {
                        e.stopPropagation()
                        setUpiOption("gpay")
                      }}
                      className={`flex items-center gap-2 border-2 rounded-xl px-4 py-3 cursor-pointer ${
                        upiOption === "gpay"
                          ? "border-green-500 bg-green-50"
                          : "border-gray-300"
                      }`}
                    >
                      <span className="text-2xl">G</span>
                      <p className="font-bold">Google Pay</p>
                    </div>

                    <div
                      onClick={(e) => {
                        e.stopPropagation()
                        setUpiOption("phonepe")
                      }}
                      className={`flex items-center gap-2 border-2 rounded-xl px-4 py-3 cursor-pointer ${
                        upiOption === "phonepe"
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-300"
                      }`}
                    >
                      <span className="text-2xl">P</span>
                      <p className="font-bold">PhonePe</p>
                    </div>

                  </div>

                  {/* GPay Scanner */}
                  {upiOption === "gpay" && (
                    <div className="flex flex-col items-center border-2 border-green-500 rounded-xl p-6 bg-green-50">

                      <p className="font-bold text-green-700 text-xl mb-4">
                        Scan with Google Pay
                      </p>

                      <div className="w-64 h-64 border-4 border-green-600 rounded-xl flex items-center justify-center bg-white mb-4">
                        <p className="text-gray-400 text-center text-sm p-4">
                          Add gpay-qr.jpeg to src/assets/ folder
                        </p>
                      </div>

                      <p className="text-green-700 font-bold text-lg">
                        ₹{totalPrice.toFixed(2)}
                      </p>

                      <p className="text-gray-500 text-sm mt-1">
                        UPI ID: nelliarun00@oksbi
                      </p>

                    </div>
                  )}

                  {/* PhonePe Scanner */}
                  {upiOption === "phonepe" && (
                    <div className="flex flex-col items-center border-2 border-purple-500 rounded-xl p-6 bg-purple-50">

                      <p className="font-bold text-purple-700 text-xl mb-4">
                        Scan with PhonePe
                      </p>

                      <div className="w-64 h-64 border-4 border-purple-600 rounded-xl flex items-center justify-center bg-white mb-4">
                        <p className="text-gray-400 text-center text-sm p-4">
                          Add phonepe-qr.jpeg to src/assets/ folder
                        </p>
                      </div>

                      <p className="text-purple-700 font-bold text-lg">
                        ₹{totalPrice.toFixed(2)}
                      </p>

                      <p className="text-gray-500 text-sm mt-1">
                        Name: NELLI ARUN
                      </p>

                    </div>
                  )}

                </div>
              )}

            </div>

            {/* Cash on Delivery */}
            <div
              onClick={() => {
                setPaymentMode("cod")
                setUpiOption("")
              }}
              className={`border-2 rounded-xl p-4 cursor-pointer ${
                paymentMode === "cod"
                  ? "border-green-500 bg-green-50 text-black"
                  : "border-gray-300"
              }`}
            >
              <p className="font-bold text-lg">🚚 Cash on Delivery</p>

              {paymentMode === "cod" && (
                <p className="text-green-700 mt-2">
                  ✅ Pay when your order arrives at your door
                </p>
              )}

            </div>

          </div>

          {/* Place Order Button */}
          <button
            onClick={placeOrder}
            className="bg-green-600 text-white px-8 py-4 rounded-xl text-xl font-bold w-full"
          >
            Place Order 🎉
          </button>

        </div>
      )}

    </div>
  )
}

export default Checkout