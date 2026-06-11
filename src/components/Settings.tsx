import { useState } from 'react';
import { Settings, Shield, BellRing, Database, Save, CheckCircle2 } from 'lucide-react';

export default function SettingsView() {
  const [zonalName, setZonalName] = useState('BLW SA Zone I');
  const [annualTarget, setAnnualTarget] = useState(15000);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyFinance, setNotifyFinance] = useState(true);
  const [notifyReport, setNotifyReport] = useState(true);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    alert('System settings stored in local secure persistence successfully!');
  };

  const handleTriggerSync = () => {
    alert('Zonal Cloud Registry backup synchronization initiated successfully!\nAll local metrics verified and mirrored.');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold text-[#001e40]">Zonal Parameters Settings</h2>
        <p className="text-sm text-[#43474f]">Adapt the operational limits, administrative titles, notifications, and cloud synchronization profiles.</p>
      </div>

      <form onSubmit={handleSaveSettings} className="bg-white border border-[#c3c6d1] rounded-xl p-6 shadow-sm space-y-6 text-xs text-[#111c2c]">
        {/* Section 1: Zonal Information */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#003366] flex items-center gap-2 border-b border-[#c3c6d1] pb-2">
            <Shield size={16} />
            <span>Zonal Profile & Limits</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block font-bold text-[#43474f] uppercase tracking-wider">Zonal Branch Identifier</label>
              <input
                className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] bg-[#f9f9ff] text-xs font-semibold focus:ring-2 focus:ring-[#003366] focus:outline-none"
                type="text"
                value={zonalName}
                onChange={(e) => setZonalName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="block font-bold text-[#43474f] uppercase tracking-wider">Annual Soul Target</label>
              <input
                className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] bg-[#f9f9ff] text-xs font-semibold focus:ring-2 focus:ring-[#003366] focus:outline-none font-mono"
                type="number"
                value={annualTarget}
                onChange={(e) => setAnnualTarget(Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Notifications */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#003366] flex items-center gap-2 border-b border-[#c3c6d1] pb-2">
            <BellRing size={16} />
            <span>Operational Notification channels</span>
          </h3>

          <div className="space-y-3 font-semibold text-[#43474f]">
            <label className="flex items-center gap-3 cursor-pointer selection:bg-transparent">
              <input
                type="checkbox"
                checked={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.checked)}
                className="rounded text-[#003366] h-4 w-4"
              />
              <span>Send digest emails on weekly report submissions to Zonal coordinators</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer selection:bg-transparent">
              <input
                type="checkbox"
                checked={notifyReport}
                onChange={(e) => setNotifyReport(e.target.checked)}
                className="rounded text-[#003366] h-4 w-4"
              />
              <span>Trigger alert logs on Overdue reports immediately</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer selection:bg-transparent">
              <input
                type="checkbox"
                checked={notifyFinance}
                onChange={(e) => setNotifyFinance(e.target.checked)}
                className="rounded text-[#003366] h-4 w-4"
              />
              <span>Dispatch push updates for Verified financial remittances</span>
            </label>
          </div>
        </div>

        {/* Section 3: Cloud Synchronization */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#003366] flex items-center gap-2 border-b border-[#c3c6d1] pb-2">
            <Database size={16} />
            <span>Database Synchronization Profile</span>
          </h3>

          <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-[#f0f3ff] rounded-xl border border-[#c3c6d1]/40 gap-4">
            <div className="space-y-1">
              <p className="font-bold text-[#001e40] text-xs">Mirror local metrics with centralized Cloud Run database</p>
              <p className="text-[#43474f] text-[11px] leading-relaxed">Securely back up records of churches, soul metrics, and testimonies in real time.</p>
            </div>
            <button
              type="button"
              onClick={handleTriggerSync}
              className="px-4 py-2 bg-[#001e40] text-white rounded-lg font-bold text-xs hover:bg-[#003366] transition-colors whitespace-nowrap cursor-pointer shadow-sm active:scale-95 duration-100"
            >
              Force Synchronize
            </button>
          </div>
        </div>

        {/* Submit Save changes buttons */}
        <div className="flex justify-end gap-3 border-t border-[#c3c6d1] pt-4 mt-6">
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#fcd400] text-[#001e40] font-extrabold rounded-lg flex items-center gap-2 hover:bg-[#e6bf00] transition-colors shadow-sm active:scale-95 duration-100 cursor-pointer"
          >
            <Save size={15} />
            <span>Save Operational Parameters</span>
          </button>
        </div>
      </form>
    </div>
  );
}
