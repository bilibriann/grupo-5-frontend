import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { Product } from "../types/Product"

type CartProduct = Product & {
    cantidad: number
}

type ProductSliceState = {
    productList: CartProduct[]
    total: number
    createAt: number
}

const defaultInitialState: ProductSliceState = {
    productList: [],
    total: 0,
    createAt: new Date().getTime()
}

const initialState = () => {
    const fechaActual = new Date().getTime();
    const duracionCarrito = 60 * 60 * 24

    const estadoCarrito = localStorage.getItem("carrito");

    if (estadoCarrito) {
        const carritoRespaldado = JSON.parse(estadoCarrito) as ProductSliceState;
        const segundosTranscurridosCarrito = (fechaActual - carritoRespaldado.createAt) / 1000;
        if (segundosTranscurridosCarrito < duracionCarrito) {
            return carritoRespaldado;
        }
    }
    return defaultInitialState;
}

export const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        addProduct: (state, action: PayloadAction<Product>) => {
            const newProduct: CartProduct = { ...action.payload, cantidad: 1 }
            
            const existingProduct = state.productList.find(
                (p) => p.id === newProduct.id
            )
            
            if (existingProduct) {
                existingProduct.cantidad++
            } else {
                state.productList.push(newProduct)
            }

            state.total = state.productList.reduce(
                (acc, product) => acc + product.precio * product.cantidad,
                0
            )
            state.createAt = new Date().getTime();
        },
        
        removeProduct: (state, action: PayloadAction<string>) => {
            const productId = action.payload;

            const updatedList = state.productList.filter((product) => {
                if (product.id !== productId) return true
                if (product.cantidad <= 1) return false
                product.cantidad--
                return true
            })

            state.productList = updatedList;
            state.total = updatedList.reduce(
                (acc, product) => acc + product.precio * product.cantidad,
                0
            )
            state.createAt = new Date().getTime();
        },

        emptyProducts: (state) => {
        state.productList = []
        state.total = 0
        },
    },
})

export const { addProduct, removeProduct, emptyProducts } = productSlice.actions
export default productSlice.reducer
export type { CartProduct }
