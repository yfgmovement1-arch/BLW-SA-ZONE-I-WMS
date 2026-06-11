import { Search, Bell, HelpCircle, Menu } from 'lucide-react';

interface HeaderProps {
  title: string;
  searchPlaceholder?: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  userRole?: string;
  userName?: string;
  onMenuToggle?: () => void;
}

export default function Header({
  title,
  searchPlaceholder = 'Search zone records...',
  searchQuery,
  onSearchChange,
  userRole = 'Zonal Head',
  userName = 'Pastor David Banda',
  onMenuToggle,
}: HeaderProps) {
  return (
    <header className="flex justify-between items-center px-3 sm:px-4 md:px-6 py-3 sm:py-4 w-full sticky top-0 z-40 bg-white border-b border-[#c3c6d1] shadow-sm backdrop-blur-md">
      <div className="flex items-center gap-2 min-w-0">
        {onMenuToggle && (
          <button 
            type="button"
            onClick={onMenuToggle}
            className="p-1.5 text-[#001e40] hover:bg-[#f0f3ff] rounded-lg transition-colors md:hidden cursor-pointer shrink-0"
            aria-label="Toggle Menu"
          >
            <Menu size={20} />
          </button>
        )}
        <h2 className="text-xs sm:text-sm md:text-lg lg:text-2xl font-extrabold text-[#001e40] line-clamp-1 leading-snug truncate">{title}</h2>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
        {/* Search Bar - Hidden on mobile */}
        <div className="relative hidden md:block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737780]">
            <Search size={16} />
          </span>
          <input
            className="pl-10 pr-4 py-1.5 bg-[#f0f3ff] border-none rounded-full text-xs md:text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#003366] w-40 md:w-48 lg:w-64 text-[#111c2c]"
            placeholder={searchPlaceholder}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Action Widgets */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            className="p-1.5 text-[#43474f] hover:bg-[#f0f3ff] rounded-full transition-colors relative cursor-pointer shrink-0"
            onClick={() => alert(`No new notifications for ${userName}`)}
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#ba1a1a] rounded-full border-2 border-white"></span>
          </button>
          
          <button 
            className="p-1.5 text-[#43474f] hover:bg-[#f0f3ff] rounded-full transition-colors cursor-pointer shrink-0 hidden xs:block"
            onClick={() => alert('Need assistance? Contact Zonal Admin Desk.')}
            aria-label="Help"
          >
            <HelpCircle size={18} />
          </button>
        </div>

        {/* User Badge */}
        <div className="flex items-center gap-2 sm:gap-3 border-l border-[#c3c6d1] pl-3 sm:pl-4 md:pl-5">
          <div className="text-right hidden sm:block">
            <p className="text-xs sm:text-xs md:text-sm font-bold text-[#001e40] leading-tight line-clamp-1">{userName}</p>
            <p className="text-[10px] text-[#43474f] uppercase tracking-wider font-semibold line-clamp-1">{userRole}</p>
          </div>
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border-2 border-[#003366] bg-[#001e40] text-white flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
            {userName.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
}
