const {Todo,User}=require("../../databaseM")

module.exports={
     postHandler : async (req, res) => {
    try {
        const { name, author, imageUrl, completed, userId } = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const newTodo = await Todo.create({
            name,
            author,
            imageUrl,
            completed,
            user: userId 
             });

        res.status(201).send(newTodo);
    } catch (error) {
        res.status(500).json({
            message: "Failed to create todo",
            error: error.message
        });
    }
},
     getHandler:async(req,res)=>{
          try {
    const alltodo =await Todo.find()
        res.status(200).send(alltodo)
        } catch (error) {
             throw error
        }
    },
     deleteTodo: async function(req, res) {
    try {
        const todoId = req.params.id;
        const deletedPost = await Todo.deleteOne({
            where: { _id: todoId }
        });
        
        if (deletedPost === 0) {
            return res.status(404).json({
                message: "post not found"
            });
        }
        
        res.json({
            message: "post deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete post",
            error: error.message
        });
    }
},
updatePost: async function(req, res) {
    try {
        const postId = req.params.id;

        const updatedTodo = await Todo.findByIdAndUpdate(
            postId,
            req.body,
            {
                new: true,        
                runValidators: true 
            }
        );

        if (!updatedTodo) {
            return res.status(404).json({
                message: "Post not found or no changes made"
            });
        }

        res.json({
            message: "Post updated successfully",
            data: updatedTodo
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update post",
            error: error.message
        });
    }
},

}


////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////

// const {Todo}=require("../../databaseS")


// module.exports = {
//  postHandler: async (req, res) => {
//     try {
//         const { name, author, imageUrl, completed, userId } = req.body;

//         const user = await User.findByPk(userId);
//         if (!user) {
//             return res.status(400).json({
//                 message: "User not found"
//             });
//         }

//         const newTodo = await Todo.create({
//             name,
//             author,
//             imageUrl,
//             completed,
//             userId  
//         });

//         res.status(201).json(newTodo);
//     } catch (error) {
//         res.status(500).json({
//             message: "Failed to create todo",
//             error: error.message
//         });
//     }
// },


//     getHandler: async (req, res) => {
//         try {
//             const allTodos = await Todo.findAll();
//             res.status(200).send(allTodos);
//         } catch (error) {
//             res.status(500).json({
//                 message: "Failed to fetch posts",
//                 error: error.message
//             });
//         }
//     },

//     deleteTodo: async (req, res) => {
//         try {
//             const todoId = req.params.id;
//             const deletedCount = await Todo.destroy({
//                 where: { id: todoId }
//             });

//             if (deletedCount === 0) {
//                 return res.status(404).json({
//                     message: "Post not found"
//                 });
//             }

//             res.json({
//                 message: "Post deleted successfully"
//             });
//         } catch (error) {
//             res.status(500).json({
//                 message: "Failed to delete post",
//                 error: error.message
//             });
//         }
//     },

//     updatePost: async (req, res) => {
//         try {
//             const postId = req.params.id;

//             const [updatedCount, updatedRows] = await Todo.update(req.body, {
//                 where: { id: postId },
//                 returning: true
//             });

//             if (updatedCount === 0) {
//                 return res.status(404).json({
//                     message: "Post not found or no changes made"
//                 });
//             }

//             res.json({
//                 message: "Post updated successfully",
//                 data: updatedRows[0]
//             });
//         } catch (error) {
//             res.status(500).json({
//                 message: "Failed to update post",
//                 error: error.message
//             });
//         }
//     }
// };
