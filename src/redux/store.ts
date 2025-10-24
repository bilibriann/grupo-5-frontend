import { configureStore } from "@reduxjs/toolkit"
import productSlice from "./productSlice";

const store = configureStore({
    reducer : {
        products: productSlice,
    }
})

export type RootType = ReturnType<typeof store.getState>
export { store }