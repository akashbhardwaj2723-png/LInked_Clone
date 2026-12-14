import { createAsyncThunk } from "@reduxjs/toolkit";
import clientServer from "../../../../utils/clientServer";
import { connection } from "next/server";
// Login User
export const loginUser = createAsyncThunk(
  "user/login",
  async (user, thunkAPI) => {
    try {
      const response = await clientServer.post("/login", {
        email: user.email,
        password: user.password,
      });

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      } else {
        return thunkAPI.rejectWithValue({
          message: "Token Not Provided",
        });
      }

      return response.data.token;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Login Failed" },
      );
    }
  },
);

// Register User
export const registerUser = createAsyncThunk(
  "user/register",
  async (user, thunkAPI) => {
    try {
      const response = await clientServer.post("/register", {
        name: user.name,
        userName: user.userName,
        email: user.email,
        password: user.password,
      });

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Registration Failed" },
      );
    }
  },
);

export const getAboutUser = createAsyncThunk(
  "user/getAboutusers",
  async (user, thunkAPI) => {
    try {
      const response = await clientServer.get("/get_user_and_profile", {
        params: {
          token: user.token,
        },
      });

      return thunkAPI.fulfillWithValue(response.data);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Profile Fetch Failed" },
      );
    }
  },
);

export const getAllUsers = createAsyncThunk(
  "user/getAllUsers",
  async (_, thunkAPI) => {
    try {
      const response = await clientServer.get("/user/get_all_users");

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Users Fetch Failed" },
      );
    }
  },
);

export const sendConnectionRequest = createAsyncThunk(
  "user/sendConnectionRequest",
  async (user, thunkAPI) => {
    try {
      const response = await clientServer.post(
        "/user/send_connection_request",
        {
          token: user.token,
          connectionId: user.user_id,
        },
      )
     thunkAPI.dispatch(getConnectionRequest({token:user.token}))
      return thunkAPI.fulfillWithValue(response.data);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Connect Request Fail !" },
      );
    }
  },
);

export const getConnectionRequest = createAsyncThunk(
  "user/getConnectionRequest",
  async (user, thunkAPI) => {
    try {
      const response = await clientServer.get(
        "/user/getConnectionRequest",
        {
          params: {
            token: user.token,
          },
        }
      );

      console.log("Connection API Response:", response.data);

      return response.data;

    } catch (err) {
      console.log("Connection API Error:", err.response?.data || err.message);

      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Failed Get Connection Request",
        }
      );
    }
  }
);


export const getMayConnectionRequest = createAsyncThunk(
  "user/getMayConnectionRequest",
  async (user, thunkAPI) => {
    try {
      const response = await clientServer.get("/user/user_connection_request", {
        params: {
          token: user.token,
        },
      });
      return thunkAPI.fulfillWithValue(response.data);
    } catch (err) {
      err.response?.data || { message: "Not Find May Connection Request" };
    }
  },
);


export const acceptConnectionRequest = createAsyncThunk(
  "user/acceptConnectionRequest",
  async(user,  thunkAPI)=>{
    try {
      
    
    const response = await clientServer.post("/user/accept_connection_request",{
      token:user.token,
      requestId:user.connectionId,
       action_type:user.action
    })
    thunkAPI.dispatch(getMayConnectionRequest({token:user.token}));
    thunkAPI.dispatch(getMayConnectionRequest({token:user.token}))
    return thunkAPI.fulfillWithValue(response.data);
  }
   catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || {message:"Accept Connection Request Fail !"})
    }
})