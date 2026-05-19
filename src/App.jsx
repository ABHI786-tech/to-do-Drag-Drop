import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Column from './components/Column';

const DEFAULT_TASKS = [
  { id: 'task-1', text: '🎨 Design the premium dark theme dashboard UI mockups', status: 'new' },
  { id: 'task-2', text: '⚡ Implement core Drag and Drop HTML5 API handlers', status: 'processing' },
  { id: 'task-3', text: '📦 Deploy final build to production server', status: 'completed' }
];


function App() {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('taskflow_tasks');
    return savedTasks ? JSON.parse(savedTasks) : DEFAULT_TASKS;
  });


  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('taskflow_theme');
    return savedTheme ? JSON.parse(savedTheme) : true;
  });


  useEffect(() => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
  }, [tasks]);


  useEffect(() => {
    localStorage.setItem('taskflow_theme', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      status: 'new'
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const handleEditTask = (taskId, newText) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, text: newText } : t));
  };

  const handleMoveTask = (taskId, newStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };


  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-[#0b0f19] text-[#f8fafc]' : 'bg-[#f1f5f9] text-[#0f172a]'
      }`}>

      <div className="max-w-[1300px] w-full mx-auto px-4 py-8 md:py-12 flex flex-col gap-8 flex-1">

        <Header
          onAddTask={handleAddTask}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />


        <div className={`border rounded-2xl p-4 md:p-6 shadow-md flex flex-wrap justify-between items-center gap-4 transition-all duration-300 ${isDarkMode ? 'bg-[#111827]/70 border-white/10 shadow-black/20' : 'bg-white/80 border-slate-200 shadow-slate-200'
          }`}>
          <div className="flex flex-col gap-1.5 flex-1 min-w-[250px]">
            <span className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">
              Total Progress
            </span>
            <div className="flex items-center gap-4">
              <div className={`flex-1 h-2.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'
                }`}>
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
              <span className="font-bold text-sm">{completionPercentage}%</span>
            </div>
          </div>
          <div className="flex gap-6 text-sm text-[#94a3b8]">
            <span>Total Tasks: <strong className={isDarkMode ? 'text-white' : 'text-slate-900'}>{totalTasks}</strong></span>
            <span>Completed: <strong className={isDarkMode ? 'text-white' : 'text-slate-900'}>{completedTasks}</strong></span>
          </div>
        </div>


        <main className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <Column
            title="New Task"
            status="new"
            tasks={tasks.filter(t => t.status === 'new')}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
            onMoveTask={handleMoveTask}
            isDarkMode={isDarkMode}
          />
          <Column
            title="Processing"
            status="processing"
            tasks={tasks.filter(t => t.status === 'processing')}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
            onMoveTask={handleMoveTask}
            isDarkMode={isDarkMode}
          />
          <Column
            title="Completed"
            status="completed"
            tasks={tasks.filter(t => t.status === 'completed')}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
            onMoveTask={handleMoveTask}
            isDarkMode={isDarkMode}
          />
        </main>


        <footer className={`text-center py-6 text-xs text-[#94a3b8] border-t mt-auto ${isDarkMode ? 'border-white/10' : 'border-slate-200'
          }`}>
          <p>Made with ❤️ , Drag and Drop API & Tailwind CSS</p>
        </footer>

      </div>
    </div>
  );
}

export default App;
