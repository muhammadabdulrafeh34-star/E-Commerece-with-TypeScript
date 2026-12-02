import React from 'react'
import {useAppSelector} from "../hooks/reduxHooks"
import { useAppDispatch } from '../hooks/reduxHooks';
import { addToCart } from '../features/cart/CartSlice';

function Cart() {
    const cartItems = useAppSelector((state) => state.cart.cartItems);

  return (
    <div>
      <div className="cart-icon">
  🛒
  {cartItems.length > 0 && (
    <span className="badge">{cartItems.length}</span>
  )}
</div>
    </div>
  )
}

export default Cart
