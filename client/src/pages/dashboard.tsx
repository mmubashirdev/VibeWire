import { useNavigate } from "react-router-dom";

function Dashboard(){
  const navigate = useNavigate();
  const logout = ()=>{
    document.cookie = "accessToken=; max-age=0; path=/;" 
    navigate("/login")
  }
  return (
    <>
      <h1>Welcome to Dashboard Page</h1>
      <button onClick={logout}>Logout</button>
    </>
  );
}

export {Dashboard}