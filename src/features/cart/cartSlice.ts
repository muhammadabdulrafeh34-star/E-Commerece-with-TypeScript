import type { CartItem } from "../../types/Product.type";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../types/Product.type";


const initialState = {
    cartItems: [] as CartItem[]
}

const CartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            const product = action.payload;
            const existingItem = state.cartItems.findIndex((item) => item.id === product.id);

            if (existingItem >= 0) {
                state.cartItems[existingItem].quantity += 1;
            } else {
                state.cartItems.push({ ...product, quantity: 1 });
            }
        },
        removeFromCart: (state, action : PayloadAction<number>) => {
         const id = action.payload;
        state.cartItems = state.cartItems.filter((item) => item.id !== id)   
        },
        clearCart: (state) => {
           state.cartItems = []
        },
         // Increase Item..
        IncreaseQty: (state, action) => {
            // check item id
            const id = action.payload
            // check existing item..
            const existingItems = state.cartItems.findIndex((item) => item.id === id)
            if (existingItems >= 0) {
                state.cartItems[existingItems].quantity += 1;
            }
        },
        // decrease item...
        DecreaseQty: (state, action) => {
            const id = action.payload
            const existingItems = state.cartItems.findIndex((item) => item.id === id)
            if (existingItems >= 0) {
                state.cartItems[existingItems].quantity -= 1;
                if (state.cartItems[existingItems].quantity === 0) {
                    state.cartItems.splice(existingItems, 1)
        }
         }
        },
        // remove item from cart
        removeItem: (state, action) => {
            const id = action.payload
                state.cartItems = state.cartItems.filter((item) => item.id !== id)
        },
        //  cart Total
        CartTotal: (state) => {
            state.cartItems = []
        }
    },
})
export const {addToCart, removeFromCart, clearCart, IncreaseQty, DecreaseQty, removeItem, CartTotal} = CartSlice.actions;
export default CartSlice;