import React from 'react';
import './_group.css';
import './_commandcenter.css';
import { LayoutDashboard, FolderKanban, CheckSquare, BrainCircuit, Settings, LogOut, Check, Clock, PlayCircle } from 'lucide-react';

export function CommandCenter() {
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="cc-container min-h-screen flex w-full">
      {/* Sidebar */}
      <aside className="cc-sidebar w-64 flex-shrink-0 flex flex-col">
        <div className="p-6 border-b border-[#334155]">
          <div className="flex items-center gap-2 cc-heading text-xl font-bold tracking-tight text-white">
            <BrainCircuit className="text-[#14B8A6]" size={24} />
            TaskPilot AI
          </div>
        </div>
        
        <nav className="flex-1 py-6 flex flex-col gap-1 px-3">
          <a href="#" className="cc-sidebar-item active flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium">
            <LayoutDashboard size={18} />
            Command Center
          </a>
          <a href="#" className="cc-sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium">
            <FolderKanban size={18} />
            Projects
          </a>
          <a href="#" className="cc-sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium">
            <CheckSquare size={18} />
            Tasks
          </a>
          <a href="#" className="cc-sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium">
            <BrainCircuit size={18} />
            AI Breakdown
          </a>
        </nav>
        
        <div className="p-4 border-t border-[#334155]">
          <a href="#" className="cc-sidebar-item flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium">
            <Settings size={18} />
            Settings
          </a>
          <a href="#" className="cc-sidebar-item flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium mt-1">
            <LogOut size={18} />
            Sign Out
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="p-6 pb-4 border-b border-[#334155] bg-[#0F172A] flex justify-between items-end flex-shrink-0">
          <div>
            <h1 className="cc-heading text-2xl font-bold text-white uppercase tracking-wider">Command Center</h1>
            <p className="text-[#94A3B8] text-sm mt-1">{currentDate}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10B981]"></span>
              </span>
              <span className="text-sm font-medium text-[#94A3B8] uppercase tracking-wide">System Online</span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          
          {/* KPIs */}
          <div className="grid grid-cols-4 gap-4">
            <div className="cc-card cc-stat-tile stat-projects p-5 rounded-lg flex flex-col justify-between h-28">
              <span className="text-sm font-medium text-[#94A3B8] uppercase tracking-wider">Active Projects</span>
              <span className="cc-number text-4xl font-bold text-white">3</span>
            </div>
            <div className="cc-card cc-stat-tile stat-tasks p-5 rounded-lg flex flex-col justify-between h-28">
              <span className="text-sm font-medium text-[#94A3B8] uppercase tracking-wider">Total Tasks</span>
              <span className="cc-number text-4xl font-bold text-white">13</span>
            </div>
            <div className="cc-card cc-stat-tile stat-completed p-5 rounded-lg flex flex-col justify-between h-28">
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium text-[#94A3B8] uppercase tracking-wider">Completed</span>
                <span className="text-xs font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded">54%</span>
              </div>
              <span className="cc-number text-4xl font-bold text-white">7</span>
            </div>
            <div className="cc-card cc-stat-tile stat-pending p-5 rounded-lg flex flex-col justify-between h-28">
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium text-[#94A3B8] uppercase tracking-wider">Pending</span>
                <span className="text-xs font-bold text-[#3B82F6] bg-[#3B82F6]/10 px-2 py-0.5 rounded">1 In Prog</span>
              </div>
              <span className="cc-number text-4xl font-bold text-white">5</span>
            </div>
          </div>

          {/* Lower Half */}
          <div className="grid grid-cols-3 gap-6">
            
            {/* Activity Timeline */}
            <div className="cc-card rounded-lg col-span-2 p-6 flex flex-col">
              <h2 className="cc-heading text-lg font-bold text-white uppercase tracking-wide mb-6">Recent Activity</h2>
              <div className="relative flex-1">
                <div className="cc-timeline-line"></div>
                <div className="space-y-6 relative z-10 pl-2">
                  <div className="flex gap-4">
                    <div className="cc-timeline-dot mt-0.5" data-status="Pending">
                      <Clock size={12} className="text-[#F59E0B]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Deploy to production</p>
                      <p className="text-xs text-[#94A3B8] mt-1">Pending • 10 mins ago</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="cc-timeline-dot mt-0.5" data-status="In Progress">
                      <PlayCircle size={12} className="text-[#3B82F6]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Build React dashboard UI</p>
                      <p className="text-xs text-[#94A3B8] mt-1">In Progress • 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="cc-timeline-dot mt-0.5" data-status="Completed">
                      <Check size={12} className="text-[#10B981]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">JWT Auth</p>
                      <p className="text-xs text-[#94A3B8] mt-1">Completed • 4 hours ago</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="cc-timeline-dot mt-0.5" data-status="Completed">
                      <Check size={12} className="text-[#10B981]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">DB Schema</p>
                      <p className="text-xs text-[#94A3B8] mt-1">Completed • Yesterday</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Breakdowns */}
            <div className="space-y-6 flex flex-col">
              {/* By Status */}
              <div className="cc-card rounded-lg p-5 flex-1">
                <h2 className="cc-heading text-sm font-bold text-white uppercase tracking-wide mb-4">By Status</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#94A3B8]">Completed</span>
                      <span className="cc-number text-white">7</span>
                    </div>
                    <div className="cc-progress-bar-bg">
                      <div className="cc-progress-bar-fill bg-[#10B981]" style={{ width: '53.8%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#94A3B8]">Pending</span>
                      <span className="cc-number text-white">5</span>
                    </div>
                    <div className="cc-progress-bar-bg">
                      <div className="cc-progress-bar-fill bg-[#F59E0B]" style={{ width: '38.4%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#94A3B8]">In Progress</span>
                      <span className="cc-number text-white">1</span>
                    </div>
                    <div className="cc-progress-bar-bg">
                      <div className="cc-progress-bar-fill bg-[#3B82F6]" style={{ width: '7.6%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* By Priority */}
              <div className="cc-card rounded-lg p-5 flex-1">
                <h2 className="cc-heading text-sm font-bold text-white uppercase tracking-wide mb-4">By Priority</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#94A3B8]">High</span>
                      <span className="cc-number text-white">5</span>
                    </div>
                    <div className="cc-progress-bar-bg">
                      <div className="cc-progress-bar-fill bg-[#F97316]" style={{ width: '38.4%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#94A3B8]">Medium</span>
                      <span className="cc-number text-white">4</span>
                    </div>
                    <div className="cc-progress-bar-bg">
                      <div className="cc-progress-bar-fill bg-[#EAB308]" style={{ width: '30.7%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#94A3B8]">Critical</span>
                      <span className="cc-number text-white">2</span>
                    </div>
                    <div className="cc-progress-bar-bg">
                      <div className="cc-progress-bar-fill bg-[#EF4444]" style={{ width: '15.3%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#94A3B8]">Low</span>
                      <span className="cc-number text-white">2</span>
                    </div>
                    <div className="cc-progress-bar-bg">
                      <div className="cc-progress-bar-fill bg-[#64748B]" style={{ width: '15.3%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
}