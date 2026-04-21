const express = require("express");
const http = require("http");
const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");
const likeRoutes = require("./routes/like.routes");
const commentRoutes = require("./routes/comment.routes");
const cookieParser = require("cookie-parser")
const connectDB = require("./config");
const cors = require("cors");
require("dotenv").config()
const app  = express();

let {Server} = http.createServer(app)

connectDB();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser())
app.use(express.static("public"))
app.use("/uploads",express.static("uploads"))
app.use(express.json());

app.use("/",userRoutes);
app.use("/",postRoutes);
app.use("/",likeRoutes);
app.use("/",commentRoutes);

app.listen(8000,()=>{
  console.log("Server is running http://localhost:8000");
})