import React from 'react';
import './_group.css';

export function DarkTerminal() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-300 text-sm leading-tight p-6 flex flex-col md:flex-row gap-12 selection:bg-[#00b4d8] selection:text-[#0d1117] font-jetbrains">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap');
        .font-jetbrains {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>
      
      {/* Sidebar */}
      <aside className="w-full md:w-48 shrink-0 flex flex-col gap-4">
        <div className="text-[#00b4d8] font-bold">SYSTEM_NAV</div>
        <nav className="flex flex-col gap-1">
          <a href="#" className="text-[#4ade80] hover:text-[#4ade80] whitespace-pre">{'> dashboard'}</a>
          <a href="#" className="text-gray-500 hover:text-gray-300 whitespace-pre">{'  projects'}</a>
          <a href="#" className="text-gray-500 hover:text-gray-300 whitespace-pre">{'  tasks'}</a>
          <a href="#" className="text-gray-500 hover:text-gray-300 whitespace-pre">{'  settings'}</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-[#00b4d8] font-bold uppercase tracking-widest text-lg">TERMINAL_STATUS</h1>
          <div className="h-px bg-gray-800 w-full" />
        </header>

        <div className="flex flex-col md:flex-row gap-16">
          {/* Readout List */}
          <section className="flex flex-col gap-1 min-w-[320px]">
            <div className="text-gray-500 mb-3">-- metrics --</div>
            <div className="flex justify-between"><span>projects</span><span>03</span></div>
            <div className="flex justify-between"><span>tasks</span><span>13</span></div>
            <div className="flex justify-between items-center mt-2">
              <span>completed</span>
              <span className="flex items-center gap-4">
                <span className="text-[#4ade80]">07</span>
                <span className="text-[#00b4d8]">54%</span>
              </span>
            </div>
            {/* Glowing progress bar */}
            <div className="w-full h-[2px] bg-gray-800 mt-1 mb-3">
              <div className="h-full bg-[#00b4d8]" style={{ width: '54%', boxShadow: '0 0 8px #00b4d8' }} />
            </div>
            <div className="flex justify-between"><span>in_progress</span><span>01</span></div>
            <div className="flex justify-between"><span>pending</span><span>05</span></div>
          </section>

          {/* ASCII Bar Chart */}
          <section className="flex flex-col gap-1">
            <div className="text-gray-500 mb-3">-- breakdown --</div>
            <div className="flex gap-4">
              <span className="w-24">Completed</span>
              <span className="text-[#4ade80] tracking-widest">████████░░</span>
              <span className="w-4 text-right">7</span>
            </div>
            <div className="flex gap-4">
              <span className="w-24">Pending</span>
              <span className="text-gray-500 tracking-widest">██████░░░░</span>
              <span className="w-4 text-right">5</span>
            </div>
            <div className="flex gap-4">
              <span className="w-24">In Prog</span>
              <span className="text-[#00b4d8] tracking-widest">█░░░░░░░░░</span>
              <span className="w-4 text-right">1</span>
            </div>
          </section>
        </div>

        {/* Log Feed */}
        <section className="flex flex-col gap-1 mt-6 w-full overflow-x-auto">
          <div className="text-gray-500 mb-3">-- log_feed --</div>
          <div className="whitespace-pre text-gray-300">
            <span className="text-[#4ade80]">[DONE]</span> 2026-05-09 JWT auth implemented  |  project: TaskPilot AI
          </div>
          <div className="whitespace-pre text-gray-300">
            <span className="text-[#00b4d8]">[WIP ]</span> 2026-05-09 React dashboard UI  |  project: TaskPilot AI
          </div>
          <div className="whitespace-pre text-gray-300">
            <span className="text-[#4ade80]">[DONE]</span> 2026-05-08 DB schema pushed  |  project: API v2
          </div>
          <div className="whitespace-pre text-gray-300">
            <span className="text-[#4ade80]">[DONE]</span> 2026-05-07 Initial commit  |  project: Core System
          </div>
        </section>
        
        {/* Blinking cursor */}
        <div className="mt-8">
          <span className="text-[#4ade80] animate-pulse text-lg">█</span>
        </div>
      </main>
    </div>
  );
}
