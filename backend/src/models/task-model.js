const mongoose = require("mongoose")
const Schema = mongoose.Schema;

const taskSchema = new Schema({
    type: {type: String, required: true},
    tasks: [{
        index: {type: Number, required: true},
        taskName: {type: String, required: true},
        givenAnswer: {type: String, required: true},
        correctAnswer: {type: String, required: true}
    }]
});

mongoose.exports = mongoose.model("Task", taskSchema)