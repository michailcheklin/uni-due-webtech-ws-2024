const express = require("express");
const { getAllTasks, createTask, pushAnswerToTask, getAnswersOfTaskByID } = require("../controllers/task-controller"); 

const router = express.Router();

router.get("/get-all-tasks", getAllTasks); 
router.post("/create-task", createTask);
router.put("/push-answer", pushAnswerToTask);
router.get("/get-answers-of-task-by-id", getAnswersOfTaskByID)

module.exports = router;