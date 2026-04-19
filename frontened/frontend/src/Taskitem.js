import React, { useState } from 'react';

function TaskItem({ task, deleteTask, updateTask }) {
  const [edit, setEdit] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  return (
    <div className="task">
      {edit ? (
        <>
          <input 
            value={newTitle} 
            onChange={(e) => setNewTitle(e.target.value)} 
          />
          <button onClick={() => {
            updateTask(task.id, newTitle);
            setEdit(false);
          }}>Save</button>
        </>
      ) : (
        <>
          <span>{task.title}</span>
          <button onClick={() => setEdit(true)}>Edit</button>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </>
      )}
    </div>
  );
}

export default TaskItem;