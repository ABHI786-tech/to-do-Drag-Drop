import React, { useState } from 'react';
import TaskCard from './TaskCard';


const Column = ({ title, status, tasks, onDeleteTask, onEditTask, onMoveTask, isDarkMode }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onMoveTask(taskId, status);
    }
  };

  const getThemeClasses = () => {
    switch (status) {
      case 'new':
        return {
          borderAccent: 'border-t-status-new',
          badge: 'bg-blue-500/15 text-blue-500',
          glow: 'hover:shadow-blue-500/5',
          dragAccent: 'border-blue-500/40'
        };
      case 'processing':
        return {
          borderAccent: 'border-t-status-proc',
          badge: 'bg-amber-500/15 text-amber-500',
          glow: 'hover:shadow-amber-500/5',
          dragAccent: 'border-amber-500/40'
        };
      case 'completed':
        return {
          borderAccent: 'border-t-status-comp',
          badge: 'bg-emerald-500/15 text-emerald-500',
          glow: 'hover:shadow-emerald-500/5',
          dragAccent: 'border-emerald-500/40'
        };
      default:
        return {};
    }
  };

  const theme = getThemeClasses();

  return (
    <div
      className={`flex flex-col gap-4 border-t-[5px] border-x border-b rounded-3xl p-6 shadow-md transition-all duration-300 min-h-[500px] ${theme.borderAccent
        } ${isDragOver
          ? `border-dashed scale-[1.01] ${theme.dragAccent} ${isDarkMode ? 'bg-white/5' : 'bg-slate-200/40'}`
          : `${isDarkMode ? 'bg-[#111827]/70 border-white/10 shadow-black/20' : 'bg-white/80 border-slate-200 shadow-slate-200'}`
        } ${theme.glow}`}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >

      <div className={`flex justify-between items-center border-b pb-3 mb-1 ${isDarkMode ? 'border-white/10' : 'border-slate-200'
        }`}>
        <h3 className={`font-heading text-base font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'
          }`}>
          {title}
        </h3>
        <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full min-w-[25px] text-center ${theme.badge
          }`}>
          {tasks.length}
        </span>
      </div>


      <div className="flex flex-col gap-3 flex-1 overflow-y-auto max-h-[600px] p-0.5">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onEdit={onEditTask}
              isDarkMode={isDarkMode}
            />
          ))
        ) : (

          <div className={`flex flex-col items-center justify-center py-10 px-4 border-2 border-dashed rounded-2xl text-center gap-2 min-h-[160px] my-auto transition-all ${isDarkMode ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-400'
            }`}>
            <div className="text-3xl opacity-60 animate-[bounce_2s_infinite_ease-in-out]">📂</div>
            <p className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>No tasks here</p>
            <span className="text-xs opacity-70 max-w-[180px] leading-relaxed">
              Drag tasks here to update status
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;
