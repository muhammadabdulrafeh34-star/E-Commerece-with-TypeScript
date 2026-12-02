    import { createSlice } from "@reduxjs/toolkit";
    import type { PayloadAction } from "@reduxjs/toolkit";
    import type { Product } from "../../../types/Product.type";


    interface WishListState {
        wishListItems: Product[];
    }

    const initialState: WishListState = {
        wishListItems: []
    };

    const WishListSlice = createSlice({
        name: "wishList",
        initialState,
        reducers: {
            AddToWishList: (state, action: PayloadAction<Product>) => {
                const product = action.payload;
                const existingValue = state.wishListItems.findIndex((item) => item.id === product.id);

                if (existingValue === -1) {
                    state.wishListItems.push(product);
                }
            },
            removeFromWishList : (state, action: PayloadAction<number>) => {
                const id = action.payload;
                state.wishListItems = state.wishListItems.filter((item) => item.id !== id)
            },
            clearWishList : (state) => {
                state.wishListItems = []
            }
        }
    });

    export const { AddToWishList, removeFromWishList, clearWishList } = WishListSlice.actions;
    export default WishListSlice.reducer;