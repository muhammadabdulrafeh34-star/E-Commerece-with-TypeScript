import { configureStore } from "@reduxjs/toolkit";
import CartSlice from "../features/cart/cartSlice";
import wishListSlice from "../features/wishList/wishList"

export const store = configureStore({
    reducer:{
        cart: CartSlice.reducer,
        wishList : wishListSlice

    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;