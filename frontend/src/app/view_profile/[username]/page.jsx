
"use client";

import clientServer, { Base_url } from "@/utils/clientServer";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { UserLayout } from "@/layout/userLayout/page";
import DashboardLayout from "../../dashBoardLauout/page";
import style from "./discover.module.css";
import { useSelector, useDispatch } from "react-redux";

import { getAllPost } from "@/config/redux/action/postAction";
import {
  getConnectionRequest,
  getMayConnectionRequest,
  sendConnectionRequest
} from "@/config/redux/action/authAction";

export default function ViewProfile() {

  const authState = useSelector((state) => state.auth);
  const postState = useSelector((state) => state.posts);

  const params = useParams();
  const dispatch = useDispatch();

  const [userPost, setUserPost] = useState([]);
  const [isCurrentUserInConnection, setIsCurrentUserConnection] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  // Fetch Posts and Connections
  useEffect(() => {
    const getUserPost = async () => {
      const token = localStorage.getItem("token");

      await dispatch(getAllPost());

      await dispatch(
        getConnectionRequest({ token })
      );
      await dispatch(getMayConnectionRequest({token:localStorage.getItem("token")}))
    };

    getUserPost();
  }, [dispatch]);

  // Filter User Posts
  useEffect(() => {

    if (!userProfile || !Array.isArray(postState.posts)) return;

    const post = postState.posts.filter((post) => {
      return post.userId?.userName === params.username;
    });

    setUserPost(post);

  }, [postState.posts, params.username, userProfile]);

  // Check Connection
  useEffect(() => {
    if (!userProfile) return;

    const connection = authState.connections?.find(
      (user) =>
        user.connectionId?._id === userProfile.userId?._id
    );

    setIsCurrentUserConnection(
      Boolean(connection?.status_accepted)
    );

  }, [authState.connections, userProfile]);

  // Get Profile
useEffect(() => {
  const getProfile = async () => {
    try {
      const username = decodeURIComponent(params.username);

      const request = await clientServer.get(
        "/user/get_profileBased_on_userName",
        {
          params: { username }
        }
      );

      const response = request.data.Profile;
      setUserProfile(response);

    } catch (err) {
      console.log("Profile Error:", err.response?.data || err.message);
    }
  };

  if (params.username) {
    getProfile();
  }

}, [params.username]);
  // Loading
  if (!userProfile) {
    return <div>Loading Profile...</div>;
  }

  return (
    <UserLayout>
      <DashboardLayout>

        <div className={style.container}>

          <div className={style.backDropContainer}>

            <img
              style={{ width: "150px" }}
              src={`${Base_url}/uplodes/${userProfile.userId.profilePicture === "default.jpg"
                ? "userPlaceholder.jpg"
                : userProfile.userId.profilePicture
                }`}
              alt="Profile"
            />

          </div>

          <div className={style.profileContainer_Deatils}>

            <div style={{ display: "flex", gap: "0.5rem" }}>

              <div style={{ flex: "0.8" }} className={style.img}>

                <div
                  style={{
                    display: "flex",
                    marginTop: "70px",
                    width: "fit-content",
                    alignItems: "center",
                    gap: "1.2rem"
                  }}
                >

                  <h2>{userProfile.userId.name}</h2>

                  <h4 > {userProfile.userId.userName}:</h4>

                </div>
                <div style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}>
                  {isCurrentUserInConnection ? (
                    <button className={style.connectedBtn}>
                      Connected
                    </button>
                  ) : (
                    <button
                      onClick={async () => {
                        const token = localStorage.getItem("token");

                        await dispatch(
                          sendConnectionRequest({
                            token,
                            user_id: userProfile.userId._id
                          })
                        );

                        await dispatch(getConnectionRequest({ token }));
                      }}
                      className={style.connectButton}>
                      {authState.connections?.some(
                        (user) =>
                          user.connectionId?._id === userProfile.userId?._id)
                        ? "Request Sent"
                        : "Connect"}
                    </button>
                  )}
                  <div onClick={async () => {
                    try {

                      const response = await clientServer.get(`/user/download_resume?id=${userProfile.userId._id}`);
                      window.open(`${Base_url}/uplodes/${response.data.message}`, "_blank");
                    } catch (error) {
                      console.log("Error Occure:", error.message);

                    }
                  }}
                    style={{ display: "flex", cursor: "pointer" }}>
                    <svg style={{ width: "30px" }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>

                  </div>
                </div>
                <div>
                  <h5 style={{paddingTop:"20px"}}>{userProfile.bio}</h5>
                </div>
              </div>
              <div className={style.recent_post}>
                <h3 style={{ marginTop: "80px" }}>Recent activity</h3>
                {userPost.map((post) => (
                  <div key={post._id} className={style.postCard}>
                    <div className={style.card}>
                      <div className={style.card_profileContainer}>
                        {post.media !== "" ? <img src={`${Base_url}/uplodes/${post.media}`} alt="Post" /> : <div style={{ width: "200px", height: "auto" }}></div>}
                      </div>
                      <h5 style={{ marginLeft: "20px", marginTop: "10px" }}>{post.body}</h5>
                    </div>

                  </div>
                ))}
              </div>
            </div>
            <div className={style.workHistory}>
              <h3>Work History</h3>
             <div className={style.workHistory_container}>
                {userProfile.pastWork.map((work, idx) => {
                  return (
                    <div className={style.workHistoryCard} key={idx}>
                      <p style={{ fontWeight: "bold", display: "flex", alignItems: "center", gap: "0.5rem" }}>{work.company} - {work.position}</p>

                      <p>{work.years}</p>
                    </div>

                  )
                })}
              </div>

            </div>

          </div>

        </div>

        <div>

        </div>

      </DashboardLayout>
    </UserLayout>
  );
}
