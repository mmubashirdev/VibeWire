import API from "./axios";

export type PostData = {
  _id: string;
  title?: string;
  image?: string;
  caption?: string;
  content?: string;
  createdAt?: string;
  updatedAt?: string;
};

const getPosts = async (): Promise<PostData[]> => {
  try {
    const res = await API.get("/posts");
    return res.data.data || res.data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
};

const createPost = async (data: {
  content?: string;
  caption?: string;
  image?: string;
}) => {
  try {
    const res = await API.post("/posts", data);
    return res.data.data || res.data;
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};

const editPost = async (id: string, data: Partial<PostData>) => {
  try {
    const res = await API.put(`/posts/${id}`, data);
    return res.data.data || res.data;
  } catch (error) {
    console.error("Error updating post:", error);
    throw error;
  }
};

const deletePost = async (id: string) => {
  try {
    const res = await API.delete(`/posts/${id}`);
    return res.data.data || res.data;
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
};

export { getPosts, createPost, editPost, deletePost };
