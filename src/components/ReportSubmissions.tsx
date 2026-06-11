import { useState } from 'react';
import { ReportSubmission } from '../types';
import { Calendar, FileText, Send, Save, Eye, Edit2, AlertCircle, Sparkles, AlertOctagon, CheckCircle2 } from 'lucide-react';

interface ReportSubmissionsProps {
  submissions: ReportSubmission[];
  onSubmitReport: (report: Omit<ReportSubmission, 'id' | 'submissionDate'>) => void;
}

export default function ReportSubmissions({ submissions, onSubmitReport }: ReportSubmissionsProps) {
  // Form states
  const [reportType, setReportType] = useState('Weekly Cell Progress');
  const [attendance, setAttendance] = useState('');
  const [newSouls, setNewSouls] = useState('');
  const [firstTimers, setFirstTimers] = useState('');
  const [testimonies, setTestimonies] = useState('');
  const [period, setPeriod] = useState('W2 Jun 2026');

  // Currently viewing report state
  const [viewingReport, setViewingReport] = useState<ReportSubmission | null>(null);

  const handleSubmit = (e: React.FormEvent, isDraft: boolean) => {
    e.preventDefault();
    if (!attendance || !newSouls) {
      alert('Please fill out basic statistics (attendance, new souls) to commit report.');
      return;
    }

    onSubmitReport({
      reportType,
      period,
      attendance: Number(attendance),
      newSouls: Number(newSouls),
      firstTimers: Number(firstTimers || 0),
      testimonies: testimonies || 'No comments written.',
      status: isDraft ? 'Pending' : 'Approved',
    });

    // Clear form
    setAttendance('');
    setNewSouls('');
    setFirstTimers('');
    setTestimonies('');
    alert(isDraft ? 'Draft report saved successfully!' : 'Final report committed to the Zonal Registry system!');
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Bento Stats / Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Upcoming Deadlines Card */}
        <div className="md:col-span-2 lg:col-span-2 bg-white border border-[#c3c6d1] rounded-xl p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 mb-4">
            <h3 className="text-sm sm:text-base font-bold text-[#001e40] flex items-center gap-2">
              <Calendar size={16} sm:size={18} className="text-[#705d00] shrink-0" />
              <span>Upcoming Required Reports</span>
            </h3>
            <span className="text-xs font-semibold text-[#737780] ml-6 sm:ml-0">Due this week</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Monthly Progress Block */}
            <div className="bg-[#f9f9ff] p-4 rounded-lg border-l-4 border-l-[#705d00] flex flex-col gap-1 transition-transform hover:scale-[1.01] border border-[#c3c6d1]/40">
              <div className="flex justify-between items-start gap-2">
                <p className="text-sm font-bold text-[#001e40]">Monthly Progress Audit</p>
                <span className="bg-red-100 text-[#ba1a1a] text-[10px] font-extrabold px-2 py-0.5 rounded-full inline-block shrink-0">
                  DUE IN 2 DAYS
                </span>
              </div>
              <p className="text-xs text-[#43474f]">Deadline: 30 Oct 2023</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex-1 bg-[#f0f3ff] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#705d00] h-full w-[40%]"></div>
                </div>
                <span className="text-[11px] font-extrabold text-[#705d00] min-w-[65px] text-right">40% Started</span>
              </div>
            </div>

            {/* Mid-Week Outreach Block */}
            <div className="bg-[#f9f9ff] p-4 rounded-lg border-l-4 border-l-[#003366] flex flex-col gap-1 transition-transform hover:scale-[1.01] border border-[#c3c6d1]/40">
              <div className="flex justify-between items-start gap-2">
                <p className="text-sm font-bold text-[#001e40]">Mid-Week Outreach Metrics</p>
                <span className="bg-[#f0f3ff] text-[#43474f] text-[10px] font-extrabold px-2 py-0.5 rounded-full inline-block shrink-0">
                  NEXT WEEK
                </span>
              </div>
              <p className="text-xs text-[#43474f]">Deadline: 05 Nov 2023</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex-1 bg-[#f0f3ff] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#003366] h-full w-0"></div>
                </div>
                <span className="text-[11px] font-semibold text-[#737780] min-w-[65px] text-right">Not Started</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Submission Action Promotion Banner */}
        <div className="bg-[#001e40] text-white rounded-xl p-6 relative overflow-hidden shadow-sm flex flex-col justify-between group">
          <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <Sparkles size={110} />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1">Spiritual Accuracy</h3>
            <p className="text-xs text-[#dee8ff] opacity-80 leading-relaxed font-semibold">
              Ensure all weekly souls won, first timers, and attendance data are captured with maximum precision.
            </p>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('new-report-form');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-[#fcd400] text-[#001e40] text-xs font-extrabold w-full py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-[#e6bf00] transition-transform cursor-pointer mt-4"
          >
            <Send size={15} />
            <span>SUBMIT NEW WEEKLY DATA</span>
          </button>
        </div>
      </div>

      {/* Form Section: New Entry */}
      <section id="new-report-form" className="bg-white border border-[#c3c6d1] rounded-xl shadow-sm overflow-hidden scroll-mt-24">
        <div className="bg-[#f0f3ff] px-6 py-4 border-b border-[#c3c6d1] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-[#003366]" />
            <h3 className="text-base font-bold text-[#001e40]">Submit Report: Weekly Cell Progress</h3>
          </div>
          <span className="text-[10px] font-bold text-[#43474f] tracking-wider bg-white px-2 py-1 rounded border border-[#c3c6d1] uppercase font-sans">
            Draft Mode
          </span>
        </div>

        <form onSubmit={(e) => handleSubmit(e, false)} className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider mb-2">Report Type</label>
              <select 
                className="w-full rounded-lg border border-[#c3c6d1] bg-white text-xs focus:ring-2 focus:ring-[#003366] py-2.5 px-3 focus:outline-none"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="Weekly Cell Progress">Weekly Cell Progress</option>
                <option value="Sunday Service Statistics">Sunday Service Statistics</option>
                <option value="Financial Remittance">Financial Remittance</option>
                <option value="Foundation School Graduation">Foundation School Graduation</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider mb-2">Attendance (Actual)</label>
                <input 
                  className="w-full rounded-lg border border-[#c3c6d1] bg-white text-xs focus:ring-2 focus:ring-[#003366] py-2 px-3 focus:outline-none"
                  placeholder="0" 
                  type="number"
                  required
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider mb-2">New Souls (Total)</label>
                <input 
                  className="w-full rounded-lg border border-[#c3c6d1] bg-white text-xs focus:ring-2 focus:ring-[#003366] py-2 px-3 focus:outline-none"
                  placeholder="0" 
                  type="number"
                  required
                  value={newSouls}
                  onChange={(e) => setNewSouls(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider mb-2">First Timers</label>
                <input 
                  className="w-full rounded-lg border border-[#c3c6d1] bg-white text-xs focus:ring-2 focus:ring-[#003366] py-2 px-3 focus:outline-none"
                  placeholder="0" 
                  type="number"
                  value={firstTimers}
                  onChange={(e) => setFirstTimers(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider mb-2">Reporting Period</label>
                <input 
                  className="w-full rounded-lg border border-[#c3c6d1] bg-white text-xs focus:ring-2 focus:ring-[#003366] py-2 px-3 focus:outline-none"
                  placeholder="e.g. W2 Jun 2026" 
                  type="text"
                  required
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider mb-2">Key Accomplishments & Spiritual Testimonies</label>
              <textarea 
                className="w-full rounded-lg border border-[#c3c6d1] bg-white text-xs focus:ring-2 focus:ring-[#003366] p-3 focus:outline-none min-h-[143px]" 
                placeholder="Outline the impact of the Word, specific breakthroughs, and numerical growth drivers..." 
                rows={5}
                required
                value={testimonies}
                onChange={(e) => setTestimonies(e.target.value)}
              ></textarea>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button 
                type="button"
                onClick={(e) => handleSubmit(e as any, true)}
                className="px-5 py-2.5 border border-[#c3c6d1] rounded-lg font-bold text-xs text-[#43474f] hover:bg-[#f0f3ff] cursor-pointer transition-colors flex items-center gap-2 active:scale-95 duration-100"
              >
                <Save size={15} />
                <span>SAVE DRAFT</span>
              </button>
              <button 
                type="submit"
                className="px-5 py-2.5 bg-[#001e40] text-white rounded-lg font-bold text-xs hover:bg-[#003366] cursor-pointer transition-colors shadow-md flex items-center gap-2 active:scale-95 duration-100"
              >
                <Send size={15} />
                <span>FINAL SUBMISSION</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* History Table */}
      <section className="bg-white border border-[#c3c6d1] rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[#c3c6d1] flex justify-between items-center bg-[#f0f3ff]">
          <h3 className="text-base font-bold text-[#001e40]">Submission History</h3>
          <div className="flex gap-2">
            <button 
              onClick={() => {
                alert('Downloading submission history report CSV format (Simulation)');
              }}
              className="px-3 py-1.5 text-xs font-bold border border-[#c3c6d1] rounded-lg bg-white hover:bg-[#e7eeff] text-[#43474f] cursor-pointer"
            >
              EXPORT CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-sans text-xs">
            <thead>
              <tr className="bg-[#f9f9ff] border-b border-[#c3c6d1] text-[#43474f] text-[11px] font-bold uppercase tracking-wider">
                <th className="px-6 py-3">Report Name / Type</th>
                <th className="px-6 py-3">Submission Date</th>
                <th className="px-6 py-3">Audit Period</th>
                <th className="px-6 py-3 text-center">Harvest Status</th>
                <th className="px-6 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c3c6d1] text-[#111c2c]">
              {submissions.map((sub) => {
                let badgeClass = 'bg-green-100 text-green-800';
                if (sub.status === 'Pending') badgeClass = 'bg-amber-100 text-amber-800';
                if (sub.status === 'Overdue') badgeClass = 'bg-red-100 text-[#ba1a1a]';

                return (
                  <tr key={sub.id} className="hover:bg-[#d5e3ff]/30 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <FileText size={15} className="text-[#003366] shrink-0" />
                        <span className="font-bold text-[#001e40]">{sub.reportType}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-[#43474f]">{sub.submissionDate}</td>
                    <td className="px-6 py-3.5 text-[#43474f] font-semibold">{sub.period}</td>
                    <td className="px-6 py-3.5 text-center">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${badgeClass}`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <button 
                        onClick={() => setViewingReport(sub)}
                        className="text-[#003366] font-bold hover:underline inline-flex items-center gap-1.5 cursor-pointer text-[11px]"
                      >
                        <Eye size={12} />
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

      {/* View Details Modal */}
      {viewingReport && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001e40]/40 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden transform scale-100 transition-all">
            <div className="bg-[#001e40] text-white px-6 py-4 flex justify-between items-center">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <FileText size={18} className="text-[#fcd400]" />
                <span>{viewingReport.reportType}</span>
              </h3>
              <button onClick={() => setViewingReport(null)} className="hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs font-sans">
              <div className="grid grid-cols-3 gap-4 bg-[#f0f3ff] p-3.5 rounded-xl border border-[#c3c6d1]/50 text-center">
                <div>
                  <p className="text-[10px] text-[#737780] font-bold uppercase mb-1">Attendance</p>
                  <p className="text-xl font-bold text-[#001e40]">{viewingReport.attendance || 0}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#737780] font-bold uppercase mb-1">New Souls</p>
                  <p className="text-xl font-bold text-[#001e40]">{viewingReport.newSouls || 0}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#737780] font-bold uppercase mb-1">First Timers</p>
                  <p className="text-xl font-bold text-[#001e40]">{viewingReport.firstTimers || 0}</p>
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="text-[10px] font-bold text-[#737780] uppercase tracking-wider">Acquitted Period & Deadline</h4>
                <p className="text-sm font-semibold text-[#001e40]">{viewingReport.period} &bull; submitted on {viewingReport.submissionDate}</p>
              </div>

              <div className="space-y-1 bg-[#f9f9ff] p-3 rounded-lg border border-[#c3c6d1]/20">
                <h4 className="text-[10px] font-bold text-[#737780] uppercase tracking-wider flex items-center gap-1">
                  <Sparkles size={11} className="text-[#705d00]" />
                  <span>Key Testimony Narrative</span>
                </h4>
                <p className="text-xs text-[#43474f] leading-relaxed italic">"{viewingReport.testimonies}"</p>
              </div>

              <div className="flex justify-end pt-2">
                <button 
                  onClick={() => setViewingReport(null)}
                  className="px-4 py-2 bg-[#001e40] text-white text-xs font-bold rounded-lg hover:bg-[#003366] cursor-pointer"
                >
                  Dismiss Overview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Simple absolute dismiss X trigger for viewing details
function X({ size }: { size: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
