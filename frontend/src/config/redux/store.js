import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducer/authReducer"
import postReucer from "./reducer/postReducer"
export const store = configureStore({
  reducer:{
    auth:authReducer,
    posts:postReucer,
  },
})