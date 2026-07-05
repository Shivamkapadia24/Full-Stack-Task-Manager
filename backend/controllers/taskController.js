const Task = require("../models/Task");

// Create Task
const createTask = async (req, res) => {
    try {

        const { title, description, status, dueDate } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required."
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            dueDate,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

// Get Logged-in User Tasks
const getTasks = async (req, res) => {

    try {

        const tasks = await Task.find({
            user: req.user.id
        }).sort({
            createdAt: -1
        });

        res.status(200).json(tasks);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// Update Task
const updateTask = async (req, res) => {

    try {

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        task.title = req.body.title;
        task.description = req.body.description;
        task.status = req.body.status;
        task.dueDate = req.body.dueDate;

        await task.save();

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

// Delete Task
const deleteTask = async (req, res) => {

    try {

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        await task.deleteOne();

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};