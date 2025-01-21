const Task = require("../models/task-model")


/* Returns the list of all tasks in the database
Relevant for calculating the stats */
getAllTasks = async (req, res) => {
    try{
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error){
        console.error("Error fetching the list of all tasks");
        return res.status(500).json({
            message: "Server error", error
        })
    }
}