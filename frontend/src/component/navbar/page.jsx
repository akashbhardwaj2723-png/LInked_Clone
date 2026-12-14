"use client";

import React from 'react'
import style from "./style.module.css"
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from 'react-redux';
import { reset } from '@/config/redux/reducer/authReducer';

export const NavBarComponent = () => {

  const dispatch = useDispatch();
  const router = useRouter();
  const authState = useSelector((state) => state.auth)
  //   console.log("Profile Fetched:", authState.profileFatched);
  // console.log("User Data:", authState.user);

  return (
    <div className={style.container}>
      <div className={style.navBar}>
        <h1 onClick={() => {
          router.push("/")
        }}>Pro Connect</h1>
        {authState.profileFatched && <div>
          <div style={{ display: "flex", gap: "16px" }}>
            {/* <p>Haiii {authState.user?.userId?.name}</p> */}
            <p  onClick={()=>{
              router.push("/profile")
            }} style={{ fontWeight: "bold",marginTop:"10px", cursor: "pointer" }}>Profile</p>
            <p className={style.logoutBtn} style={{ fontWeight: "bold", cursor: "pointer" }}
              onClick={() => {
                router.push("/login");
                dispatch(reset());
              }}
            >LogOut</p>
          </div>
        </div>}
        {!authState.profileFatched && <div className={style.navBarOptionContainer}>
          <div className={style.joinBtn} onClick={() => {
            router.push("/login")
          }}>
            <p>Be A Part</p>
          </div>
        </div>}

      </div>
    </div>
  )
}
