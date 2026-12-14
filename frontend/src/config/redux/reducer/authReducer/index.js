import { createSlice } from "@reduxjs/toolkit";

import { getAboutUser, getAllUsers, getConnectionRequest, getMayConnectionRequest, loginUser, registerUser } from "../../action/authAction";

const initialState = {
  user: [],
  all_users : [], 
  isError: false,
  isSuccess: false,
  isLoading: false,
  loggedIn: false,
  isTokenThere:false,
  message: "",
  profileFatched: false,
  all_proifile_fatched:false,
  connections: [],
  connectionsRequest: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    reset: () => initialState,
    handleLogedInUser: (state) => {
      state.message = "hello";
    },
    emptyMessage :(state)=>{
      state.message = ""
    },
    setIsTokenThere:(state)=>{
      state.isTokenThere = true
    },
    setIsTokenNotThere:(state)=>{
      state.isTokenThere = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.message = "knocking a Door......";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.loggedIn = true;
        state.message = "Login Successfull";
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.message = "registring You";
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
        state.loggedIn = true;
        state.message = {
          message: "Register SuccessFull || please login",
        };
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getAboutUser.pending, (state) => {
        state.isLoading = true;
        state.message = "Fetching profile...";
      })

      .addCase(getAboutUser.fulfilled, (state, action) => {
       
        state.isLoading = false;
        state.isError = false;
        state.profileFatched = true;
        state.user = action.payload.profile;
      })

      .addCase(getAboutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getAllUsers.pending,(state,action)=>{
        state.isLoading = true;
        state.message = "Fatching All Users:"
      })
      .addCase(getAllUsers.fulfilled,(state,action)=>{
   
        state.isLoading= false;
        state.isError = false;
        state.isSuccess = true;
         state.all_proifile_fatched =true; 
        state.message  = "Get All Users"
        state.all_users = action.payload.profile
      })
      .addCase(getAllUsers.rejected,(state , action)=>{
    
        state.isError = true;
        state.isLoading = false; 
       
        state.message = action.payload;
     
      })
      .addCase(getConnectionRequest.fulfilled,(state , action)=>{
        state.connections = action.payload
      })
      .addCase(getConnectionRequest.rejected,(state , action)=>{
        state.message = action.payload;
      })
      .addCase(getMayConnectionRequest.fulfilled,(state , action)=>{
        state.connectionsRequest = action.payload;
      })
      .addCase(getMayConnectionRequest.rejected,(state , action)=>{
        state.message = action.payload;
      })
  },
});

export const {
  reset,
  handleLogedInUser,
  emptyMessage,
  setIsTokenThere,
  setIsTokenNotThere,
} = authSlice.actions;

export default authSlice.reducer;
