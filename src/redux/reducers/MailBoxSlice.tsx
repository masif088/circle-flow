import { InboxEmailData, TrashEmailData } from "@/data/MailBox";
import { InitialStateType } from "@/types/mailBox";
import { createSlice } from "@reduxjs/toolkit";

const initialState: InitialStateType = {
  modal: false,
  composeEmail: false,
  faIcon: false,
  page: false,
  isOpenEmail: false,
  inboxEmail: InboxEmailData,
  emailValidation: false,
  filterWord: "important",
  openEmail: undefined,
  TrashEmail: TrashEmailData,
};

const MailBoxSlice = createSlice({
  name: "MailBox",
  initialState,
  reducers: {
    setModal: (state, action) => {
      state.modal = action.payload;
    },
    setFilterWord: (state, action) => {
      state.filterWord = action.payload;
    },
    setOpenEmail: (state, action) => {
      state.openEmail = action.payload;
    },
    setComposeEmail: (state, action) => {
      state.composeEmail = action.payload;
    },
    handleEnvelope: (state, action) => {
      state.faIcon = action.payload;
    },
    handleInterview: (state, action) => {
      state.isOpenEmail = action.payload;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    removeItems: (state, action) => {
      const id = action.payload;
      const trashIndex = state.TrashEmail.findIndex((data) => data.id === id);
      if (trashIndex !== -1) {
        state.TrashEmail.splice(trashIndex, 1);
        return;
      }
      const inboxIndex = state.inboxEmail.findIndex((data) => data.id === id);
      if (inboxIndex !== -1) {
        const removedItem = state.inboxEmail[inboxIndex];
        state.TrashEmail.push(removedItem);
        state.inboxEmail.splice(inboxIndex, 1);
      }
    },

    addToFavorites: (state, action) => {
      if (action.payload.star === false) {
        state.inboxEmail = state.inboxEmail.map((item) =>
          item.id === action.payload.id ? { ...item, star: true } : item
        );
      } else {
        state.inboxEmail = state.inboxEmail.map((item) =>
          item.id === action.payload.id ? { ...item, star: false } : item
        );
      }
    },
    removeFromFavorite: (state, action) => {
      state.inboxEmail = state.inboxEmail.map((data) =>
        data.id === action.payload.id ? { ...data, star: false } : data
      );
    },
    setEmailValidation: (state, action) => {
      state.emailValidation = action.payload;
    },
    addNewEmail: (state, action) => {
      const emailTemp = {
        id: state.inboxEmail.length + 1,
        star: false,
        image: "dashboard-11/user/4.jpg",
        color: "primary",
        name: action.payload.userEmail,
        message: action.payload.subject,
        subMessage: "craft beer labore wes anderson cred nesciunt sapiente ea proident...",
        time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }),
        filterId: "important",
      };
      state.inboxEmail = [emailTemp, ...state.inboxEmail];
    },
  },
});

export const {
  setModal,
  setFilterWord,
  setOpenEmail,
  setComposeEmail,
  setPage,
  handleEnvelope,
  handleInterview,
  removeItems,
  addToFavorites,
  removeFromFavorite,
  setEmailValidation,
  addNewEmail,
} = MailBoxSlice.actions;

export default MailBoxSlice.reducer;
