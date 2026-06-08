import { ContactStateProps, UserCallbackUserType } from "@/types/contact";
import { createSlice } from "@reduxjs/toolkit";

const initialState: ContactStateProps = {
  personalUsers: [],
  organizationUsers: [],
  personalSelectedUser: {},
  organizationSelectedUser: {},
  tempId: 0,
  editRow: {},
  data: [],
};

const ContactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    setPersonalUsers(state, action) {
      state.personalUsers = action.payload;
    },
    setOrganizationUsers(state, action) {
      state.organizationUsers = action.payload;
    },
    setEditData(state, action) {
      state.personalUsers = state.personalUsers.map((item) => (item.id === state.tempId ? action.payload : item));
      state.organizationUsers = state.organizationUsers.map((item) =>
        item.id === state.tempId ? action.payload : item
      );
    },
    setPersonalSelectedUser(state, action) {
      state.personalSelectedUser = action.payload;
    },
    setOrganizationSelectedUser(state, action) {
      state.organizationSelectedUser = action.payload;
    },
    setTempId(state, action) {
      state.tempId = action.payload;
    },
    createUser(state, action) {
      const userTemp: UserCallbackUserType = {
        id: Math.max(state.personalUsers.length, state.organizationUsers.length) + 1,
        avatar: action.payload.defaultUser,
        name: action.payload.data?.name,
        surname: action.payload.data.surname,
        email: action.payload.data.email,
        age: action.payload.data?.age,
        mobile: action.payload.data.mobile,
      };
      state.personalUsers = [...state.personalUsers, userTemp];
    },
    editUser(state, action) {
      const userTemp: UserCallbackUserType = {
        id: Math.max(state.personalUsers.length, state.organizationUsers.length) + 1,
        avatar: action.payload.imgUrl,
        name: action.payload.data.name,
        surname: action.payload.data.surname,
        email: action.payload.data.email,
        age: action.payload.data.age,
        mobile: action.payload.data.mobile,
      };
      state.personalUsers = [...state.personalUsers, userTemp];
    },
    deletedUser(state, action) {
      const { userId, tabType } = action.payload;
      if (tabType === "personal") {
        state.personalUsers = state.personalUsers.filter((data) => data.id !== userId);
        state.personalSelectedUser = state.personalUsers.length > 0 ? state.personalUsers[0] : {};
      } else if (tabType === "organization") {
        state.organizationUsers = state.organizationUsers.filter((data) => data.id !== userId);
        state.organizationSelectedUser = state.organizationUsers.length > 0 ? state.organizationUsers[0] : {};
      }
    },
    setEditRow: (state, action) => {
      state.editRow = action.payload;
    },
  },
});

export const {
  setPersonalUsers,
  setOrganizationUsers,
  setEditData,
  setPersonalSelectedUser,
  setOrganizationSelectedUser,
  setTempId,
  createUser,
  editUser,
  deletedUser,
  setEditRow,
} = ContactSlice.actions;

export default ContactSlice.reducer;
