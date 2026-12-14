import { createSlice } from "@reduxjs/toolkit";
import { getAllComment, getAllPost } from "../../action/postAction";
import { connection } from "next/server";



const initialState = {
  posts:[],
  comment: [], 
  isError:false,
  postFatched:false,
  isLoading:false,
  loggedIn:false,
  message:"",
  connections:[],
  connectionRequest:[],
  postId:"",
}

const postSlice = createSlice({
  name:"post",
  initialState,
  reducers:{
    reset:()=>initialState,
    resetPostId:(state)=>{
      state.postId=""
    },
  },
extraReducers:(builder)=>{
  builder
  .addCase(getAllPost.pending,(state)=>{
    state.isLoading = true,
    state.message ="fatching all posts..."
  })
  .addCase(getAllPost.fulfilled,(state,action)=>{
    
    state.isError=false,
    state.isLoading=false,
    state.postFatched=true,
    state.posts = action.payload.posts.reverse(),
    state.message="Your Post Fatched"
  })
  .addCase(getAllPost.rejected,(state, action)=>{
    state.isError = true,
    state.isLoading = false,
    state.message = action.payload
  })
  .addCase(getAllComment.fulfilled,(state,action)=>{
    state.postId=action.payload.post_id,
    state.comment = action.payload.comment
  }
  )
}
})

export const {resetPostId} = postSlice.actions;
export default postSlice.reducer;