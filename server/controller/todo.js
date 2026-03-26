const Todo = require("../models/todo");

const getTodo = async (req,res) => {
    try{
        const todos = await Todo.find({user:req.userData.id}).sort({order:1});
        res.json(todos);
    }catch(e){
        res.status(500).json({message:"Error fetching todos"});
    }
}




const reorderTodo = async (req, res) => {
  try {
    const { todos } = req.body;

    console.log("REORDER BODY:", todos);

    if (!todos || !Array.isArray(todos)) {
      return res.status(400).json({ message: "Invalid data" });
    }

    const bulkOps = todos
      .filter(todo => todo._id && typeof todo.order === "number")
      .map((todo) => ({
        updateOne: {
          filter: { 
            _id: todo._id
          },
          update: { order: todo.order }
        }
      }));

      // console.log("BULK OPS:", bulkOps);

    if (bulkOps.length === 0) {
      return res.status(400).json({ message: "No valid updates" });
    }

    await Todo.bulkWrite(bulkOps);

    // console.log("Order updated",bulkOps);

    res.json({ message: "Order updated",bulkOps });
    // res.json({ message: "Order updated" });

  } catch (error) {
    console.log("REORDER ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const addTodo = async (req,res) => {
    const lastTodo = await Todo.findOne({ user: req.userData.id })
    .sort({ order: -1 });

    const newOrder = lastTodo ? lastTodo.order + 1 : 0;
    try{
        const {title,description,priority,expireAt} = req.body;
        const todo = new Todo({title,description,priority,order:newOrder,user:req.userData.id,expireAt});
        await todo.save();
        res.json(todo);
    }catch(e){
        res.status(500).json({message:"Error adding todo"});
    }
}

const updateTodo = async (req,res) => {
    try{
        const {title,description,completed,priority,expireAt} = req.body;
        const todo = await Todo.findByIdAndUpdate(req.params.id,{title,description,completed,priority,expireAt},{new:true});
        res.json(todo);
    }catch(e){
        res.status(500).json({message:"Error updating todo"});
    }
}

const deleteTodo = async (req,res) => {
    try{
        const todo = await Todo.findByIdAndDelete(req.params.id);
        res.json(todo);
    }catch(e){
        res.status(500).json({message:"Error deleting todo"});
    }
}

module.exports = {getTodo,addTodo,updateTodo,deleteTodo,reorderTodo};