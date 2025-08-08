const mongoose = require("mongoose");

let todoSchema = mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String
  },
  completed: {
    type: Boolean,
    default: false 
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

let Todo = mongoose.model("Todo", todoSchema);

module.exports = Todo;
