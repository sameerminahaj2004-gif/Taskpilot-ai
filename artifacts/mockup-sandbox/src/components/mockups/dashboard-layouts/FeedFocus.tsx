import React from 'react';
import { 
  CheckCircle2, 
  CircleDashed, 
  Clock, 
  LayoutDashboard, 
  ListTodo, 
  LogOut, 
  PieChart, 
  Settings, 
  User,
  Zap,
  MoreHorizontal,
  FolderKanban,
  Flag
} from 'lucide-react';
import './_group.css';

// SVG Donut Chart Component
const DonutChart = ({ data, size = 160, strokeWidth = 24 }: { 
  data: { label: string; value: number; color: string }[], 
  size?: number, 
  strokeWidth?: number 
}) => {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);
  let currentOffset = 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {data.map((item, i) => {
          const dashArray = (item.value / total) * circumference;
          const strokeDasharray = `${dashArray} ${circumference}`;
          const strokeDashoffset = -currentOffset;
          currentOffset += dashArray;
          
          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={item.color}
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-in-out"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className="text-2xl font-bold text-slate-800">{total}</span>
        <span className="text-xs text-slate-500 uppercase tracking-wider">Total</span>
      </div>
    </div>
  );
};

export function FeedFocus() {
  const feedItems = [
    {
      id: 1,
      title: "Deploy to production",
      project: "Infra Redesign",
      status: "Pending",
      statusColor: "border-l-red-500",
      badgeColor: "bg-red-100 text-red-700",
      priority: "Critical",
      time: "2h ago",
      icon: Clock
    },
    {
      id: 2,
      title: "Build React dashboard UI",
      project: "TaskPilot v2",
      status: "In Progress",
      statusColor: "border-l-amber-500",
      badgeColor: "bg-amber-100 text-amber-700",
      priority: "High",
      time: "4h ago",
      icon: CircleDashed
    },
    {
      id: 3,
      title: "JWT Auth",
      project: "Backend API",
      status: "Completed",
      statusColor: "border-l-teal-500",
      badgeColor: "bg-teal-100 text-teal-700",
      priority: "Medium",
      time: "1d ago",
      icon: CheckCircle2
    },
    {
      id: 4,
      title: "DB Schema",
      project: "Backend API",
      status: "Completed",
      statusColor: "border-l-teal-500",
      badgeColor: "bg-teal-100 text-teal-700",
      priority: "High",
      time: "2d ago",
      icon: CheckCircle2
    }
  ];

  const statusData = [
    { label: "Completed", value: 7, color: "#14b8a6" }, // teal-500
    { label: "Pending", value: 5, color: "#ef4444" },   // red-500
    { label: "In Progress", value: 1, color: "#f59e0b" } // amber-500
  ];

  const priorityData = [
    { label: "Critical", value: 2, color: "#ef4444" }, // red-500
    { label: "High", value: 5, color: "#f97316" },     // orange-500
    { label: "Medium", value: 4, color: "#3b82f6" },   // blue-500
    { label: "Low", value: 2, color: "#94a3b8" }       // slate-400
  ];

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      
      {/* Sidebar Nav */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
              <Zap size={18} />
            </div>
            <span className="font-bold text-lg tracking-tight">TaskPilot AI</span>
          </div>
        </div>
        <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-2">Menu</div>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md bg-slate-900 text-white font-medium text-sm transition-colors">
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors">
            <FolderKanban size={18} />
            Projects
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors">
            <ListTodo size={18} />
            Tasks
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors">
            <PieChart size={18} />
            AI Breakdown
          </button>
        </div>
        <div className="p-4 border-t border-slate-100 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors">
            <Settings size={18} />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors">
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Header / Top Stats Strip */}
        <header className="bg-white border-b border-slate-200 shrink-0">
          <div className="flex items-center justify-between px-8 py-4">
            <h1 className="text-xl font-bold text-slate-800">Activity Feed</h1>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
                <Settings size={20} />
              </button>
              <div className="w-9 h-9 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700">
                <User size={18} />
              </div>
            </div>
          </div>
          
          {/* Minimal Stats Pills */}
          <div className="px-8 pb-3 flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full text-slate-700 font-medium border border-slate-200/60">
              <FolderKanban size={14} className="text-slate-500" />
              <span>3 Active Projects</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full text-slate-700 font-medium border border-slate-200/60">
              <ListTodo size={14} className="text-slate-500" />
              <span>13 Total Tasks</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-teal-50 rounded-full text-teal-800 font-medium border border-teal-200/60">
              <CheckCircle2 size={14} className="text-teal-600" />
              <span>7 Completed (54%)</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 rounded-full text-red-800 font-medium border border-red-200/60">
              <CircleDashed size={14} className="text-red-600" />
              <span>5 Pending</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
            
            {/* Left Column: Feed (70%) */}
            <div className="lg:w-[70%] space-y-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Zap size={18} className="text-indigo-500" />
                  Recent Updates
                </h2>
                <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {feedItems.map((item) => (
                  <div key={item.id} className={`bg-white rounded-lg shadow-sm border border-slate-200 border-l-[4px] ${item.statusColor} p-5 hover:shadow-md transition-shadow`}>
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${item.badgeColor}`}>
                            {item.status}
                          </span>
                          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Flag size={12} className={item.priority === 'Critical' || item.priority === 'High' ? 'text-slate-600' : 'text-slate-400'} />
                            {item.priority}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1 ml-auto md:ml-0">
                            <Clock size={12} />
                            {item.time}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 leading-tight mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-500 font-medium">
                          in <span className="text-slate-700">{item.project}</span>
                        </p>
                      </div>
                      <div className="shrink-0 flex items-center gap-2">
                        <button className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-md transition-colors">
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Sticky Sidebar (30%) */}
            <div className="lg:w-[30%]">
              <div className="sticky top-0 space-y-6">
                
                {/* Status Breakdown Card */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6 flex items-center gap-2">
                    <PieChart size={16} className="text-slate-400" />
                    Status
                  </h3>
                  <div className="flex flex-col items-center justify-center">
                    <DonutChart data={statusData} size={180} strokeWidth={24} />
                    
                    <div className="w-full mt-8 space-y-3">
                      {statusData.map((stat, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stat.color }}></div>
                            <span className="font-medium text-slate-600">{stat.label}</span>
                          </div>
                          <span className="font-bold text-slate-800">{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Priority Breakdown Card */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6 flex items-center gap-2">
                    <Flag size={16} className="text-slate-400" />
                    Priority
                  </h3>
                  <div className="flex flex-col items-center justify-center">
                    <DonutChart data={priorityData} size={180} strokeWidth={24} />
                    
                    <div className="w-full mt-8 space-y-3">
                      {priorityData.map((stat, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stat.color }}></div>
                            <span className="font-medium text-slate-600">{stat.label}</span>
                          </div>
                          <span className="font-bold text-slate-800">{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}
