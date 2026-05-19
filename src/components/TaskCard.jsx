import React, { useState, useRef, useEffect } from 'react';

const TaskCard = ({ task, onDelete, onEdit, isDarkMode }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const editInputRef = useRef(null);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [isEditing]);

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    setTimeout(() => {
      e.target.classList.add('dragging');
    }, 0);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
  };

  const handleSave = () => {
    if (editText.trim() && editText.trim() !== task.text) {
      onEdit(task.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`relative flex flex-col gap-4 border rounded-2xl p-4 shadow-sm cursor-grab select-none transition-all duration-300 group hover:-translate-y-0.5 ${isDarkMode
          ? 'bg-slate-800/60 border-white/10 shadow-black/10 hover:border-white/20 hover:shadow-black/30'
          : 'bg-white border-slate-200 shadow-slate-100 hover:border-slate-300 hover:shadow-slate-200/50'
        }`}
      draggable={!isEditing}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >

      <div
        className="absolute top-3.5 right-3.5 text-[#94a3b8] opacity-35 group-hover:opacity-90 transition-opacity duration-200 cursor-grab"
        title="Drag Card"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="5" r="1"></circle>
          <circle cx="9" cy="12" r="1"></circle>
          <circle cx="9" cy="19" r="1"></circle>
          <circle cx="15" cy="5" r="1"></circle>
          <circle cx="15" cy="12" r="1"></circle>
          <circle cx="15" cy="19" r="1"></circle>
        </svg>
      </div>


      <div className="w-full pr-6">
        {isEditing ? (
          <input
            ref={editInputRef}
            type="text"
            className={`w-full bg-transparent border border-blue-500 rounded-lg px-2.5 py-1.5 text-sm outline-none ring-4 ring-blue-500/15 font-medium ${isDarkMode ? 'text-white bg-slate-900/60' : 'text-slate-900 bg-white'
              }`}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <p
            className={`text-sm font-medium leading-relaxed cursor-text break-words select-text ${isDarkMode ? 'text-white' : 'text-slate-800'
              }`}
            onDoubleClick={() => setIsEditing(true)}
            title="Double-click to edit task"
          >
            {task.text}
          </p>
        )}
      </div>


      <div className={`flex justify-end gap-1.5 border-t pt-2.5 transition-all duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 ${isDarkMode ? 'border-white/10' : 'border-slate-100'
        }`}>
        {isEditing ? (
          <button
            className={`p-1.5 text-sm rounded-lg transition-all duration-150 inline-flex items-center justify-center hover:scale-110 ${isDarkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-100'
              }`}
            onClick={handleSave}
            title="Save Task"
          >
            💾
          </button>
        ) : (
          <button
            className={`p-1.5 text-sm rounded-lg transition-all duration-150 inline-flex items-center justify-center hover:scale-110 ${isDarkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-100'
              }`}
            onClick={() => setIsEditing(true)}
            title="Edit Task"
          >
            ✏️
          </button>
        )}
        <button
          className={`p-1.5 text-sm rounded-lg transition-all duration-150 inline-flex items-center justify-center hover:scale-110 ${isDarkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-100'
            }`}
          onClick={() => onDelete(task.id)}
          title="Delete Task"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
