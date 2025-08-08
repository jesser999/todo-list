const express =require("express")
const routes=express.Router()
const {postHandler,getHandler,deleteTodo,updatePost}=require("../controllers/todo.controllers")
routes.get("/getAll",getHandler)
routes.post("/add",postHandler)
routes.delete("/:id",deleteTodo)
routes.put("/:id",updatePost)


module.exports=routes