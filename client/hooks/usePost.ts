import { useState, useEffect } from "react";
import type { PostData } from "../src/services/post";
import * as postService from "../src/services/post";
import { useSocket } from "../src/context/SocketContext";

export const usePosts = () => {
  const [posts, setPosts] = useState<PostData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { socket } = useSocket();

  // Fetch posts from API
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await postService.getPosts();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error fetching posts");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Create a new post
  const addPost = async (content: string, image?: string) => {
    try {
      const newPost = await postService.createPost({ content, image });
      // Optimistic update - add to UI immediately
      setPosts((prev) => [newPost, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error creating post");
      console.error(err);
    }
  };

  // Delete a post
  const removePost = async (id: string) => {
    try {
      await postService.deletePost(id);
      setPosts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error deleting post");
      console.error(err);
    }
  };

  // Fetch posts on mount
  useEffect(() => {
    fetchPosts();
  }, []);

  // Listen for real-time post updates via Socket.IO
  useEffect(() => {
    if (!socket) return;

    // Listen for new posts
    socket.on("newPost", (newPost: PostData) => {
      console.log("New post received via socket:", newPost);
      setPosts((prev) => [newPost, ...prev]);
    });

    // Listen for post deletion
    socket.on("postDeleted", (postId: string) => {
      console.log("Post deleted via socket:", postId);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    });

    // Cleanup listeners
    return () => {
      socket.off("newPost");
      socket.off("postDeleted");
    };
  }, [socket]);

  return { posts, loading, error, addPost, removePost, fetchPosts };
};
