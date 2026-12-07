import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
    order: [] as unknown[],
}

const orderSlice = createSlice({
    name: "order",
    initialState: initialState,
    reducers: {
        addOrder: (state, action: PayloadAction<unknown>) => {
            state.order.push(action.payload)
        }
    }})

export const {addOrder} = orderSlice.actions;
export default orderSlice.reducer;