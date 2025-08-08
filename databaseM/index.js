const mongoose = require("mongoose");
const Todo=require("./models/todo.model")
const User=require("./models/user.model")
mongoose.set("strictQuery", true);

mongoose.connect("mongodb://localhost:27017/Todo")
.then(()=>console.log("db is connected"))
.catch((err)=>console.log(err))


module.exports.Todo=Todo
module.exports.User=User