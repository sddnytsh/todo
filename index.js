const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors")

const Todo = require("./models/Todo");

const app = express();
const port = 5000;

app.use(cors())

mongoose.connect("mongodb://localhost:27017/todo", {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

mongoose.connection.on("connected", () => {
    console.log("Connected to MongoDB");
});

mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err);
});

app.use(bodyParser.json());

app.get("/todos", async (req, res) => {
    console.log("get")
    try {
        const todos = await Todo.find();
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: "Error fetching todos", error });
    }
});

app.post("/todos", async (req, res) => {
    console.log("post")
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ message: "Text is required" });
    }

    try {
        const newTodo = new Todo({ text });
        const savedTodo = await newTodo.save();
        res.status(201).json(savedTodo);
    } catch (error) {
        res.status(500).json({ message: "Error adding todo", error });
    }
});

app.delete("/todos/:id", async (req, res) => {
    console.log("delete")
    const { id } = req.params;

    try {
        const deletedTodo = await Todo.findByIdAndDelete(id);
        if (!deletedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.json({ message: "Todo deleted", deletedTodo });
    } catch (error) {
        res.status(500).json({ message: "Error deleting todo", error });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});