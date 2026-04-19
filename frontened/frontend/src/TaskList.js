import React from 'react';
import TaskItem from './Taskitem';

function TaskList({ tasks, deleteTask, updateTask }) {
  return (
    <div>
      {tasks.length === 0 ? (
        <p>No tasks yet 🚀</p>
      ) : (
        tasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            deleteTask={deleteTask} 
            updateTask={updateTask} 
          />
        ))
      )}
    </div>
  );
}
export default TaskList;