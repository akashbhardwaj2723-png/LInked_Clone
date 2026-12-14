"use client";

import React, { useEffect, useState } from "react";
import { UserLayout } from "@/layout/userLayout/page";
import DashboardLayout from "../dashBoardLauout/page";
import { useDispatch, useSelector } from "react-redux";
import { acceptConnectionRequest, getConnectionRequest } from "@/config/redux/action/authAction";
import style from "./MyConnection.module.css";

import { Base_url } from "@/utils/clientServer";
import { useRouter } from "next/navigation";

export default function Page() {

  const [userProfile, setUserProfile] = useState(null);
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.auth);
  const router = useRouter();
  const connections = useSelector(
    (state) => state.auth.connections
  );
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      dispatch(getConnectionRequest({ token }));
    }
  }, [dispatch]);

  useEffect(() => {
    console.log("My Connections:", connections);
  }, [connections]);

  return (
    <UserLayout>
      <DashboardLayout>
        <div className={style.connection_container}>
          <h2>My Connection</h2>

          {authState.connections.length === 0 && (
            <h3>No Connection Request</h3>
          )}

          {authState.connections.length !== 0 &&
            authState.connections.filter((connections)=>connections.status_accepted === null).map((user, idx) => {
              return (
                <div className={style.profile_card} key={idx} onClick={()=>{
                  router.push(`/view_profile/${user.connectionId?.userName}`)
                }}>
                  <img
                    className={style.img}
                    src={`${Base_url}/uplodes/${user.connectionId?.profilePicture === "default.jpg"
                        ? "userPlaceholder.jpg"
                        : user.connectionId?.profilePicture
                      }`}
                    alt="Profile"
                  />

                  <div className={style.user_info}>
                    <h4>{user.connectionId?.name}</h4>
                    <h6>{user.connectionId?.userName}</h6>
                  </div>
                  <button className={style.connectedBtn} onClick={(e)=>{
                    e.stopPropagation();
                    dispatch(acceptConnectionRequest(
                      {
                        connectionId:user._id,
                        token:localStorage.getItem("token"),
                        action:"accept"

                      }
                    ))
                  }}>
                      Accept
                    </button>
                </div>
              );
            })}
            <h3>May Network</h3>
            {authState.connections.filter((connections)=>connections.status_accepted !== null).map((user,idx)=>{
              return(
                <div className={style.profile_card} key={idx} onClick={()=>{
                  router.push(`/view_profile/${user.connectionId?.userName}`)
                }}>
                  <img
                    className={style.img}
                    src={`${Base_url}/uplodes/${user.connectionId?.profilePicture === "default.jpg"
                        ? "userPlaceholder.jpg"
                        : user.connectionId?.profilePicture
                      }`}
                    alt="Profile"
                  />

                  <div className={style.user_info}>
                    <h4>{user.connectionId?.name}</h4>
                    <h6>{user.connectionId?.userName}</h6>
                  </div>
                  
                  
                </div>
              )
            })}
        </div>
      </DashboardLayout>
    </UserLayout>
  );
}