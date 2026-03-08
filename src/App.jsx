import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('daily-todos');
    if (savedTasks) {
      try {
        return JSON.parse(savedTasks);
      } catch (e) {
        return [];
      }
    } else {
      return [
        { id: '1', text: 'Drink a glass of water', completed: false, date: new Date().toISOString() },
        { id: '2', text: 'Crush today\'s goals', completed: true, date: new Date().toISOString() }
      ];
    }
  });

  const [xp, setXp] = useState(() => {
    const savedXp = localStorage.getItem('daily-todos-xp');
    return savedXp ? parseInt(savedXp, 10) : 10;
  });

  useEffect(() => {
    localStorage.setItem('daily-todos', JSON.stringify(tasks));
    localStorage.setItem('daily-todos-xp', xp.toString());
  }, [tasks, xp]);

  // Derived state for gamification
  const level = Math.floor(xp / 100) + 1;
  const xpInCurrentLevel = xp % 100;
  const progressPercentage = xpInCurrentLevel; // Since 100 XP per level, it's a 1:1 map

  const fireConfetti = (isLevelUp) => {
    if (isLevelUp) {
      // Big celebration for level up
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#a855f7', '#ec4899', '#f43f5e', '#3b82f6', '#10b981']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#a855f7', '#ec4899', '#f43f5e', '#3b82f6', '#10b981']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    } else {
      // Small pop for standard complete
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#a855f7', '#ec4899', '#3b82f6'] // App theme colors
      });
    }
  };

  const addTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false,
      date: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const isNowCompleted = !task.completed;
        
        // Handle XP and Confetti
        if (isNowCompleted) {
          const newXp = xp + 15;
          const newLevel = Math.floor(newXp / 100) + 1;
          const isLevelUp = newLevel > level;
          
          setXp(newXp);
          fireConfetti(isLevelUp);
        } else {
          // Decrement XP but don't drop below 0
          setXp(Math.max(0, xp - 15));
        }

        return { ...task, completed: isNowCompleted };
      }
      return task;
    }));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const deleteTask = (id) => {
    const taskToDelete = tasks.find(t => t.id === id);
    if (!taskToDelete.completed) {
      // Small penalty for deleting an uncompleted task? Let's just remove it.
    }
    setTasks(tasks.filter(task => task.id !== id));
  };

  const tasksLeft = tasks.filter(t => !t.completed).length;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Daily Organizer</h1>
        
        {/* Gamification UI */}
        <div className="gamification-panel">
          <div className="level-badge">
            <span className="level-label">LVL</span>
            <span className="level-value">{level}</span>
          </div>
          <div className="progress-bar-container">
            <div className="progress-stats">
              <span className="xp-text">{xp} Total XP</span>
              <span className="xp-next">{100 - xpInCurrentLevel} XP to Next Lvl</span>
            </div>
            <div className="progress-track" title={`${xpInCurrentLevel}%`}>
              <div 
                className="progress-fill" 
                style={{ width: `${progressPercentage}%` }}
              >
                <div className="progress-glow"></div>
              </div>
            </div>
          </div>
        </div>

        <p className="task-stats">
          {tasksLeft} {tasksLeft === 1 ? 'task' : 'tasks'} remaining today
        </p>
      </header>
      
      <TaskInput onAddTask={addTask} />
      
      <div className="tasks-container">
        <TaskList 
          tasks={tasks} 
          onToggle={toggleTask} 
          onEdit={editTask}
          onDelete={deleteTask} 
        />
      </div>
    </div>
  );
}

export default App;
