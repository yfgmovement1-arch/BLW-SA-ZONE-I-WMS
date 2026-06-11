import { 
  LayoutDashboard, 
  Church, 
  FileText, 
  Users, 
  Wallet, 
  UserCog, 
  Plus, 
  Settings, 
  LogOut,
  Award,
  X 
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  isOpen?: boolean;
  onClose?: () => void;
  userRole?: string;
  onLogout?: () => void;
}

export default function Sidebar({ 
  activeView, 
  onViewChange, 
  isOpen = false, 
  onClose,
  userRole = 'Zonal Representative',
  onLogout
}: SidebarProps) {
  // Define full base menu items
  const allMenuItems = [
    { id: 'dashboard' as ViewType, name: 'Dashboard', icon: LayoutDashboard },
    { id: 'registry' as ViewType, name: 'Church Registry', icon: Church },
    { id: 'submissions' as ViewType, name: 'Report Submissions', icon: FileText },
    { id: 'soul-winning' as ViewType, name: 'Soul Winning Tracker', icon: Users },
    { id: 'pastors' as ViewType, name: 'Pastor Database', icon: Award },
    { id: 'finance' as ViewType, name: 'Finance Portal', icon: Wallet },
    { id: 'users' as ViewType, name: 'User Management', icon: UserCog },
  ];

  // Filter menu items based on Role Based Access Control
  const menuItems = allMenuItems.filter((item) => {
    if (userRole === 'Zonal Cell Leader') {
      // Cell leaders only do submissions, tracking, and view dashboard
      return ['dashboard', 'submissions', 'soul-winning'].includes(item.id);
    }
    if (userRole === 'Group Pastor') {
      // Group pastors can manage local churches but not finances/global users
      return ['dashboard', 'registry', 'submissions', 'soul-winning', 'pastors'].includes(item.id);
    }
    // Zonal Representative gets all routes
    return true;
  });

  // Check if settings access is authorized
  const hasSettingsAccess = userRole === 'Zonal Representative';

  return (
    <>
      {/* Mobile backdrop shadow under-drawer */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 bg-[#001e40]/30 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
        />
      )}

      <aside className={`fixed left-0 top-0 h-screen w-[240px] bg-white border-r border-[#c3c6d1] flex flex-col p-4 gap-2 z-50 shadow-sm transition-transform duration-300 md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="mb-6 px-2 flex justify-between items-center">
          <div>
            <h1 className="font-sans text-xl font-extrabold text-[#001e40]">Zonal Admin</h1>
            <p className="text-xs font-bold tracking-wider uppercase text-[#737780]">SA ZONE I</p>
          </div>
          {onClose && (
            <button 
              type="button"
              onClick={onClose} 
              className="p-1.5 text-[#43474f] hover:bg-[#f0f3ff] rounded-full md:hidden cursor-pointer shrink-0"
              aria-label="Close sidebar panel"
            >
              <X size={16} />
            </button>
          )}
        </div>

      <nav className="flex-1 flex flex-col gap-1">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-[1.01] text-left cursor-pointer ${
                isActive
                  ? 'bg-[#003366] text-white shadow-sm font-bold'
                  : 'text-[#43474f] hover:bg-[#e7eeff] hover:text-[#001e40]'
              }`}
            >
              <IconComponent size={18} className={isActive ? 'text-white' : 'text-[#737780]'} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-[#c3c6d1] flex flex-col gap-1">
        <button
          onClick={() => onViewChange('submissions')}
          className="mb-4 w-full bg-[#fcd400] text-[#001e40] py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#e6bf00] transition-colors cursor-pointer shadow-sm active:scale-95 duration-100"
        >
          <Plus size={18} />
          <span className="text-sm font-bold">New Submission</span>
        </button>

        {hasSettingsAccess && (
          <button
            onClick={() => onViewChange('settings')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 text-left cursor-pointer ${
              activeView === 'settings'
                ? 'bg-[#003366] text-white'
                : 'text-[#43474f] hover:bg-[#e7eeff]'
            }`}
          >
            <Settings size={18} className="text-[#737780]" />
            <span>Settings</span>
          </button>
        )}

        <button
          onClick={() => onLogout?.()}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#ba1a1a] hover:bg-[#ffdad6] transition-all duration-200 text-left cursor-pointer"
        >
          <LogOut size={18} className="text-[#ba1a1a]" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
    </>
  );
}
