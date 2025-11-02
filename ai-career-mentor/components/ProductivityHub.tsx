import React, { useState, useEffect, useCallback } from 'react';
import Card from './common/Card';
import { Play, Pause, Refresh, Check, Plus, Fire } from './common/Icons';

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

const ProductivityHub: React.FC = () => {
  const [duration, setDuration] = useState(25); // in minutes
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [isActive, setIsActive] = useState(false);
  const [isEditingTime, setIsEditingTime] = useState(false);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  
  const [streak, setStreak] = useState(0);

  // Load streak from localStorage on initial render
  useEffect(() => {
    const savedStreak = localStorage.getItem('pomodoroStreak');
    const lastDateStr = localStorage.getItem('lastPomodoroDate');
    
    if (savedStreak) {
      const today = new Date().toISOString().split('T')[0];
      const lastDate = new Date(lastDateStr || '');
      const todayDate = new Date(today);

      const diffTime = todayDate.getTime() - lastDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays > 1) {
        // More than one day has passed, reset streak
        setStreak(0);
        localStorage.setItem('pomodoroStreak', '0');
      } else {
        setStreak(parseInt(savedStreak, 10));
      }
    }
  }, []);

  const handleStreak = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    const lastDateStr = localStorage.getItem('lastPomodoroDate');
    let newStreak = streak;

    if (lastDateStr) {
      const lastDate = new Date(lastDateStr);
      const todayDate = new Date(today);
      const diffTime = todayDate.getTime() - lastDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }

    setStreak(newStreak);
    localStorage.setItem('pomodoroStreak', newStreak.toString());
    localStorage.setItem('lastPomodoroDate', today);
  }, [streak]);

  useEffect(() => {
    let interval: number | undefined = undefined;
    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      handleStreak();
      // In a real app: new Audio('/notification.mp3').play();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, handleStreak]);

  const toggleTimer = () => {
    if (timeLeft > 0) setIsActive(!isActive);
  };
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(duration * 60);
  };
  
  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDuration = parseInt(e.target.value, 10);
    if (!isNaN(newDuration) && newDuration > 0) {
      setDuration(newDuration);
      setTimeLeft(newDuration * 60);
    }
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
      setNewTask('');
    }
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };
  
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <Card title="Productivity Hub">
      <div className="flex flex-col space-y-4">
        {/* Pomodoro Timer */}
        <div className="text-center p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
          {isEditingTime && !isActive ? (
              <input 
                type="number"
                value={duration}
                onChange={handleDurationChange}
                onBlur={() => setIsEditingTime(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingTime(false)}
                className="w-32 text-center bg-transparent text-5xl font-mono font-bold text-primary-600 dark:text-primary-400 focus:outline-none"
                autoFocus
              />
          ) : (
            <p 
              className="text-5xl font-mono font-bold text-primary-600 dark:text-primary-400 cursor-pointer"
              onClick={() => !isActive && setIsEditingTime(true)}
            >
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </p>
          )}
          <p className="text-xs text-slate-400 mt-1">{!isActive && "Click time to edit"}</p>
          <div className="flex justify-center space-x-4 mt-3">
            <button onClick={toggleTimer} className="p-2 bg-slate-200 dark:bg-slate-700 rounded-full hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300">{isActive ? <Pause className="w-5 h-5"/> : <Play className="w-5 h-5"/>}</button>
            <button onClick={resetTimer} className="p-2 bg-slate-200 dark:bg-slate-700 rounded-full hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"><Refresh className="w-5 h-5"/></button>
          </div>
        </div>

        {/* Task Tracker */}
        <div>
          <div className="flex space-x-2">
            <input 
              type="text" 
              value={newTask} 
              onChange={(e) => setNewTask(e.target.value)} 
              placeholder="Add a daily goal..."
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              className="flex-grow bg-slate-100 dark:bg-slate-700 border-transparent rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button onClick={addTask} className="p-2 bg-primary-500 text-white rounded-md hover:bg-primary-600"><Plus className="w-5 h-5"/></button>
          </div>
          <div className="mt-2 space-y-1 max-h-24 overflow-y-auto">
            {tasks.map(task => (
              <div key={task.id} onClick={() => toggleTask(task.id)} className="flex items-center space-x-2 p-1.5 cursor-pointer rounded hover:bg-slate-100 dark:hover:bg-slate-700/50">
                <div className={`w-5 h-5 border-2 rounded ${task.completed ? 'bg-primary-500 border-primary-500' : 'border-slate-300 dark:border-slate-600'}`}>
                  {task.completed && <Check className="w-4 h-4 text-white"/>}
                </div>
                <span className={`text-sm ${task.completed ? 'line-through text-slate-400' : ''}`}>{task.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Streak */}
        <div className={`flex items-center justify-center space-x-2 p-2 rounded-lg transition-all ${streak > 0 ? 'bg-secondary-100 dark:bg-secondary-900/50' : 'bg-slate-100 dark:bg-slate-800/50'}`}>
            <Fire className={`w-6 h-6 transition-colors ${streak > 0 ? 'text-secondary-500' : 'text-slate-400'}`}/>
            <p className={`font-bold transition-colors ${streak > 0 ? 'text-secondary-600 dark:text-secondary-400' : 'text-slate-500'}`}>{streak > 0 ? `${streak} Day Streak!` : "Start a streak!"}</p>
        </div>
      </div>
    </Card>
  );
};

export default ProductivityHub;