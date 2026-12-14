"use client"


import React, { useEffect } from 'react'
import { UserLayout } from "@/layout/userLayout/page";
import DashboardLayout from "../dashBoardLauout/page";
import { useDispatch, useSelector } from 'react-redux';
import { getAllUsers } from '@/config/redux/action/authAction';
import { Base_url } from "@/utils/clientServer";
    
import style from "./discoverStle.module.css";
import { useRouter } from 'next/navigation';


export default function DiscoverPage() {

  const authState = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  
  useEffect(() => {
    if (!authState.all_proifile_fatched) {
      dispatch(getAllUsers());
    }
  }, [])

  return (
    <UserLayout>
      <DashboardLayout>
        <div>
          <h3>Diccover Page</h3>
          <div className={style.allUserProfile}>
            {authState.all_proifile_fatched && authState.all_users.map

              ((user) => {
                console.log("All Users:", authState.all_users);
                return (
                  <div   onClick={()=>{
                    router.push(`/view_profile/${user.userId.userName}`);
                  }} 
                  key={user._id} className={style.userCard}>
                    <img 
                      src={`${Base_url}/uplodes/${user.userId?.profilePicture === "default.jpg"
                          ? "userPlaceholder.jpg"
                          : user.userId?.profilePicture
                        }`}
                      alt="Profile"
                    />
                    <div>
                    <h4>{user.userId.name}</h4>
                    <p>{user.userId.userName}</p>
                         </div> 
                         
                  </div>
                  
                )
              })}
          </div>
        </div>
      </DashboardLayout>
    </UserLayout>
  )
}
