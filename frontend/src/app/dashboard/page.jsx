"use client";

import { getAboutUser, getAllUsers } from "@/config/redux/action/authAction";
import { setIsTokenThere } from "@/config/redux/reducer/authReducer";
import { createPost, deletePost, getAllComment, getAllPost, incrementLike, postComment } from "@/config/redux/action/postAction";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UserLayout } from "@/layout/userLayout/page";
import DashboardLayout from "../dashBoardLauout/page";
import style from "./index.module.css";
import { Base_url } from "@/utils/clientServer";
import { resetPostId } from "@/config/redux/reducer/postReducer";



export default function Dashboard() {
  const [postContent, setPostContant] = useState("");
  const [fileContent, setFileContent] = useState();
  const [likedPosts, setLikedPosts] = useState([]);
  const [commentText, setCommentText] = useState("")

  const dispatch = useDispatch();



  const authState = useSelector((state) => state.auth);
  const postState = useSelector((state) => state.posts);


  // console.log("Complete Post State:", postState);
  // console.log("Posts Array:", postState?.posts);


  const handleUplode = async () => {
    await dispatch(createPost({ file: fileContent, body: postContent }))
    setPostContant("")
    setFileContent(null);
    dispatch(getAllPost())
  }
  const handleShare = async (post) => {
    const shareUrl = window.location.href;

    const shareData = {
      title: `${post.userId?.name}'s Post`,
      text: post.body,
      url: shareUrl
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(
          `${post.body}\n${shareUrl}`
        );

        alert("Post link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.log("Share Error:", error);
      }
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    // console.log("token ", token);

    if (token) {
      dispatch(setIsTokenThere());
    }
  }, [dispatch]);

  //  console.log("USER:", authState.user);
  // console.log("USER ID:", authState.user?.userId?._id);
  // console.log("PICTURE:", authState.user?.userId?.profilePicture);
  // console.log("TOKEN STATUS:", authState.isTokenThere);
  useEffect(() => {
    if (authState.isTokenThere) {
      dispatch(getAllPost());

      const token = localStorage.getItem("token");

      dispatch(getAboutUser({ token }))
        .unwrap()
        .then((data) => {
          console.log("PROFILE DATA:", data);
        })


        .catch((err) => {
          console.log("PROFILE ERROR:", err);
        });
    }
    // console.log("PROFILE USER:", authState.user?.userId);
    // console.log("PROFILE PICTURE:", authState.user?.userId?.profilePicture);

    if (!authState.all_proifile_fatched) {
      dispatch(getAllUsers());
    }
  }, [authState.isTokenThere, dispatch]);
  return (
    <UserLayout>
      <DashboardLayout>
        <div className={style.scrollComponent}>
          <div className={style.createPostContainer}>


            {authState.user?.userId?.profilePicture && (
              <img style={{ width: "150px" }}
                src={`${Base_url}/uplodes/${authState.user.userId.profilePicture === "default.jpg"
                  ? "userPlaceholder.jpg"
                  : authState.user.userId.profilePicture
                  }`}
                alt="Profile"
              />
            )}
            <textarea name="" id="" className={style.textarea}
              onChange={(e) => setPostContant(e.target.value)} value={postContent} placeholder="What's your Mind"></textarea>
            <label htmlFor="fileuplode">
              <div className={style.fab}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>

              </div>
            </label>
            <input type="file" hidden id="fileuplode" onChange={(e) => setFileContent(e.target.files[0])} />
            {postContent?.length > 0 && (
              <div className={style.uplodefile} onClick={handleUplode}>
                Post
              </div>
            )}
          </div>
          <div className={style.postContainer}>
            {postState.posts.map((post) => {

              return (
                <div key={post._id} className={style.singleCard}>
                  <div className={style.singleCard_ProfileConatiner}>
                    {authState.user?.userId?.profilePicture && (
                      <img style={{ width: "150px" }}
                        src={`${Base_url}/uplodes/${authState.user.userId.profilePicture === "default.jpg"
                          ? "userPlaceholder.jpg"
                          : authState.user.userId.profilePicture
                          }`}
                        alt="Profile"
                      />
                    )}
                    <div className={style.userData}>
                      <div className={style.delete}>
                        <p style={{ fontSize: "20px", fontWeight: "500", textTransform: "capitalize" }}>{post.userId?.name}</p>
                        {post.userId?._id === authState.user?.userId?._id &&
                          <p style={{ display: "flex", justifyContent: "end", fontSize: "17px", backgroundColor: "red", padding: "5px", borderRadius: "10px", cursor: "pointer" }} onClick={async () => {
                            await dispatch(deletePost({ post_id: post._id }));
                            await dispatch(getAllPost());
                          }}>Delete Post
                            <svg style={{ height: "20px", color: "gray" }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>
                          </p>
                        }

                      </div>
                      <p style={{ fontSize: "18px", color: "gray", textTransform: "capitalize" }}>@:{post.userId?.userName}</p>
                      <p>{post.body}</p>
                      <div className={style.singleCard_img}>
                        <img src={`${Base_url}/uplodes/${post.media}`} alt="Post" />
                      </div>
                      <div className={style.optionContainer}>
                        <div className={style.like_container} onClick={async () => {
                          await dispatch(incrementLike({ post_id: post._id }))
                          setLikedPosts((prev) =>
                            prev.includes(post._id)
                              ? prev.filter((id) => id !== post._id)
                              : [...prev, post._id]
                          );

                          await dispatch(getAllPost());


                        }}>

                          <svg style={{
                            width: "30px",
                            color: likedPosts.includes(post._id) ? "red" : "black",
                            fill: likedPosts.includes(post._id) ? "red" : "none",
                          }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282m0 0h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904m10.598-9.75H14.25M5.904 18.5c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 0 1-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 9.953 4.167 9.5 5 9.5h1.053c.472 0 .745.556.5.96a8.958 8.958 0 0 0-1.302 4.665c0 1.194.232 2.333.654 3.375Z" />
                          </svg>
                          <p>{post.likes}</p>

                        </div>
                        <div className={style.like_container}
                          onClick={async () => {
                            await dispatch(getAllComment({ post_id: post._id }))
                          }}
                        >
                          <svg style={{ width: "30px" }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                          </svg>

                        </div>
                        <div
                          className={style.like_container}
                          onClick={() => handleShare(post)}
                          style={{ cursor: "pointer" }}
                        >
                          <svg
                            style={{ width: "30px" }}
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="size-6"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"
                            />
                          </svg>
                        </div>

                      </div>
                    </div>

                  </div>
                  <hr />
                </div>
              )
            })}
          </div>
        </div>
        {
          postState.postId !== "" &&
          <div className={style.commentContainer} onClick={() => {
            dispatch(resetPostId());
          }}>
            <div className={style.AllCommentContainer} onClick={(e) => {
              e.stopPropagation();
            }}>
              {postState.comment.length === 0 && <h2>No Comment</h2>}
              {postState.comment.length !== 0 &&

              <div  key={postComment._id} className={style.commentScroll}>
                {postState.comment.map((comment , idx)=>{
                   return(
                    <div className={style.singleComment} key={comment._id}>
                       <div className={style.singleComment_profileContainer}>
                        <img src={`${Base_url}/&{comment.userId.profilePicture}`} alt="" />
                        <p style={{fontWeight:"bold"}}>{comment
                          .userId.name}</p>
                          <p>@{comment.userId.userName}</p>
                       </div>
                       <p className={style.commentStyle}>{comment.body}</p>
                    </div>
                    
                   )
                })}
                <p></p>
              </div>
              }
              <div className={style.postCommentContainer}>
                <input type="text" value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Comments" />
                <div  onClick={async () => {
                  await dispatch(postComment({
                    post_id: postState.postId,
                    body: commentText
                  }));
                  setCommentText("");
                  await dispatch(getAllComment({
                    post_id: postState.postId
                  }));
                }} className={style.postCommentContainer_btnContainer}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    width="25"
                    height="25"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                    />
                  </svg>

                </div>
              </div>
            </div>
          </div>
        }
      </DashboardLayout>
    </UserLayout>
  );
}