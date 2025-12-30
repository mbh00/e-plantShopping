import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: {},
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const product = action.payload
      const existing = state.items[product.id]
      if (existing) {
        existing.quantity += 1
      } else {
        state.items[product.id] = { ...product, quantity: 1 }
      }
    },
    increment: (state, action) => {
      const id = action.payload
      if (state.items[id]) {
        state.items[id].quantity += 1
      }
    },
    decrement: (state, action) => {
      const id = action.payload
      const entry = state.items[id]
      if (!entry) return
      if (entry.quantity > 1) {
        entry.quantity -= 1
      } else {
        delete state.items[id]
      }
    },
    removeItem: (state, action) => {
      delete state.items[action.payload]
    },
    clearCart: (state) => {
      state.items = {}
    },
  },
})

export const { addItem, increment, decrement, removeItem, clearCart } = cartSlice.actions

export const selectCartItems = (state) => Object.values(state.cart.items)
export const selectCartCount = (state) => selectCartItems(state).reduce((sum, item) => sum + item.quantity, 0)
export const selectCartTotal = (state) => selectCartItems(state).reduce((sum, item) => sum + item.price * item.quantity, 0)

export default cartSlice.reducer
