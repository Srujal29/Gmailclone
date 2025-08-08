import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: {
    open: false,
    user: null,
    emails: [],
    selectedEmail: null,
  },
  reducers: {
    //action
    setOpen: (state, action) => {
      state.open = action.payload;
    },
    setAuthUser: (state, action) => {
      state.user = action.payload;
    },
    setEmails: (state, action) => {
      const filtered = Array.isArray(action.payload)
        ? action.payload.filter((email) => email && email._id)
        : [];

      state.emails = filtered;
    },
    setSelectedEmail:(state,action) => {
        state.selectedEmail = action.payload
    }
  },
});

export const { setOpen, setAuthUser, setEmails,setSelectedEmail } = appSlice.actions;
export default appSlice.reducer;
