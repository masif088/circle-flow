import { CartSliceProp, CartType } from "@/types/products";
import { createSlice } from "@reduxjs/toolkit";

const initialState: CartSliceProp = {
  cart: [],
  tax: 5,
};

const CartSlice = createSlice({
  name: "CartSlice",
  initialState,
  reducers: {
    incrementData: (state, action) => {
      const productId = action.payload.item.id;
      state.cart = state.cart.map((item) => {
        if (productId === item.id) {
          return { ...item, total: (item.total || 0) + 1, sum: item.price * ((item.total || 0) + 1) };
        } else {
          return item;
        }
      });
    },

    decrementData: (state, action) => {
      const productId = action.payload;
      state.cart = state.cart
        .filter((item) => {
          if (item.id === productId) {
            const newQuantity = (item.total || 0) - 1;
            return newQuantity > 0;
          }
          return true;
        })
        .map((item) => {
          if (item.id === productId) {
            const newQuantity = (item.total || 0) - 1;
            return { ...item, total: newQuantity, sum: item.price * newQuantity };
          }
          return item;
        });
    },

    removeCartData: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },

    removeAllCartData: (state) => {
      state.cart = [];
    },

    addToCartData: (state, action) => {
      const productId = action.payload.item.id;
      if (state.cart.findIndex((product) => product.id === productId) !== -1) {
        state.cart = state.cart.reduce((cartAcc: CartType[], product) => {
          if (product.id === productId) {
            cartAcc.push({
              ...product,
              total: product.total + action.payload.quantity,
              sum: product.price * (product.total + action.payload.quantity),
            });
          } else {
            cartAcc.push(product);
          }
          return cartAcc;
        }, []);
      } else {
        state.cart = [
          ...state.cart,
          {
            ...action.payload.item,
            total: action.payload.quantity,
            sum: action.payload.item.price * action.payload.item.total,
          },
        ];
      }
    },
  },
});

export const { incrementData, decrementData, removeCartData, addToCartData, removeAllCartData } = CartSlice.actions;
export default CartSlice.reducer;
