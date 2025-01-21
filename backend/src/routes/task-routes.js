const express = require("express");
const { getAllTasks, createTask, pushAnswerToTask } = require("../controllers/task-controller"); 

const router = express.Router();

router.get("/get-all-tasks", getAllTasks); 
router.post("/create-task", createTask);
router.put("/push-answer", pushAnswerToTask);

module.exports = router;