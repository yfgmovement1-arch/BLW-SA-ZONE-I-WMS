import { 
  Building2, 
  ClipboardCheck, 
  Users2, 
  AlertTriangle, 
  TrendingUp, 
  ChevronRight, 
  Eye, 
  Clock, 
  CheckCircle2, 
  Search, 
  FileOutput, 
  PenTool, 
  Info,
  CalendarDays
} from 'lucide-react';
import { Church, ActivityLog } from '../types';
import { motion } from 'motion/react';

interface DashboardProps {
  churches: Church[];
  activityLogs: ActivityLog[];
  onNavigate: (view: any) => void;
  openAddChurchModal: () => void;
  onViewChurch: (church: Church) => void;
}

export default function Dashboard({
  churches,
  activityLogs,
  onNavigate,
  openAddChurchModal,
  onViewChurch,
}: DashboardProps) {
  // Calculate current alive statistics
  const totalChurchesCount = churches.length;
  const activeChurches = churches.filter(c => c.status === 'Active').length;
  
  // Calculate average soul target fill rate
  const totalTarget = churches.reduce((sum, c) => sum + c.soulTarget, 0);
  const totalWon = churches.reduce((sum, c) => sum + c.soulsWon, 0);
  const totalWonFormatter = new Intl.NumberFormat('en-US').format(totalWon);
  const winningTrendsPercent = Math.round((totalWon / (totalTarget || 1)) * 100);

  // Hardcoded values from screenshots to maintain fidelity
  const reportSubmissionPercent = 85; 
  const submittedCount = 36;
  const pendingCount = 6;
  const pendingFinanceCount = 5;

  // Monthly trends data points
  const monthlyTrendsMonth = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
  const monthlyTrendsValues = [820, 940, 880, 1100, 1240];

  const handleExportData = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({ churches, activityLogs }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'Zonal_Admin_Dashboard_Export.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      {/* Summary Metrics Bento Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Churches */}
        <div className="bg-white border border-[#c3c6d1] rounded-xl p-5 shadow-sm hover:border-[#003366]/40 transition-all duration-300 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="text-[#43474f] text-xs font-bold tracking-widest uppercase">Total Churches</span>
            <div className="p-2 bg-[#d5e3ff] text-[#001e40] rounded-lg">
              <Building2 size={18} />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-4xl font-extrabold text-[#001e40] leading-tight">{totalChurchesCount}</p>
            <p className="text-[#43474f] text-xs font-semibold mt-1 flex items-center gap-1">
              <span className="text-green-600 font-extrabold text-sm">+3</span> from last month
            </p>
          </div>
        </div>

        {/* Reports Submitted */}
        <div className="bg-white border border-[#c3c6d1] rounded-xl p-5 shadow-sm hover:border-[#003366]/40 transition-all duration-300 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="text-[#43474f] text-xs font-bold tracking-widest uppercase">Reports Submitted</span>
            <div className="p-2 bg-[#ffe16d] text-[#544600] rounded-lg">
              <ClipboardCheck size={18} />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-4xl font-extrabold text-[#001e40] leading-tight">{reportSubmissionPercent}%</p>
            <div className="w-full bg-[#f0f3ff] h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-[#ffe16d] h-full rounded-full transition-all duration-[1000ms]" 
                style={{ width: `${reportSubmissionPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Total Souls Won */}
        <div className="bg-white border border-[#c3c6d1] rounded-xl p-5 shadow-sm hover:border-[#003366]/40 transition-all duration-300 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="text-[#43474f] text-xs font-bold tracking-widest uppercase">Total Souls Won</span>
            <div className="p-2 bg-[#d5e3ff] text-[#001e40] rounded-lg">
              <Users2 size={18} />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-4xl font-extrabold text-[#001e40] leading-tight">{totalWonFormatter}</p>
            <p className="text-[#43474f] text-xs font-semibold mt-1 flex items-center gap-1">
              <TrendingUp size={14} className="text-green-600 font-bold" />
              <span className="text-green-600 font-bold">12%</span> weekly increase
            </p>
          </div>
        </div>

        {/* Pending Finance */}
        <div className="bg-white border-l-4 border-l-[#ba1a1a] border border-[#c3c6d1] rounded-xl p-5 shadow-sm hover:border-l-[#ba1a1a] hover:border-[#003366]/40 transition-all duration-300 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="text-[#43474f] text-xs font-bold tracking-widest uppercase">Pending Finance</span>
            <div className="p-2 bg-[#ffdad6] text-[#ba1a1a] rounded-lg">
              <AlertTriangle size={18} />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-4xl font-extrabold text-[#001e40] leading-tight">{pendingFinanceCount}</p>
            <p className="text-[#ba1a1a] text-xs font-extrabold">Action required</p>
          </div>
        </div>
      </section>

      {/* Main Charts & Feed Segment */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Soul Winning Trends */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-white border border-[#c3c6d1] rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#001e40]">Soul Winning Trends</h3>
                <p className="text-xs text-[#43474f]">Monthly growth across the zone</p>
              </div>
              <select className="bg-[#f9f9ff] text-xs font-bold border border-[#c3c6d1] rounded-lg text-[#43474f] px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#003366]">
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>

            {/* Custom Interactive SVG/CSS Bar Chart */}
            <div className="h-64 flex items-end gap-4 pt-6 relative border-b border-[#c3c6d1]">
              {/* Simulated Y-Axis horizontal lines */}
              <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col justify-between opacity-15 pointer-events-none">
                <div className="border-t border-[#737780] w-full"></div>
                <div className="border-t border-[#737780] w-full"></div>
                <div className="border-t border-[#737780] w-full"></div>
                <div className="border-t border-[#737780] w-full"></div>
              </div>

              {monthlyTrendsValues.map((value, idx) => {
                const percentageHeight = (value / 1400) * 100; // max scale 1400 souls
                const label = monthlyTrendsMonth[idx];
                return (
                  <div 
                    key={label}
                    className="flex-1 bg-[#d5e3ff] hover:bg-[#a7c8ff] rounded-t-lg relative group cursor-pointer transition-all duration-300"
                    style={{ height: `${percentageHeight}%` }}
                  >
                    {/* Tooltip on Hover */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#001e40] text-white text-[11px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 shadow-md transition-opacity duration-200 z-10 whitespace-nowrap">
                      {value} Souls
                    </div>
                    {/* Month Label */}
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-bold text-xs text-[#43474f]">
                      {label}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="h-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Circular Gauge Status */}
            <div className="bg-white border border-[#c3c6d1] rounded-xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#001e40] mb-4">Submission Status</h3>
              <div className="flex flex-col items-center justify-center py-4 relative">
                {/* SVG Gauge */}
                <svg className="w-40 h-40 transform -rotate-90">
                  {/* Background Circle */}
                  <circle 
                    cx="80" 
                    cy="80" 
                    fill="transparent" 
                    r="68" 
                    stroke="#EDF2F7" 
                    strokeWidth="11"
                  />
                  {/* Accent Progress Circle */}
                  <circle 
                    cx="80" 
                    cy="80" 
                    fill="transparent" 
                    r="68" 
                    stroke="#001e40" 
                    strokeWidth="12"
                    strokeDasharray="440" 
                    strokeDashoffset={440 - (440 * (reportSubmissionPercent / 100))}
                    strokeLinecap="round"
                    className="transition-all duration-[1500ms]"
                  />
                </svg>
                {/* Gauge Inner Text */}
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-extrabold text-[#001e40]">{reportSubmissionPercent}%</span>
                  <span className="text-[10px] font-bold text-[#737780] uppercase tracking-widest mt-0.5">Done</span>
                </div>
              </div>

              {/* Counter Legend list */}
              <div className="mt-4 space-y-2">
                <div className="flex justify-between items-center bg-[#f9f9ff] px-3 py-2 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#001e40] rounded-full"></div>
                    <span className="text-xs font-semibold text-[#43474f]">Submitted</span>
                  </div>
                  <span className="text-xs font-bold text-[#001e40]">{submittedCount} Churches</span>
                </div>
                <div className="flex justify-between items-center bg-[#f9f9ff] px-3 py-2 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#dee8ff] rounded-full"></div>
                    <span className="text-xs font-semibold text-[#43474f]">Pending</span>
                  </div>
                  <span className="text-xs font-bold text-[#001e40]">{pendingCount} Churches</span>
                </div>
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="bg-white border border-[#c3c6d1] rounded-xl p-6 shadow-sm flex flex-col justify-between bg-gradient-to-br from-white to-[#f0f3ff]">
              <div>
                <h3 className="text-base font-bold text-[#001e40] mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 gap-2.5">
                  <button 
                    onClick={() => {
                      alert('Redirecting to Report Compilation Draft Mode...');
                      onNavigate('submissions');
                    }}
                    className="group w-full p-3.5 rounded-lg bg-[#001e40] text-white flex items-center justify-between hover:bg-[#003366] transition-all cursor-pointer font-semibold text-xs text-left"
                  >
                    <div className="flex items-center gap-3">
                      <PenTool size={16} />
                      <span>Compile Report Form</span>
                    </div>
                    <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>

                  <button 
                    onClick={openAddChurchModal}
                    className="group w-full p-3.5 rounded-lg border border-[#001e40] text-[#001e40] flex items-center justify-between hover:bg-[#001e40]/5 transition-all cursor-pointer font-semibold text-xs text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Building2 size={16} />
                      <span>Register New Church</span>
                    </div>
                    <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>

                  <button 
                    onClick={handleExportData}
                    className="group w-full p-3.5 rounded-lg border border-[#c3c6d1] text-[#43474f] flex items-center justify-between hover:bg-[#e7eeff] transition-all cursor-pointer font-semibold text-xs text-left"
                  >
                    <div className="flex items-center gap-3">
                      <FileOutput size={16} />
                      <span>Backup & Export Zonal Data</span>
                    </div>
                    <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-2 mt-4 bg-[#e7eeff] p-2.5 rounded-lg text-[11px] text-[#003366] font-semibold">
                <Info size={14} className="shrink-0" />
                <span>Backup format matches standard Firestore serialization.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Activity Feed */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="bg-white border border-[#c3c6d1] rounded-xl p-5 shadow-sm flex-1 flex flex-col overflow-hidden">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-base font-bold text-[#001e40]">Recent Activity Feed </h3>
              <button 
                onClick={() => alert('Viewing historic zonal records is limited in preview.')}
                className="text-xs text-[#003366] font-bold hover:underline"
              >
                View All
              </button>
            </div>

            {/* Overflow listing container */}
            <div className="flex-1 overflow-y-auto space-y-3 max-h-[480px] pr-1 scrollbar-thin">
              {activityLogs.map((log) => {
                let badgeClass = 'bg-[#ffe16d]/25 text-[#544600]';
                if (log.type === 'success') badgeClass = 'bg-green-100 text-green-800';
                if (log.type === 'alert') badgeClass = 'bg-red-100 text-red-800 border-l-4 border-l-[#ba1a1a]';
                if (log.type === 'achievement') badgeClass = 'bg-[#d5e3ff] text-[#003366]';

                return (
                  <div 
                    key={log.id} 
                    className={`flex gap-3 p-3 rounded-lg hover:bg-[#f0f3ff] transition-colors border border-transparent hover:border-[#c3c6d1]/50 ${
                      log.type === 'alert' ? 'bg-[#ffdad6]/20' : ''
                    }`}
                  >
                    <div className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center p-1.5 ${badgeClass}`}>
                      <Clock size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#001e40] truncate">{log.title}</p>
                      <p className="text-[11px] text-[#43474f] mt-0.5">{log.description}</p>
                      <span className="text-[10px] text-[#737780] font-semibold block mt-1">{log.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Zonal Churches Overview Database list */}
      <section className="bg-white border border-[#c3c6d1] rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[#c3c6d1] flex justify-between items-center bg-[#f9f9ff]">
          <div>
            <h3 className="text-base font-bold text-[#001e40]">Church Level Overview</h3>
            <p className="text-[11px] text-[#737780] mt-0.5">Summary reports and metrics for Group leaders</p>
          </div>
          <div className="flex gap-2">
            <button 
              className="p-1 px-3 text-xs bg-white border border-[#c3c6d1] rounded-lg text-[#43474f] hover:bg-[#e7eeff] font-bold"
              onClick={() => onNavigate('registry')}
            >
              Manage Registry
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f0f3ff] text-[#43474f] text-[11px] font-bold uppercase tracking-wider">
                <th className="px-6 py-3 border-b border-[#c3c6d1]">Church Name</th>
                <th className="px-6 py-3 border-b border-[#c3c6d1]">Group Division</th>
                <th className="px-6 py-3 border-b border-[#c3c6d1]">Reporting Status</th>
                <th className="px-6 py-3 border-b border-[#c3c6d1]">Soul progress target</th>
                <th className="px-6 py-3 border-b border-[#c3c6d1] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c3c6d1] text-xs">
              {churches.slice(0, 4).map((church) => {
                // Determine mock reports submission states
                let statusLabel = 'Submitted';
                let pillStyle = 'bg-green-150 text-green-800';
                if (church.name.includes('MUBAS')) {
                  statusLabel = 'Pending';
                  pillStyle = 'bg-amber-100 text-[#544600]';
                } else if (church.name.includes('UNIMA') || church.name.includes('LUANAR')) {
                  statusLabel = 'Overdue';
                  pillStyle = 'bg-[#ffdad6] text-[#ba1a1a]';
                }

                return (
                  <tr 
                    key={church.id}
                    className="hover:bg-[#d5e3ff]/30 transition-colors"
                  >
                    <td className="px-6 py-3.5 font-bold text-[#001e40]">{church.name}</td>
                    <td className="px-6 py-3.5 text-[#43474f]">{church.group}</td>
                    <td className="px-6 py-3.5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${pillStyle}`}>
                        {statusLabel}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 font-mono text-[#001e40]">
                      <span className="font-sans font-bold">{church.soulsWon}</span> / {church.soulTarget}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <button 
                        onClick={() => onViewChurch(church)}
                        className="text-[#003366] hover:text-[#001e40] p-1 rounded hover:bg-[#e7eeff] cursor-pointer inline-flex items-center gap-1.5 font-bold text-[11px]"
                        title="View detailed statistics"
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
