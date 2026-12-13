import multer from "multer";
import {Router}  from "express";
import { acceptConnectionRequest, downlodeProfile, getMyConnectionRequest, getUserProfileAndUserBaseOnUserName, login, register, sendConnectionRequest, uplodeProfilePicture, whatAreMyConnection } from "../controllers/user.controller.js";
import { userProfileUpdate } from "../controllers/user.controller.js";
import { getUserAndProfile } from "../controllers/user.controller.js";
import { updateProfileData } from "../controllers/user.controller.js";
import { getAllUserProfile } from "../controllers/user.controller.js";

const router = Router();

const storage = multer.diskStorage(
  {
    destination:(req,file,cb)=>{
      cb(null , "uplodes/")
    },
    filename:(req ,file , cb)=>{
      cb(null , file.originalname)
    }
  }
)


let uplode =  multer({storage:storage})

router.route("/uplode_profile_picture")
.post(uplode.single("profile_picture"),uplodeProfilePicture);


router.route("/register").post(register);
router.route("/login").post(login);
router.route("/user_update").post(userProfileUpdate);
router.route("/get_user_and_profile").get(getUserAndProfile);
router.route("/update_profile_data").post(updateProfileData);
router.route("/user/get_all_users").get(getAllUserProfile);

router.route("/user/download_resume").get(downlodeProfile)
router.route("/user/send_connection_request").post(sendConnectionRequest);
router.route("/user/getConnectionRequest").get(getMyConnectionRequest);
router.route("/user/user_connection_request").get(whatAreMyConnection);
router.route("/user/accept_connection_request").post(acceptConnectionRequest)
router.route("/user/get_profileBased_on_userName").get(getUserProfileAndUserBaseOnUserName);



export default router;