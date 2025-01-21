const express = require("express");
const { getAllTasks, createTask } = require("../controllers/task-controller"); 

const router = express.Router();

router.get("/get-all-tasks", getAllTasks);
router.post("/create-task", createTask)

module.exports = router;