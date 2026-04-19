const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const FILE = 'tasks.json';

// Read tasks
const readTasks = () => {
    try {
        const data = fs.readFileSync(FILE);
        return JSON.parse(data);
    } catch {
        return [];
    }
};

// Write tasks
const writeTasks = (tasks) => {
    fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
};

// GET all tasks
app.get('/tasks', (req, res) => {
    const tasks = readTasks();
    res.json(tasks);
});

// POST add task
app.post('/tasks', (req, res) => {
    const tasks = readTasks();
    const newTask = {
        id: Date.now(),
        title: req.body.title
    };
    tasks.push(newTask);
    writeTasks(tasks);
    res.json(newTask);
});

// PUT update task
app.put('/tasks/:id', (req, res) => {
    let tasks = readTasks();
    const id = parseInt(req.params.id);

    tasks = tasks.map(task =>
        task.id === id ? { ...task, title: req.body.title } : task
    );

    writeTasks(tasks);
    res.json({ message: "Task updated" });
});

// DELETE task
app.delete('/tasks/:id', (req, res) => {
    let tasks = readTasks();
    const id = parseInt(req.params.id);

    tasks = tasks.filter(task => task.id !== id);
    writeTasks(tasks);

    res.json({ message: "Task deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});