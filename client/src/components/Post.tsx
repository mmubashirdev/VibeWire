import React from "react";
import { FaHeart, FaComment } from "react-icons/fa";
import styles from "./Post.module.css";

/**
 * Post Component
 * Displays a single post with like and comment buttons
 */
interface PostProps {
  title: string;
  description: string;
  image: string;
  tags?: string[];
  onLike?: () => void;
  onComment?: () => void;
}

export const Post: React.FC<PostProps> = ({
  title,
  description,
  image,
  tags,
  onLike,
  onComment,
}) => {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
      </div>

      <img className={styles.image} src={image} alt="Post preview" />

      <p className={styles.description}>{description}</p>

      {tags && tags.length > 0 && (
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      )}

      <div className={styles.actions}>
        <button className={styles.btn} type="button" onClick={onLike}>
          <FaHeart className={styles.icon} />
          Like
        </button>
        <button className={styles.btn} type="button" onClick={onComment}>
          <FaComment className={styles.icon} />
          Comment
        </button>
      </div>
    </article>
  );
};
