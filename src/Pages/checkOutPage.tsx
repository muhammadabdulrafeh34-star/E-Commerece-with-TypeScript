
import { useState, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { addOrder } from '../features/orderSlice';
import { useNavigate } from 'react-router-dom';
import { clearCart } from "../features/cart/cartSlice";


function CheckoutPage() {
  const cartItems = useAppSelector((state) => state.cart.cartItems);

  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    address: '',
  })
  
    const grandTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  
  const isEmpty = Object.values(formData).some((p) => p.trim() === "")
  if(isEmpty === true){
    alert("Please fill all fields before submitting the form.")
    return;
  }else{
    console.log("Form submitted successfully:", formData)
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isEmailValid = emailPattern.test(formData.email)
  if(isEmailValid === false){
    alert("Please enter a valid email address.")
    return;
  }

  const phonePattern = /^\d{11}$/
  const isPhoneValid = phonePattern.test(formData.phone)
  if(isPhoneValid === false){
    alert("Please enter a valid phone number.")
    return;
  }
  
  const order = {
  orderId: Date.now(),
  customer: formData,
  items: cartItems,
  total: grandTotal,
  date: new Date().toISOString()
}

dispatch(addOrder(order as Parameters<typeof addOrder>[0]))
dispatch(clearCart())
navigate("/OrderConfirmation")
}
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Checkout
        </h1>
        <p className="text-gray-500 mb-8">
          Complete your information to place your order.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Customer Information */}
          <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl shadow-sm">

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Customer Information
            </h2>

            <form
            onSubmit={handleSubmit}
            className="space-y-5">

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}

                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email   ress
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@gmail.com"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter phone number"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="Enter country"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    City
                  </label>
                  <input
                  value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    type="text"
                    placeholder="Enter city"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Complete Address
                </label>
                <textarea
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                  rows={4}
                  placeholder="Enter your complete delivery address"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition"
                value="Continue to Order"
              >
                Add Order
              </button>

            </form>
          </div>

          {/* Order Summary */}
<div className="bg-white p-6 sm:p-7 rounded-2xl shadow-sm border border-gray-100 h-fit">
  <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
    <h2 className="text-xl font-bold text-gray-800">
      Order Summary
    </h2>
    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600">
      {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}
    </span>
  </div>

  {/* Cart Items List */}
  <div className="space-y-3 max-h-64 overflow-y-auto pr-1 border-b border-gray-100 pb-5 mb-5">
    {cartItems.map((item) => (
      <div
        key={item.id}
        className="flex items-center justify-between gap-3 bg-gray-50/80 px-3.5 py-2.5 rounded-xl border border-gray-100"
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-800 truncate">
            {item.title}
          </p>
          <span className="text-xs font-medium text-gray-500">
            Qty: {item.quantity} × ${item.price.toFixed(2)}
          </span>
        </div>

        <span className="text-sm font-bold text-gray-900 shrink-0">
          ${(item.price * item.quantity)}
        </span>
      </div>
    ))}
  </div>

  {/* Price Breakdown */}
  <div className="space-y-3 text-sm">
    <div className="flex justify-between text-gray-600">
      <span>Subtotal</span>
      <span className="font-semibold text-gray-800">${
        cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)
      }</span>
    </div>

    <div className="flex justify-between text-gray-600">
      <span>Shipping</span>
      <span className="font-semibold text-green-600">Free</span>
    </div>
  </div>
    


 
  {/* Total */}
  <div className="border-t border-gray-200 mt-5 pt-4 flex items-center justify-between">
    <span className="text-base font-bold text-gray-900">Total</span>
    <span className="text-2xl font-extrabold text-indigo-600">
      ${grandTotal}
    </span>

      </div>
</div>
    </div>
          </div>
        </div>
  )
}

export default CheckoutPage