import React, { useState } from 'react';

const Header = ({ onAddTask, isDarkMode, toggleDarkMode }) => {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    onAddTask(taskText.trim());
    setTaskText('');
  };

  return (
    <header className={`flex flex-col gap-6 border rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-lg transition-all duration-300 relative overflow-hidden ${isDarkMode ? 'bg-[#111827]/70 border-white/10 shadow-black/20' : 'bg-white/80 border-slate-200 shadow-slate-200'
      }`}>


      {isDarkMode && (
        <div className="absolute -top-20 -right-20 w-[250px] h-[250px] bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none z-0 blur-3xl"></div>
      )}

      <div className="flex justify-between items-center flex-wrap gap-4 z-10">


        <div className="flex items-center gap-4 group">
          <div className={`flex items-center justify-center w-[52px] h-[52px] rounded-2xl border transition-all duration-300 shadow-md group-hover:rotate-[5deg] group-hover:scale-105 group-hover:border-blue-500/50 ${isDarkMode ? 'bg-blue-500/10 border-blue-500/30 shadow-blue-500/5' : 'bg-blue-50 border-blue-200 shadow-blue-100'
            }`}>
            <svg
              className="w-6 h-6 text-blue-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" className="opacity-15 stroke-blue-500 fill-blue-500/10" />
              <path d="m9 12 2 2 4-4" className="stroke-dasharray-[20] stroke-dashoffset-0 animate-[drawCheck_2.5s_ease-in-out_infinite_alternate]" />
            </svg>
          </div>

          <div className="flex flex-col">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent leading-none">
              Too Doo List
            </h1>
            <p className="text-xs md:text-sm text-[#94a3b8] font-medium mt-1">
              Move tasks from idea to completion
            </p>
          </div>
        </div>


        <div className={`flex items-center gap-3 border px-3 py-1.5 rounded-full transition-all duration-300 hover:border-blue-500/30 ${isDarkMode ? 'bg-[#0f172a]/50 border-white/10' : 'bg-slate-200/50 border-slate-300'
          }`}>


          <button
            onClick={toggleDarkMode}
            className={`relative w-11 h-6 rounded-full cursor-pointer transition-all duration-300 outline-none ${isDarkMode ? 'bg-blue-500' : 'bg-slate-300'
              }`}
            aria-label="Toggle Theme"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-md transition-all duration-300 ${isDarkMode ? 'translate-x-5' : 'translate-x-0'
              }`}></span>
          </button>
        </div>
      </div>


      <form onSubmit={handleSubmit} className="w-full z-10">
        <div className={`flex items-center border rounded-2xl pl-4 pr-1.5 py-1.5 gap-3 transition-all duration-300 shadow-md focus-within:border-blue-500/50 focus-within:ring-4 focus-within:ring-blue-500/15 group ${isDarkMode ? 'bg-slate-800/60 border-white/10 focus-within:bg-[#0b0f19]' : 'bg-[#f8fafc] border-slate-200 focus-within:bg-white'
          }`}>
          <div className="flex items-center justify-center text-[#94a3b8] opacity-60 group-focus-within:text-blue-500 group-focus-within:opacity-100 transition-colors duration-200">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>

          <input
            type="text"
            placeholder="Add a new task..."
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            className={`flex-1 bg-transparent border-none text-sm font-medium outline-none placeholder:text-[#94a3b8] placeholder:opacity-70 ${isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            maxLength={100}
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold text-xs md:text-sm px-5 py-2.5 rounded-xl cursor-pointer flex items-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 active:translate-y-0 hover:gap-3 group/btn"
          >
            <span>Add Task</span>
            {/* <svg
              className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg> */}
          </button>
        </div>
      </form>

    </header>
  );
};

export default Header;
