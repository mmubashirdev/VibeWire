import styles from '../feed.module.css';

function PostCard({ post }: any) {

  return (
    <div className={styles.postCard}>
      <h2>{post.title}</h2>
      <p>{post.caption}</p>

      {post.img && (
        <img
          src={post.img}
          alt={post.title}
          className={styles.postImage}
        />
      )}

      <p className={styles.postAuthor}>By: {post.author}</p>
    </div>
  );
}

export { PostCard };