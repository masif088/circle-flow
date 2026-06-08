import { WishListProps } from "@/types/ecommerceType";
import { createSlice } from "@reduxjs/toolkit";

const initialState: WishListProps = {
  wishlist: [],
};

const WishList = createSlice({
  name: "WishList",
  initialState,
  reducers: {
    addInWishList: (state, action) => {
      const product = action.payload;
      const existingProduct = state.wishlist.find((item) => item.id === product.id);
      if (!existingProduct) {
        state.wishlist.push({ ...product, wishlist: true });
      }
    },

    removeFromWishList: (state, action) => {
      state.wishlist = state.wishlist.filter((item) => item.id !== action.payload);
    },

    toggleWishList: (state, action) => {
      const product = action.payload;
      const existingIndex = state.wishlist.findIndex((item) => item.id === product.id);

      if (existingIndex === -1) {
        state.wishlist.push(product);
      } else {
        state.wishlist.splice(existingIndex, 1);
      }
    },
  },
});

export const { addInWishList, removeFromWishList, toggleWishList } = WishList.actions;
export default WishList.reducer;
