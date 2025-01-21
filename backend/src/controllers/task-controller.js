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

createTask = async (req, res) => {
    try{
       const {body, url} = req;
       const {type} = body;

       if(["bin2dec", "bin2hex", "dec2bin", "dec2hex", "hex2bin", "hex2dec"]
        .contains(type.toLowerCase())){
            Task.insertOne({
                type,
                tasks:[],
            })
        } else {
            res.status(400).json({
                message: "Invalid type selected in POST request"
            })
        }


    } catch (error){
        console.error("Error creating new task");
        return res.status(500).json({
            message: "Server error", error
        })
    }
}