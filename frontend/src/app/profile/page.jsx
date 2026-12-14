
"use client"

import { UserLayout } from '@/layout/userLayout/page'
import DashboardLayout from '../dashBoardLauout/page'
import clientServer, { Base_url } from '@/utils/clientServer'
import React, { useEffect, useState } from 'react'
import style from "./profile.module.css"
import { useDispatch, useSelector } from 'react-redux'
import { getAboutUser } from '@/config/redux/action/authAction'
import { getAllPost } from '@/config/redux/action/postAction'
import { current } from '@reduxjs/toolkit'
// import clientServer from '@/utils/clientServer'

export default function MayPoflePage() {

  const [userPost, setUserPost] = useState([]);
  const [editName, setEditName] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editWork, setEditWork] = useState([]);
  const dispatch = useDispatch();

  const authState = useSelector((state) => state.auth)

  const userProfile = authState.user?.profile || authState.user;
  const postState = useSelector((state) => state.posts);
  useEffect(() => {
    if (userProfile.bio) {
      setEditBio(userProfile.bio || "")
    }
  }, [userProfile])

  useEffect(() => {
    if (userProfile?.userId?.name) {
      setEditName(userProfile.userId.name);
    }
  }, [userProfile]);

  useEffect(() => {
    if (userProfile) {
      setEditWork(userProfile.pastWork || []);
    }
  }, [userProfile])

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      dispatch(getAboutUser({ token }));
      dispatch(getAllPost());
    }
  }, [dispatch]);

  useEffect(() => {
    if (!userProfile?.userId || !Array.isArray(postState.posts)) return;

    const post = postState.posts.filter((post) => {
      return post.userId?.userName === userProfile.userId.userName;
    });

    setUserPost(post);

  }, [postState.posts, userProfile]);

  const uplodeProfilePicture = async (file) => {
    const formData = new FormData();
    formData.append("profile_picture", file);
    formData.append("token", localStorage.getItem("token"));
    const response = await clientServer.post("/uplode_profile_picture", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })
    dispatch(getAboutUser({ token: localStorage.getItem("token") }))
  }


  const updateUserProfile = async () => {
    const isValid = editWork.every((work) =>
  work.company.trim() !== "" &&
  work.position.trim() !== "" &&
  work.years.trim() !== ""
);

if (!isValid) {
  alert("Please fill all Work History fields");
  return;
}

    if (!userProfile?.userId) {
      return;
    }

    const request = await clientServer.post("/user_update", {
      token: localStorage.getItem("token"),
      name: editName,
    });

    const response = await clientServer.post("/update_profile_data", {
      token: localStorage.getItem("token"),
      bio: editBio,
      currentPost: userProfile.currentPost,
      pastWork: editWork,
      education: userProfile.education,
    });

    dispatch(getAboutUser({ token: localStorage.getItem("token") }));
  };

  return (
    <UserLayout>
      <DashboardLayout>

        {userProfile?.userId && (

          <div className={style.container}>

            <div className={style.backDropContainer}>

              <label htmlFor='editProfile' name='edit' className={style.background_layout}>
                <p>
                  Edit
                </p>
              </label>
              <input hidden type="file" id='editProfile' onChange={(e) => {
                uplodeProfilePicture(e.target.files[0])
              }} />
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

                <div style={{ flex: "0.8" }}>

                  <div
                    style={{
                      display: "flex",
                      marginTop: "70px",
                      width: "fit-content",
                      alignItems: "center",
                      gap: "1.2rem"
                    }}
                  >

                    <input
                      type="text"
                      className={style.editName}
                      style={{ fontWeight: "bold" }}
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />

                    <h3 style={{ fontWeight: "bold" }}>: {userProfile.userId.userName}</h3>

                  </div>

                  <div>
                    <textarea name="" id="" style={{ padding: "5px", border: "none", outline: "none", marginTop: "10px", fontFamily: "sensrif", fontWeight: "bold" }} value={editBio} onChange={(e) => {
                      setEditBio(e.target.value)

                    }} placeholder="Write your bio..."
                      rows={4} cols={21}>

                    </textarea>

                  </div>

                </div>

                <div style={{ flex: "0.2" }} className="recent_post">

                  <h3 style={{ marginTop: "80px" }}>
                    Recent activity
                  </h3>

                  {userPost.map((post) => (

                    <div key={post._id} className={style.postCard}>

                      <div className={style.card}>

                        <div className={style.card_profileContainer}>

                          {post.media !== "" ? (
                            <img
                              src={`${Base_url}/uplodes/${post.media}`}
                              alt="Post"
                            />
                          ) : (
                            <div style={{ width: "200px", height: "auto" }} />
                          )}

                        </div>

                        <h5 style={{
                          marginLeft: "20px",
                          marginTop: "10px"
                        }}>
                          {post.body}
                        </h5>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

              <div className={style.workHistory}>

                <div className={style.workHistoryAdd}>
                  <h3>Work History</h3>

                  <button onClick={() => {

                    const isValid = editWork.every((work) =>
                      work.company.trim() !== "" &&
                      work.position.trim() !== "" &&
                      work.years.trim() !== ""
                    );

                    if (!isValid) {
                      alert("Please fill all fields first");
                      return;
                    }

                    setEditWork([
                      ...editWork,
                      { company: "", years: "", position: "" }
                    ]);

                  }}>
                    Work Add
                  </button>
                </div>

                <div className={style.workHistory_conatiner}>

                  {editWork.map((work, idx) => {
                    return (
                      <div className={style.WorkHistory_Card} key={idx}>

                        <input
                          type="text"
                          required
                          placeholder="Company"
                          value={work.company}
                          onChange={(e) => {
                            const UpdateWork = [...editWork];
                            UpdateWork[idx] = {
                              ...UpdateWork[idx],
                              company: e.target.value
                            };
                            setEditWork(UpdateWork);
                          }}
                        />

                        <input
                          type="text"
                          required
                          placeholder="Position"
                          value={work.position}
                          onChange={(e) => {
                            const UpdateWork = [...editWork];
                            UpdateWork[idx] = {
                              ...UpdateWork[idx],
                              position: e.target.value
                            };
                            setEditWork(UpdateWork);
                          }}
                        />

                        <input
                          type="text"
                          required
                          placeholder="Years"
                          value={work.years}
                          onChange={(e) => {
                            const UpdateWork = [...editWork];
                            UpdateWork[idx] = {
                              ...UpdateWork[idx],
                              years: e.target.value
                            };
                            setEditWork(UpdateWork);
                          }}
                        />

                      </div>
                    );
                  })}

                </div>
              </div>

            </div>
            {userProfile != useState.user &&
              <button
                className={style.conatiner_Btn}
                onClick={updateUserProfile}
              >
                Update Profile
              </button>
            }
          </div>

        )}

      </DashboardLayout>
    </UserLayout>
  )
}
