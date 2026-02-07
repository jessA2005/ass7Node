const express = require("express");
const {connectDB}= require("./db");
const {User} = require("./db/models/user.model");
const {Post} = require("./db/models/post.model");
const {Comment} = require("./db/models/comment.model")
const {router} = require("./modules/user/user.routes")
const {postRouters} = require("./modules/post/post.routes")
const {commentRouter} = require("./modules/comment/comment.routes")
const app = express();
const port = 3000;
connectDB();

app.use(express.json())
User.sync({});
Post.sync({});
Comment.sync({});
app.use('/users', router)
app.use('/posts', postRouters)
app.use('/comments', commentRouter)

app.listen(port, ()=>console.log(`listening on port ${port}`))
