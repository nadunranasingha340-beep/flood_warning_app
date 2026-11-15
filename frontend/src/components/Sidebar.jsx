import { LayoutDashboard, FileText, Activity, SlidersHorizontal, ShieldAlert, Mail, ChevronRight, LogOut } from 'lucide-react';

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Basin Dashboard', icon: LayoutDashboard },
  { id: 'entry', label: 'Data Entry', icon: FileText },
  { id: 'predictions', label: 'Predictions Center', icon: Activity },
  { id: 'comparison', label: 'Actual vs Predict', icon: SlidersHorizontal },
  { id: 'xai', label: 'Explainable AI (XAI)', icon: ShieldAlert },
  { id: 'alerts', label: 'Alert Center & Email', icon: Mail },
];

export default function Sidebar({ activeTab, setActiveTab, onLogout, user }) {
  const username = user?.username || 'Operator';
  const email = user?.email || 'operator@daduruoya.gov.lk';

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen overflow-hidden">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-900/30">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight leading-none">Daduru Oya</h1>
            <p className="text-xs text-cyan-400 font-medium leading-tight">Flood Prediction AI</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-3 mb-3">Navigation</h2>
        {MENU_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                isActive
                  ? 'bg-cyan-600/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-900/20'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Profile Section */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/50 shrink-0">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 cursor-pointer transition-colors">
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-900/30">
            <span className="text-sm font-bold">{username.charAt(0).toUpperCase()}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{username}</p>
            <p className="text-xs text-slate-400 truncate">{email}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition-colors border border-transparent hover:border-red-500/30"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
