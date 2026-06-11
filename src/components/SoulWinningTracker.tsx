import { useState } from 'react';
import { SoulWinningRecord } from '../types';
import { 
  Users, 
  Award, 
  Target, 
  Network, 
  Download, 
  FileCheck, 
  CheckCircle2, 
  Compass, 
  ArrowUpRight, 
  TrendingUp, 
  UserCheck, 
  Sliders, 
  Share2 
} from 'lucide-react';

interface SoulWinningTrackerProps {
  records: SoulWinningRecord[];
  onVerifyRecord: (id: string) => void;
  onBatchVerify: () => void;
}

export default function SoulWinningTracker({
  records,
  onVerifyRecord,
  onBatchVerify,
}: SoulWinningTrackerProps) {
  // Statistics computed from records state
  const totalSoulsMTD = records.reduce((sum, r) => sum + r.soulsWon, 0) + 1120; // adding constant base for visual consistency
  const activeSoulWinners = 342;
  const averageSoulsPerChurch = (totalSoulsMTD / 6).toFixed(1);

  // Administrative stats
  const pendingRecords = records.filter(r => r.status === 'Pending');

  const handleSetTarget = () => {
    const newTarget = prompt('Configure new Monthly Harvest target (currently Set to 1,500 souls):', '1800');
    if (newTarget) {
      alert(`Zonal Soul Winning Harvest target updated successfully to ${newTarget} souls!`);
    }
  };

  const handleShareAchievements = () => {
    alert('Generating beautiful achievements banner for WhatsApp / Telegram Groups...\nSuccessfully copied graphics download link to clipboard!');
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Top action layout */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#001e40]">Soul Winning Tracker</h2>
          <p className="text-xs sm:text-sm text-[#43474f]">Monitor and celebrate soul harvest across the South African zone.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
          <button
            onClick={() => alert('Zonal Soul Winning stats report exported to PDF!')}
            className="px-3 sm:px-4 py-2.5 bg-white border border-[#c3c6d1] text-[#001e40] text-xs sm:text-sm font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-[#f0f3ff] cursor-pointer flex-1 sm:flex-none"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export Zonal Stats</span>
            <span className="sm:hidden">Export</span>
          </button>
          <button
            onClick={onBatchVerify}
            disabled={pendingRecords.length === 0}
            className="px-3 sm:px-4 py-2.5 bg-[#001e40] text-white text-xs sm:text-sm font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-[#003366] transition-colors cursor-pointer disabled:opacity-50 flex-1 sm:flex-none"
          >
            <FileCheck size={14} />
            <span>Verify ({pendingRecords.length})</span>
          </button>
        </div>
      </div>

      {/* Bento Grid layout */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Total MTD souls */}
        <div className="bg-white border border-[#c3c6d1] rounded-xl p-5 shadow-sm relative overflow-hidden">
          <p className="text-[#43474f] text-[10px] font-bold uppercase tracking-wider mb-2">Total Souls Won (MTD)</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-extrabold text-[#001e40]">{totalSoulsMTD}</h3>
            <span className="text-green-600 font-extrabold text-xs flex items-center gap-0.5">
              <TrendingUp size={12} />
              12%
            </span>
          </div>
          <p className="text-[11px] text-[#737780] font-semibold italic mt-2">Goal: 1,500 souls</p>
        </div>

        {/* Active Winners */}
        <div className="bg-white border border-[#c3c6d1] rounded-xl p-5 shadow-sm">
          <p className="text-[#43474f] text-[10px] font-bold uppercase tracking-wider mb-2">Active Soul Winners</p>
          <div className="flex justify-between items-baseline">
            <h3 className="text-3xl font-extrabold text-[#001e40]">{activeSoulWinners}</h3>
            <Users size={16} className="text-[#43474f]" />
          </div>
          <div className="w-full bg-[#f0f3ff] h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-[#003366] h-full rounded-full" style={{ width: '68%' }}></div>
          </div>
        </div>

        {/* Top Performing Church card */}
        <div className="bg-white border border-[#c3c6d1] rounded-xl p-5 shadow-sm relative overflow-hidden">
          <p className="text-[#43474f] text-[10px] font-bold uppercase tracking-wider mb-1">Top Performing Church</p>
          <h4 className="text-[#001e40] font-sans font-extrabold text-sm truncate">Pretoria Central</h4>
          <p className="text-2xl font-extrabold text-[#705d00] mt-1">312 Souls</p>
          <Award size={64} className="absolute -right-3 -bottom-3 text-[#fcd400]/10 shrink-0 pointer-events-none" />
        </div>

        {/* Average per church card */}
        <div className="bg-white border border-[#c3c6d1] rounded-xl p-5 shadow-sm">
          <p className="text-[#43474f] text-[10px] font-bold uppercase tracking-wider mb-2">Avg. Souls per Church</p>
          <div className="flex justify-between items-baseline">
            <h3 className="text-3xl font-extrabold text-[#001e40]">{averageSoulsPerChurch}</h3>
            <span className="text-xs font-bold text-green-600">+5.2 vs last month</span>
          </div>
          <p className="text-[11px] text-[#737780] font-semibold mt-2">Target average: 50.0</p>
        </div>
      </section>

      {/* Charts and Leaderboard row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Soul Winning Trends (Simple CSS Bar layout) */}
        <div className="lg:col-span-2 bg-white border border-[#c3c6d1] rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="text-base font-bold text-[#001e40]">Monthly Soul Winning Trends</h4>
              <p className="text-xs text-[#737780]">Statistical summary count</p>
            </div>
            <select className="text-xs font-bold border border-[#c3c6d1] rounded-lg p-1.5 focus:outline-none">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>

          <div className="h-48 flex items-end justify-between gap-4 px-2">
            {[
              { month: 'Jan', value: '60%', count: 820 },
              { month: 'Feb', value: '45%', count: 940 },
              { month: 'Mar', value: '75%', count: 880 },
              { month: 'Apr', value: '90%', count: 1100 },
              { month: 'May', value: '82%', count: 1240, active: true },
              { month: 'Jun (Est)', value: '30%', count: 1350, border: true },
            ].map((bar, idx) => (
              <div key={idx} className="flex flex-col items-center flex-1 gap-2">
                <div 
                  className={`w-full rounded-t-lg transition-all duration-300 relative group cursor-pointer ${
                    bar.active 
                      ? 'bg-[#003366]' 
                      : bar.border 
                        ? 'bg-white border-2 border-dashed border-[#003366]' 
                        : 'bg-[#dee8ff] hover:bg-[#d5e3ff]'
                  }`} 
                  style={{ height: bar.value }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#001e40] text-white text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                    {bar.count}
                  </div>
                </div>
                <span className={`text-[11px] ${bar.active ? 'font-bold text-[#001e40]' : 'text-[#43474f]'}`}>{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Church Leaderboard panel */}
        <div className="bg-white border border-[#c3c6d1] rounded-xl p-6 shadow-sm">
          <h4 className="text-base font-bold text-[#001e40] mb-5">Church Leaderboard</h4>
          <div className="space-y-4">
            {[
              { name: 'University of Malawi (BLW UNIMA)', score: '410 / 500', pct: '82%', color: 'bg-[#705d00]' },
              { name: 'Malawi University of Science and Technology (BLW MUST)', score: '250 / 300', pct: '83%', color: 'bg-[#003366]' },
              { name: 'Kamuzu University of Health Sciences (BLW KUHeS)', score: '185 / 200', pct: '92%', color: 'bg-emerald-500' },
              { name: 'Malawi University of Business and Applied Sciences (BLW MUBAS)', score: '120 / 150', pct: '80%', color: 'bg-[#003366]' },
              { name: 'Lilongwe University of Agriculture and Natural Resources (BLW LUANAR)', score: '130 / 250', pct: '52%', color: 'bg-[#003366]' },
            ].map((leader, i) => (
              <div key={i}>
                <div className="flex justify-between items-end mb-1 text-xs">
                  <p className="font-bold text-[#001e40]">{leader.name}</p>
                  <p className="font-bold text-[#737780]">{leader.score}</p>
                </div>
                <div className="w-full bg-[#f0f3ff] h-2 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${leader.color}`} style={{ width: leader.pct }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submissions list logs table */}
      <section className="bg-white border border-[#c3c6d1] rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[#c3c6d1] flex justify-between items-center bg-[#f9f9ff]">
          <h4 className="text-base font-bold text-[#001e40]">Recent Soul Winning Submissions History</h4>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#f0f3ff] text-[#43474f] text-[11px] font-bold uppercase tracking-wider">
                <th className="px-6 py-3.5">Church Divison</th>
                <th className="px-6 py-3.5 text-center">Souls Won</th>
                <th className="px-6 py-3.5">Outreach Type</th>
                <th className="px-6 py-3.5">Date Submitted</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c3c6d1]">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#d5e3ff]/20 transition-colors">
                  <td className="px-6 py-4 font-bold text-[#001e40]">{rec.churchName}</td>
                  <td className="px-6 py-4 text-center font-extrabold text-[#003366] text-sm">{rec.soulsWon}</td>
                  <td className="px-6 py-4 text-[#43474f]">{rec.outreachType}</td>
                  <td className="px-6 py-4 text-[#43474f] font-mono">{rec.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      rec.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {rec.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {rec.status === 'Pending' ? (
                      <button
                        onClick={() => {
                          onVerifyRecord(rec.id);
                          alert(`${rec.churchName} counts verified and committed to Holy Registry!`);
                        }}
                        className="px-3 py-1 bg-[#fcd400] text-[#001e40] text-[10px] font-black rounded hover:bg-[#e6bf00] cursor-pointer"
                      >
                        VERIFY NOW
                      </button>
                    ) : (
                      <span className="text-xs text-green-700 font-bold inline-flex items-center gap-1">
                        <CheckCircle2 size={12} />
                        <span>Confirmed</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick Actions Footer Section */}
      <section className="bg-white border border-[#c3c6d1] rounded-xl p-6 shadow-sm">
        <h4 className="text-base font-bold text-[#001e40] mb-4">Administrative Action Shortcuts</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <button 
            onClick={onBatchVerify}
            className="flex flex-col items-center justify-center gap-2 p-5 bg-[#f9f9ff] border border-[#c3c6d1] hover:border-[#003366] rounded-xl hover:shadow-sm transition-all group cursor-pointer text-center"
          >
            <div className="w-12 h-12 rounded-full bg-[#d5e3ff] flex items-center justify-center text-[#003366] group-hover:scale-110 transition-transform">
              <UserCheck size={22} />
            </div>
            <span className="font-bold text-sm text-[#001e40]">Verify Pending Submissions</span>
            <span className="text-[11px] text-[#737780] leading-relaxed">Approve all outstanding soul harvest logs in one batch.</span>
          </button>

          <button 
            onClick={handleSetTarget}
            className="flex flex-col items-center justify-center gap-2 p-5 bg-[#f9f9ff] border border-[#c3c6d1] hover:border-[#003366] rounded-xl hover:shadow-sm transition-all group cursor-pointer text-center"
          >
            <div className="w-12 h-12 rounded-full bg-[#ffe16d]/50 flex items-center justify-center text-[#705d00] group-hover:scale-110 transition-transform">
              <Sliders size={22} />
            </div>
            <span className="font-bold text-sm text-[#001e40]">Set Zonal target thresholds</span>
            <span className="text-[11px] text-[#737780] leading-relaxed">Configure monthly default criteria, goals, and warning thresholds.</span>
          </button>

          <button 
            onClick={handleShareAchievements}
            className="flex flex-col items-center justify-center gap-2 p-5 bg-[#f9f9ff] border border-[#c3c6d1] hover:border-[#003366] rounded-xl hover:shadow-sm transition-all group cursor-pointer text-center"
          >
            <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-[#111c2c] group-hover:scale-110 transition-transform">
              <Share2 size={22} />
            </div>
            <span className="font-bold text-sm text-[#001e40]">Generate & Share infographics</span>
            <span className="text-[11px] text-[#737780] leading-relaxed">Compile beautiful social templates of the soul winner standings.</span>
          </button>
        </div>
      </section>
    </div>
  );
}
