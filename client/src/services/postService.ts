import API from "../api/axios";

// Type definitions
export interface User {
  _id: string;
  username: string;
  profilePic?: string;
}

export interface Post {
  _id: string;
  user?: User;
  author?: string;
  title: string;
  caption: string;
  img?: string;
  tags?: string[];
  likesCount?: number;
  comments?: any[];
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostData {
  title: string;
  caption: string;
  img?: string;
  tags?: string;
}

// Get all posts
export const getPosts = async (): Promise<Post[]> => {
  try {
    const res = await API.get("/posts");
    return res.data.data || res.data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
};

// Create a new post
export const createPost = async (data: CreatePostData): Promise<Post> => {
  try {
    const res = await API.post("/posts", data);
    return res.data.data || res.data;
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};

// Update a post
export const updatePost = async (
  id: string,
  data: CreatePostData,
): Promise<Post> => {
  try {
    const res = await API.put(`/posts/${id}`, data);
    return res.data.data || res.data;
  } catch (error) {
    console.error("Error updating post:", error);
    throw error;
  }
};

// Delete a post
export const deletePost = async (id: string): Promise<void> => {
  try {
    await API.delete(`/posts/${id}`);
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
};
