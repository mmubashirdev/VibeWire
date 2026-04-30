import { useEffect, useState } from "react";
import { getPosts } from "../../../../services/postService";
import { PostCard } from "./PostCard";
import CreatePost from "./CreatePost";
import styles from "../feed.module.css";

type Post = {
  _id: string;
  title: string;
  caption: string;
  img?: string;
  author?: string;
  createdAt: string;
};

function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className={styles.feedContainer}>
      
      <h1>Feed</h1>
      <CreatePost onPostCreated={(newPost) => setPosts((prev) => [newPost, ...prev])}/>
      {posts.map( (post)=>(
        <PostCard key={post._id} post={post}/>
      ))}
    </div>
  );
}

export default Feed;