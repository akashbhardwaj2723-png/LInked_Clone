import { createAsyncThunk } from "@reduxjs/toolkit";
import clientServer from "../../../../utils/clientServer"; 
import { Thasadith } from "next/font/google";


export const  getAllPost = createAsyncThunk("posts/getAllPost",

  async(_,thunkAPI)=>{
    try {
      const responce = await clientServer.get("/posts");
      return thunkAPI.fulfillWithValue(responce.data);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.responce.data)
    }
  }
) 


export const createPost = createAsyncThunk(
  "post/createPost",
  async(userData , thunkAPI)=>{
    const {file , body} = userData;
    try {
      const formData = new FormData();
      formData.append("token" , localStorage.getItem('token'));
      formData.append("body" , body);
      formData.append ("media" , file);
      const responce = await clientServer.post("/post" ,formData,{
        headers:{
          'content-Type':'multipart/form-data'
        }
      } )
      
      if(responce.status == 200){
        return thunkAPI.fulfillWithValue("Post Created Successfully")
      }else{
        return thunkAPI.rejectWithValue("Post Not Uplode Error Occure")
      }
      
    } catch (err) {
      return thunkAPI.rejectWithValue(err.responce.data) 
    }  
  }
)


export const deletePost = createAsyncThunk(
  "post/deletePost",
  async(post_id , thunkAPI)=>{
    try {
      const responce = await clientServer.delete("/delete_post",{
        data:{
          token:localStorage.getItem("token"),
          post_id:post_id.post_id,
        }
      })
      // console.log(responce.data);
      
      return thunkAPI.fulfillWithValue(responce.data);

    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
)


export const incrementLike = createAsyncThunk(
  "post/incrementLike",

  async (post, thunkAPI) => {
    try {
      const responce = await clientServer.post("/increment_post_like", {
        post_id: post.post_id,
        token: localStorage.getItem("token")
      });

      return thunkAPI.fulfillWithValue(responce.data);

    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const getAllComment = createAsyncThunk(
  "post/getAllComment",
  async(postData , thunkAPI)=>{
    try {
      const responce = await clientServer.get("/get_comment",{
        params:{
          post_id:postData.post_id
        }
      })
      return thunkAPI.fulfillWithValue({
        comment:responce.data,
        post_id:postData.post_id
    })
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)
;
export const postComment = createAsyncThunk(
  "post/postComment",
  async(commentData , thunkAPI)=>{
    try {
      console.log({post_id:commentData.post_id,
        body:commentData.body
      });
      
      let responce = await clientServer.post("/comment",{
        token:localStorage.getItem("token"),
        post_id:commentData.post_id,
        commentText : commentData.body
      })
      return thunkAPI.fulfillWithValue(responce.data);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)