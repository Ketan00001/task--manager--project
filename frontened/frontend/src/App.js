import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import './App.css';

const API = "http://localhost:5000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  // Add task
  const addTask = async (title) => {
  await axios.post(API, { title });

  fetchTasks();
};
  // Delete task
  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  // Update task
  const updateTask = async (id, title) => {
    await axios.put(`${API}/${id}`, { title });
    fetchTasks();
  };


  return (
    <div className="container">
      <h1>📝 Task Manager</h1>
     <p>Total Tasks: {tasks.length}</p>
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} deleteTask={deleteTask} updateTask={updateTask} />
    </div>
  );
}

export default App;