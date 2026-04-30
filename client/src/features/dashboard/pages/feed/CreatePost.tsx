import { useState } from "react";
import { createPost } from "../../../../services/postService";

type Props = {
  onPostCreated: (newPost: any) => void;
};

function CreatePost({ onPostCreated }: Props) {
  const [postForm, setPostForm] = useState({
    title: "",
    caption: "",
    img: "",
    tags: "",
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPostForm({
      ...postForm,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = await createPost(postForm);
    onPostCreated(res);
  };
  return (
    <>
    <h1>Create a Post</h1>
    <form onSubmit={handleSubmit}>
      <input type="text" name="title" placeholder="Title" value={postForm.title} onChange={handleChange}/>
      <input type="text" name="caption" placeholder="Caption" value={postForm.caption} onChange={handleChange}/>
      <input type="file" name="img" onChange={handleChange}/>
      <input type="text" name="tags" placeholder="Tags (comma separated)" value={postForm.tags} onChange={handleChange}/>
      <button type="submit">Post</button>
    </form> 
    </>
  )
}

export default CreatePost;