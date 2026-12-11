import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Order } from "../types/Product.type";

const initialState = {
    order: [] as Order[],
}

const orderSlice = createSlice({
    name: "order",
    initialState: initialState,
    reducers: {
        addOrder: (state, action: PayloadAction<Order>) => {
            state.order.push(action.payload)
        }
    }})

export const {addOrder} = orderSlice.actions;
export default orderSlice.reducer;