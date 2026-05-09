import React from "react";
import "./_group.css";
import {
  LayoutDashboard,
  CheckCircle2,
  CircleDashed,
  Clock,
  FolderGit2,
  Bell,
  Search,
  Settings,
  Users,
  AlertCircle,
  ArrowRight
} from "lucide-react";

export function Scorecard() {
  const radius = 120;
  const stroke = 24;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (54 / 100) * circumference;

  return (
    <div className="flex h-screen w-full bg-white text-zinc-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');
      `}} />
      
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-zinc-200 bg-zinc-50 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="h-20 flex items-center px-8 border-b border-zinc-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-zinc-900 rounded flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">TaskPilot</span>
            </div>
          </div>
          <nav className="p-4 space-y-1 mt-4">
            <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
            <NavItem icon={<FolderGit2 size={20} />} label="Projects" />
            <NavItem icon={<CheckCircle2 size={20} />} label="Tasks" />
            <NavItem icon={<Users size={20} />} label="Team" />
          </nav>
        </div>
        <div className="p-4">
          <nav className="space-y-1">
            <NavItem icon={<Settings size={20} />} label="Settings" />
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-20 px-8 flex items-center justify-between border-b border-zinc-200 shrink-0">
          <h1 className="text-2xl font-bold tracking-tight">Executive Scorecard</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
              <Bell size={20} />
            </button>
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-800 font-bold ml-2">
              JD
            </div>
          </div>
        </header>

        <div className="p-8 lg:p-12 max-w-7xl mx-auto w-full space-y-12">
          
          {/* Hero Scorecard Section */}
          <section className="bg-white border border-zinc-200 rounded-3xl p-8 lg:p-12 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Left Stats */}
            <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
              <div>
                <div className="text-sm font-semibold uppercase tracking-widest text-zinc-500 mb-2">Projects</div>
                <div className="text-6xl font-bold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>3</div>
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-widest text-zinc-500 mb-2">Total Tasks</div>
                <div className="text-6xl font-bold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>13</div>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden lg:block w-px h-64 bg-zinc-200"></div>

            {/* Center Hero Ring */}
            <div className="flex-none flex flex-col items-center justify-center relative scale-110 my-4 lg:my-0">
              <svg
                height={radius * 2}
                width={radius * 2}
                className="transform -rotate-90"
              >
                <circle
                  stroke="#f4f4f5"
                  fill="transparent"
                  strokeWidth={stroke}
                  r={normalizedRadius}
                  cx={radius}
                  cy={radius}
                />
                <circle
                  stroke="#0d9488"
                  fill="transparent"
                  strokeWidth={stroke}
                  strokeDasharray={circumference + ' ' + circumference}
                  style={{ strokeDashoffset }}
                  strokeLinecap="round"
                  r={normalizedRadius}
                  cx={radius}
                  cy={radius}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-5xl font-extrabold text-teal-700" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  54<span className="text-3xl">%</span>
                </span>
                <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500 mt-2">
                  Completed
                </span>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden lg:block w-px h-64 bg-zinc-200"></div>

            {/* Right Stats */}
            <div className="flex-1 flex flex-col items-center lg:items-end text-center lg:text-right space-y-8">
              <div>
                <div className="text-sm font-semibold uppercase tracking-widest text-zinc-500 mb-2">Pending</div>
                <div className="text-6xl font-bold text-amber-500" style={{ fontFamily: "'JetBrains Mono', monospace" }}>5</div>
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-widest text-zinc-500 mb-2">In Progress</div>
                <div className="text-6xl font-bold text-blue-500" style={{ fontFamily: "'JetBrains Mono', monospace" }}>1</div>
              </div>
            </div>
            
          </section>

          {/* Two Columns Below */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Status Breakdown */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold tracking-tight border-b border-zinc-200 pb-4">Task Breakdown</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                  <div className="w-24 font-medium">Completed</div>
                  <div className="flex-1 h-3 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full" style={{ width: '54%' }}></div>
                  </div>
                  <div className="w-12 text-right font-bold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>7</div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-24 font-medium">Pending</div>
                  <div className="flex-1 h-3 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '38%' }}></div>
                  </div>
                  <div className="w-12 text-right font-bold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>5</div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <div className="w-24 font-medium">In Progress</div>
                  <div className="flex-1 h-3 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '8%' }}></div>
                  </div>
                  <div className="w-12 text-right font-bold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>1</div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-200 space-y-4">
                <div className="text-sm font-semibold uppercase tracking-widest text-zinc-500">By Priority</div>
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex flex-col items-center">
                    <span className="text-rose-700 font-bold text-2xl" style={{ fontFamily: "'JetBrains Mono', monospace" }}>2</span>
                    <span className="text-xs font-semibold text-rose-600 uppercase mt-1">Critical</span>
                  </div>
                  <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex flex-col items-center">
                    <span className="text-orange-700 font-bold text-2xl" style={{ fontFamily: "'JetBrains Mono', monospace" }}>5</span>
                    <span className="text-xs font-semibold text-orange-600 uppercase mt-1">High</span>
                  </div>
                  <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-xl flex flex-col items-center">
                    <span className="text-zinc-700 font-bold text-2xl" style={{ fontFamily: "'JetBrains Mono', monospace" }}>4</span>
                    <span className="text-xs font-semibold text-zinc-600 uppercase mt-1">Medium</span>
                  </div>
                  <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-xl flex flex-col items-center">
                    <span className="text-zinc-700 font-bold text-2xl" style={{ fontFamily: "'JetBrains Mono', monospace" }}>2</span>
                    <span className="text-xs font-semibold text-zinc-600 uppercase mt-1">Low</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold tracking-tight border-b border-zinc-200 pb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { id: 1, title: "Deploy to production", status: "Pending", time: "2 hours ago", color: "text-amber-600", bg: "bg-amber-100" },
                  { id: 2, title: "Build React dashboard UI", status: "In Progress", time: "4 hours ago", color: "text-blue-600", bg: "bg-blue-100" },
                  { id: 3, title: "JWT Auth implementation", status: "Completed", time: "Yesterday", color: "text-teal-600", bg: "bg-teal-100" },
                  { id: 4, title: "Database schema design", status: "Completed", time: "2 days ago", color: "text-teal-600", bg: "bg-teal-100" }
                ].map((item) => (
                  <div key={item.id} className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-200">
                    <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-400 shrink-0 mt-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {item.id}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-zinc-900 group-hover:text-teal-700 transition-colors">{item.title}</div>
                      <div className="text-sm text-zinc-500 mt-1">{item.time}</div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${item.bg} ${item.color}`}>
                      {item.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </section>

        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
        active 
          ? "bg-zinc-900 text-white shadow-md" 
          : "text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
