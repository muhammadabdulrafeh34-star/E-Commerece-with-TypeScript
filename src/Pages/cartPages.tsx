import { useAppSelector } from "../hooks/reduxHooks";
import { Trash2, ShoppingBag, Minus, Plus } from "lucide-react";
import {
  IncreaseQty,
  DecreaseQty,
  removeFromCart,
  clearCart
} from "../features/cart/cartSlice";
import { useAppDispatch } from "../hooks/reduxHooks";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const cartItems = useAppSelector((state) => state.cart.cartItems);
  // console.log("CartPage component rendered with cartItems:", cartItems);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <ShoppingBag size={70} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">
          Your Cart is Empty
        </h2>
        <p className="text-gray-500 mt-2">
          Add some products to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Shopping Cart
        </h1>

        <p className="text-gray-500 mb-8">
          You have {cartItems.length} products in your cart.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Products */}
          <div className="lg:col-span-2 space-y-5">

            {cartItems.map((item) => (
              // console.log("Rendering cart item:", item),
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-5 items-center"
              >
                 <img
src={item.thumbnail.replace(
  'https://cdn.dummyjson.com',
  '/images'
)}    
                  className="w-28 h-28 object-contain rounded-xl bg-gray-50"
                />

                <div className="flex-1 text-center sm:text-left">
                  <h2 className="font-semibold text-lg text-gray-800">
                    {item.title}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Price: ${item.price}
                  </p>

                  <div className="flex items-center justify-center sm:justify-start gap-3 mt-4">
                    <button onClick={() => dispatch(DecreaseQty(item.id))}
                     className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
                      <Minus size={16} />
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                     onClick={() => dispatch(IncreaseQty(item.id))}
                     className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="text-center sm:text-right">
                  <p className="font-bold text-xl text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button 
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="mt-4 text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
              
          </div>
          <div className="flex flex-col gap-5">
            <button
              onClick={() => dispatch(clearCart())}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
            >
              Clear Cart
            </button>
            </div>
          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-fit">

            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between text-gray-600 mb-4">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-600 mb-4">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>

            <div className="border-t pt-5 mt-5 flex justify-between">
              <span className="font-bold text-lg">Total</span>
              <span className="font-bold text-xl text-indigo-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-7 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Proceed to Checkout
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;