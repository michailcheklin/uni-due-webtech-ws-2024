const express = require("express");
const { getAllTasks } = require("../task-controller"); 

const router = express.Router();

router.get("/get-all-tasks", getAllTasks);

module.exports = router;