import { ProductsList } from "@/data/dashboard/Pos";
import { ProductDashboardState } from "@/types/dashboard";
import { createSlice } from "@reduxjs/toolkit";

const initialState: ProductDashboardState = {
  products: ProductsList,
  cart: [],
};

const ProductDashboardSlice = createSlice({
  name: "ProductDashboardSlice",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cart.find((p) => p.id === item.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push(item);
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((p) => p.id !== action.payload);
    },
    incrementQuantity: (state, action) => {
      const cartPro = state.cart.find((p) => p.id === action.payload);
      const product = state.products.find((p) => p.id === action.payload);
      if (cartPro) {
        cartPro.quantity += 1;
      }
      if (product) {
        product.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const cartPro = state.cart.find((p) => p.id === action.payload);
      const product = state.products.find((p) => p.id === action.payload);

      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }

      if (cartPro) {
        if (cartPro.quantity > 1) {
          cartPro.quantity -= 1;
        } else {
          state.cart = state.cart.filter((p) => p.id !== action.payload);
        }
      }
    },

    emptyCart: (state) => {
      state.cart = [];
    },
  },
});

export const { addToCart, removeFromCart, incrementQuantity, decrementQuantity, emptyCart } =
  ProductDashboardSlice.actions;

export default ProductDashboardSlice.reducer;
