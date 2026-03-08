import React, { useState } from 'react';

const TaskInput = ({ onAddTask }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAddTask(text.trim());
      setText('');
    }
  };

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="task-input" 
        placeholder="Add a new task..." 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="add-btn" aria-label="Add task">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </button>
    </form>
  );
};

export default TaskInput;
