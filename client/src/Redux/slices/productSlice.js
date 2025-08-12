import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
};


const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      // The payload will be the product object you want to add
      const newProduct = action.payload;
      
      // Add the new product to the cartItems array
      state.cartItems.push(newProduct);
    },
    // You can add more reducers here for removing items,
    // updating quantities, clearing the cart, etc.
    removeFromCart: (state, action) => {
      const productIdToRemove = action.payload;
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== productIdToRemove
      );
    },
  },
});

// Export the actions
export const { addToCart, removeFromCart } = productSlice.actions;



// Export the reducer
export default productSlice.reducer;