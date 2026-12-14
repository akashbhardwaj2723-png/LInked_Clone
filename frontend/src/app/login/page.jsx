"use client"
import { UserLayout } from "@/layout/userLayout/page";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import style from "./style.module.css"
import { loginUser, registerUser } from "@/config/redux/action/authAction";



function LoginComponent() {
  const authState = useSelector((state) => state.auth);

  const router = useRouter();
  const dispath = useDispatch();

  const [userLoginMethod, setUserLoginMethod] = useState(false);

  const [name, setName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleRegister = async (e) => {
    e.preventDefault();

    const result = await dispath(
      registerUser({ name, userName, email, password })
    );

    if (registerUser.fulfilled.match(result)) {
      setName("");
      setUserName("");
      setEmail("");
      setPassword("");
    }
  };
  const handleLogin = async(e)=>{
    e.preventDefault();
    const result = await dispath(
      loginUser({email , password})
    );
    if(loginUser.fulfilled.match(result)){
      setEmail(" ");
      setPassword(" ");
     router.push("/dashboard");
    }
  }

  useEffect(() => {
    if (authState.loggedIn) {
     router.push("/dashboard");
    }
  }, [authState.loggedIn, router])





  return (
    <UserLayout>
      <form action="" onSubmit={userLoginMethod ? handleLogin : handleRegister} autoComplete="off">
        <div className={style.container}>
          <div className={style.cardContainer}>

            <div className={style.cardContainer_left}>
              <p className={style.leftContainerHeadind}> {userLoginMethod ? "sign In" : "sign Up"}</p>

              <p style={{ color: authState.isError ? "red" : "green" }}>{authState.message.message}</p>
              <div className={style.inputContainer}>
              {!userLoginMethod &&  <div className={style.inputRow}>
                  <input
                    onChange={(e) => setUserName(e.target.value)}
                    className={style.inputLayout}
                    value={userName}
                    type="text"
                    autoComplete="off"
                    placeholder="UserName"
                  />
                  <input onChange={(e) => setName(e.target.value)} className={style.inputLayout} value={name} type="text" placeholder="Name" />
                </div>
}
                <input onChange={(e) => setEmail(e.target.value)} className={style.inputLayoutPassword} value={email} type="email" placeholder="Email" />
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  className={style.inputLayoutPassword}
                  value={password}
                  type="password"
                  autoComplete="new-password"
                  placeholder="Password"
                />

                <button type="submit" className={style.signUp}>
                  <p>{userLoginMethod ? "sign In" : "sign Up"}</p>
                </button>
              </div>

            </div>
            <div className={style.cardContainer_right}>
              <div>
              {userLoginMethod ?<p>allReady ready loged In ! </p>:<p>Don't have an account</p>}
              
                  
                <button type="button"  style={{width:"200px"}} className={style.signUp} onClick={()=>{
                   setUserLoginMethod(!userLoginMethod)
                }}>
                  <p style={{width:"200px"}}>{userLoginMethod ? "sign Up" : "sign In"}</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </UserLayout>
  );
}

export default LoginComponent;