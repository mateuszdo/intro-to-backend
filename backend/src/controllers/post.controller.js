import Post from "../models/post.model.js";

export const createPost = async (req, res) => {
  try {
    const { title, content, author } = req.body;

    //basic validation
    if (!title || !content || !author) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    //create new post
    const newPost = new Post({
      title,
      content,
      author: author,
    });
    await newPost.save();

    res.status(201).json({
      message: "Post created successfully",
      post: {
        id: newPost._id,
        title: newPost.title,
        content: newPost.content,
        author: newPost.author,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server error", error: error.message });
  }
};

// retrieve all posts
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "userName email");
    res.status(200).json({
      message: "Posts succesfully retrieved",
      posts: posts.map((post) => ({
        id: post._id,
        title: post.title,
        content: post.content,
        author: post.author?.userName ?? "Unknown",
      })),
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

// update post
export const updatePost = async (req, res) => {
  try {
    // basic validation
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "No data provided for update",
      });
    }
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({ message: "Post updated succesfully", post });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

// delete post
export const deletePost = async (req, res) => {
  try {
    const postToDelete = await Post.findByIdAndDelete(req.params.id);
    if (!postToDelete) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({ message: "Post succesfully deleted", postToDelete });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};
