import { configureStore } from "@reduxjs/toolkit";
import BookmarkSlice from "./reducers/BookmarkSlice";
import CalendarSlice from "./reducers/CalendarSlice";
import CartSlice from "./reducers/CartSlice";
import ChatSlice from "./reducers/ChatSlice";
import ContactReducer from "./reducers/ContactSlice";
import FilterSlice from "./reducers/FilterSlice";
import MailBoxSlice from "./reducers/MailBoxSlice";
import ProductDashboardSlice from "./reducers/ProductDashSlice";
import ProductSlice from "./reducers/ProductSlice";
import TaskSlice from "./reducers/TaskSlice";
import ToDoSlice from "./reducers/ToDoSlice";
import WishList from "./reducers/WishList";
import layoutReducer from "./reducers/layouts/layoutSlice";
import ThemeCustomizerSlice from "./reducers/layouts/themeCustomizerSlice";

export const store = configureStore({
  reducer: {
    layout: layoutReducer,
    themeCustomizer: ThemeCustomizerSlice,
    filterData: FilterSlice,
    product: ProductSlice,
    cartData: CartSlice,
    wishlist: WishList,
    mailBox: MailBoxSlice,
    chat: ChatSlice,
    bookmark: BookmarkSlice,
    contact: ContactReducer,
    task: TaskSlice,
    calendar: CalendarSlice,
    todo: ToDoSlice,
    productDashboard: ProductDashboardSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
