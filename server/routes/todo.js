const express = require("express");
const router = express.Router();
const {getTodo,addTodo,updateTodo,deleteTodo,reorderTodo} = require("../controller/todo");
const authMiddleware = require("../middleware/auth");

router.get("/",authMiddleware,getTodo);
router.post("/",authMiddleware,addTodo);
router.put("/reorder",authMiddleware,reorderTodo);
router.put("/:id",authMiddleware,updateTodo);
router.delete("/:id",authMiddleware,deleteTodo);

module.exports = router;
