import { activeCheck, commentPost, createPost, deleteCommentUser, deletePost, getAllPost, getCommentByPost, incrementLikes } from "../controllers/post.controller.js";
import {Router}  from "express";
import multer from "multer";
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

router.route("/").get(activeCheck);


router.route("/post").post(uplode.single('media'),createPost);
router.route("/posts").get(getAllPost);
router.route("/delete_post").delete(deletePost);

router.route("/comment").post(commentPost);
router.route("/get_comment").get(getCommentByPost);
router.route("/delete_comment").delete(deleteCommentUser);
router.route("/increment_post_like").post(incrementLikes);

export default router;