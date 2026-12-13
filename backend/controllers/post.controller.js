import { json } from "express";
import Profile from "../models/profile.model.js";
import User from "../models/user.model.js";
import Post from "../models/post.model.js";
import Comment from "../models/comment.model.js";
import bcrypt from "bcrypt";
export const activeCheck = async (req, res) => {
  return res.status(200).json({ message: "Running" });
};

export const createPost = async (req, res) => {
  const { token } = req.body;

  try {
    const user = await User.findOne({ token });
    if (!user) {
      return res.status(404).json({ message: "User not  Found" });
    }

    const post = new Post({
      userId: user._id,
      body: req.body.body,
      media: req.file != undefined ? req.file.filename : "",
      fileType: req.file != undefined ? req.file.mimetype.split("/")[1] : "",
    });
    await post.save();

    return res.status(200).json({ message: "Post Created" });
  } catch (err) {
    console.log(err.message);

    return res.status(500).json({ message: err.message });
  }
};

export const getAllPost = async (req, res) => {
  try {
    const posts = await Post.find().populate(
      "userId",
      "name , userName email profile_picture",
    );
    return res.json({ posts });
  } catch (err) {
    return res.status(5000).json({ message: err.message });
  }
};

export const deletePost = async (req, res) => {
  const { token, post_id } = req.body;

  try {
    const user = await User.findOne({ token: token }).select("_id");
    if (!user) {
      return res.status(404).json({ message: "User not Found" });
    }

    const post = await Post.findOne({ _id: post_id });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.userId.toString() !== user._id.toString()) {
      return res.status(401).json({ message: "UnauthoriZed" });
    }
    await post.deleteOne();
    return res.json({ message: "Post Deleted SuccessFull" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const commentPost = async (req, res) => {
  const { token, post_id, commentText } = req.body;

  try {
    const user = await User.findOne({ token }).select("_id");

    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    const post = await Post.findOne({ _id: post_id });

    if (!post) {
      return res.status(404).json({ message: "Post Not Found" });
    }

    const comment = new Comment({
      userId: user._id,
      postId: post._id,
      body: commentText,
    });

    await comment.save();

    return res.status(200).json({
      message: "Comment Added Successfully",
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getCommentByPost = async (req, res) => {
  const { post_id } = req.query;
  // console.log("userId",post_id);
  
  try {
    const post = await Post.findById(post_id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comments = await Comment.find({ postId: post_id }).populate(
      "userId",
      "name userName",
    );

    return res.json(comments.reverse());
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const deleteCommentUser = async (req, res) => {
  const { token, comment_id } = req.body;
  try {
    const user = await User.findOne({ token: token }).select("_id");
    if (!user) {
      return res.status(500).json({ message: "User Not Found" });
    }

    const comment = await Comment.findOne({ _id: comment_id });
    if (!comment) {
      return res.status(404).json({ message: "Comment Not Found" });
    }
    if (comment.userId.toString() !== user._id.toString()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    await comment.deleteOne({ _id: comment_id });
    return res.json({ message: "Delelted Comment" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const incrementLikes = async (req, res) => {
  const { post_id, token } = req.body;

  try {
    const user = await User.findOne({ token }).select("_id");

    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    const post = await Post.findById(post_id);

    if (!post) {
      return res.status(404).json({ message: "Post Not Found" });
    }

    const alreadyLiked = post.likedBy.some(
      (id) => id.toString() === user._id.toString(),
    );

    if (alreadyLiked) {
      post.likedBy.pull(user._id);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      post.likedBy.push(user._id);
      post.likes += 1;
    }

    await post.save();

    return res.status(200).json({
      message: alreadyLiked ? "Like Removed" : "Post Liked",
      likes: post.likes,
      isLiked: !alreadyLiked,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
