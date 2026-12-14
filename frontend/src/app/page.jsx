"use client";

import { useRouter } from "next/navigation";
import style from"./home.module.css" 
import { UserLayout } from "@/layout/userLayout/page";
export default function Home() {
  const router = useRouter()

  return (
    <UserLayout>
      <div className={style.container}>
       
        <div className={style.mainContainer}>
          <div className={style.container_left}>
            <p>Connect With Friends Without Exaggeration</p>
            <p>A true Socal medai platForm , with stories no bufs !</p>
            <div className={style.joinBtn} onClick={()=>{
              router.push("/login")
            }}>
              <p>Jion Now</p>
            </div>
          </div>
          
            <div className={style.container_right}>
              <img src="homeLogo.png" alt="" style={{width:"500px " ,height:"auto"}}/>
            </div>
            
        </div>
      </div>
      </UserLayout>
  );
}
