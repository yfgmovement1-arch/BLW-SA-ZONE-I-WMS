import { useState, useRef } from 'react';
import { FinanceEntry } from '../types';
import { 
  Wallet, 
  TrendingUp, 
  Coins, 
  HelpCircle, 
  Upload, 
  FileText, 
  DollarSign, 
  CheckCircle2, 
  Search, 
  Maximize2,
  Calendar,
  Sparkles
} from 'lucide-react';

interface FinancePortalProps {
  finances: FinanceEntry[];
  onSubmitFinance: (entry: Omit<FinanceEntry, 'id'>) => void;
}

export default function FinancePortal({ finances, onSubmitFinance }: FinancePortalProps) {
  // Form states
  const [category, setCategory] = useState('Tithe');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('2026-06-11');
  const [receiptFile, setReceiptFile] = useState<string | null>(null);

  // Drag and drop states
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Compute stats on the fly
  const totalRemitted = finances.reduce((sum, f) => sum + f.amount, 0);
  const totalRemittedFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'MWK',
  }).format(totalRemitted);

  const outstandingReportsCount = 4;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setReceiptFile(e.dataTransfer.files[0].name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptFile(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) {
      alert('Please specify remittance amount.');
      return;
    }
    onSubmitFinance({
      category,
      amount: Number(amount),
      date,
      status: 'Under Review',
    });
    // Reset form
    setAmount('');
    setReceiptFile(null);
    alert('Financial statement remitted to Zonal audit queue!');
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Primary actions header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#001e40]">Finance Portal</h3>
          <p className="text-xs sm:text-sm text-[#43474f]">Securely manage and track all SA ZONE I university remittances and kingdom contributions.</p>
        </div>
        <button 
          onClick={() => {
            const el = document.getElementById('finance-entry-form');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full sm:w-auto bg-[#fcd400] text-[#001e40] px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#e6bf00] transition-transform cursor-pointer shadow-sm active:scale-95 duration-100 shrink-0"
        >
          <Coins size={14} />
          <span>New Finance Entry</span>
        </button>
      </div>

      {/* Metric Bento highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Total Remitted */}
        <div className="md:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-[#c3c6d1] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#001e40]/5 rounded-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-105 pointer-events-none"></div>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-[#43474f] font-bold uppercase tracking-widest">Total Remitted (MTD)</span>
              <div className="mt-2 flex items-baseline gap-2">
                <h4 className="text-3xl font-extrabold text-[#001e40] leading-tight">{totalRemittedFormatter}</h4>
                <span className="text-green-600 font-extrabold text-xs flex items-center gap-0.5">
                  <TrendingUp size={12} />
                  12.5%
                </span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-lg bg-[#d5e3ff] flex items-center justify-center text-[#001e40]">
              <Wallet size={20} />
            </div>
          </div>
          <div className="mt-4 h-2 w-full bg-[#f0f3ff] rounded-full overflow-hidden">
            <div className="h-full bg-[#001e40] transition-all" style={{ width: '75%', boxShadow: '0 0 10px rgba(0, 30, 64, 0.2)' }}></div>
          </div>
          <p className="mt-2 text-xs text-[#737780] font-semibold">75% of monthly target achieved successfully</p>
        </div>

        {/* Outstanding Reports */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-[#c3c6d1] flex flex-col justify-between group">
          <span className="text-[10px] text-[#43474f] font-bold uppercase tracking-widest">Outstanding Audits</span>
          <div className="mt-2">
            <h4 className="text-3xl font-extrabold text-[#ba1a1a]">04</h4>
            <p className="text-xs text-[#43474f] font-semibold mt-1">Required from 2 Regions</p>
          </div>
          <button 
            onClick={() => alert('Filtering pending church audit requests...')}
            className="mt-4 pt-3 border-t border-[#c3c6d1] flex items-center justify-between text-xs text-[#003366] font-bold hover:underline cursor-pointer bg-transparent"
          >
            <span>View Outstanding List</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </button>
        </div>

        {/* Last Submission card */}
        <div className="bg-[#003366] text-white rounded-xl p-5 shadow-sm flex flex-col justify-between border border-[#001e40]">
          <span className="text-[10px] text-white/70 font-bold uppercase tracking-widest">Last Submission</span>
          <div className="mt-2">
            <h4 className="text-lg font-bold text-white">Verified</h4>
            <p className="text-xs text-white/60 mt-0.5">Today, 09:42 AM</p>
          </div>
          <div className="mt-3 flex items-center gap-1">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full border-2 border-[#003366] bg-[#dee8ff] text-[#001e40] flex items-center justify-center text-[9px] font-black">JD</div>
              <div className="w-7 h-7 rounded-full border-2 border-[#003366] bg-[#ffe16d] text-[#544600] flex items-center justify-center text-[9px] font-black">AM</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout: Form & List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column Submission Form */}
        <div id="finance-entry-form" className="lg:col-span-1 bg-white rounded-xl p-6 shadow-sm border border-[#c3c6d1] scroll-mt-24">
          <div className="flex items-center gap-2 mb-5">
            <Coins size={18} className="text-[#001e40]" />
            <h4 className="text-base font-extrabold text-[#001e40]">New Finance Entry</h4>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#43474f] uppercase tracking-wider">Income Category</label>
              <select 
                className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] bg-[#f9f9ff] text-xs font-semibold focus:ring-2 focus:ring-[#003366] focus:outline-none"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Tithe">Tithe</option>
                <option value="First Fruit Offering">First Fruit Offering</option>
                <option value="Special Project Seeds">Special Project Seeds</option>
                <option value="Partnership Giving">Partnership Giving</option>
                <option value="General Offering">General Offering</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#43474f] uppercase tracking-wider">Amount (MWK)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#737780]">MK</span>
                <input 
                  className="w-full pl-8 pr-3 py-2 rounded-lg border border-[#c3c6d1] bg-[#f9f9ff] text-xs focus:ring-2 focus:ring-[#003366] focus:outline-none" 
                  placeholder="0.00" 
                  type="number" 
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#43474f] uppercase tracking-wider">Date of Remittance</label>
              <input 
                className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] bg-[#f9f9ff] text-xs focus:ring-2 focus:ring-[#003366] focus:outline-none font-mono" 
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            {/* Proof of Payment Upload Dropzone */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#43474f] uppercase tracking-wider">Proof of Payment</label>
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-[#f0f3ff] ${
                  isDragging ? 'border-[#003366] bg-[#d5e3ff]' : 'border-[#c3c6d1] hover:border-[#003366]'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileSelect} 
                  className="hidden" 
                  accept=".pdf,.png,.jpg,.jpeg"
                />
                <Upload size={24} className={`mb-2 text-[#737780] ${isDragging ? 'text-[#003366]' : ''}`} />
                {receiptFile ? (
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#001e40]">{receiptFile}</p>
                    <p className="text-[10px] text-green-700 font-bold">Successfully attached!</p>
                  </div>
                ) : (
                  <>
                    <p className="text-xs font-semibold text-[#43474f]">Drag files here or <span className="text-[#003366] font-bold">Browse</span></p>
                    <p className="text-[10px] text-[#737780] mt-1 font-semibold">PDF, JPG or PNG (Max 5MB)</p>
                  </>
                )}
              </div>
            </div>

            <button 
              type="submit"
              className="mt-2 w-full bg-[#001e40] text-white py-2.5 rounded-lg font-bold text-xs hover:bg-[#003366] transition-all cursor-pointer flex justify-center items-center gap-2 active:scale-95 duration-100"
            >
              <span>Submit Weekly Report</span>
            </button>
          </form>
        </div>

        {/* Right Column Recent Financial Submissions */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-[#c3c6d1] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#c3c6d1] flex items-center justify-between bg-[#f0f3ff]">
            <h4 className="text-base font-bold text-[#001e40]">Recent Financial Remittances</h4>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f9f9ff] border-b border-[#c3c6d1] text-[#43474f] text-[11px] font-bold uppercase tracking-wider">
                  <th className="px-6 py-3">Category</th>
                  <th className="px-6 py-3">Amount (MWK)</th>
                  <th className="px-6 py-3">Remitted Date</th>
                  <th className="px-6 py-3">Audit status</th>
                  <th className="px-6 py-3 text-right">Proof Voucher</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c3c6d1] text-[#111c2c]">
                {finances.map((f) => {
                  let pillStyle = 'bg-emerald-100 text-emerald-800';
                  if (f.status === 'Under Review') pillStyle = 'bg-amber-100 text-amber-800';
                  if (f.status === 'Needs Clarification') pillStyle = 'bg-red-150 text-[#ba1a1a]';

                  return (
                    <tr key={f.id} className="hover:bg-[#d5e3ff]/20 transition-colors">
                      <td className="px-6 py-3.5 font-bold text-[#001e40]">{f.category}</td>
                      <td className="px-6 py-3.5 font-mono text-sm font-bold text-[#003366]">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'MWK',
                        }).format(f.amount)}
                      </td>
                      <td className="px-6 py-3.5 text-[#43474f] font-mono">{f.date}</td>
                      <td className="px-6 py-3.5">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${pillStyle}`}>
                          {f.status}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <button 
                          onClick={() => alert(`Opening and downloading proof payment PDF voucher for ${f.category} MWK ${f.amount}...`)}
                          className="text-[#003366] font-bold hover:underline cursor-pointer"
                        >
                          View Voucher
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-3 bg-[#f0f3ff] flex justify-between items-center text-xs text-[#43474f] font-semibold border-t border-[#c3c6d1]">
            <span>Showing {finances.length} of 128 submissions</span>
            <div className="flex gap-2">
              <button 
                onClick={() => alert('Viewing older financial records is simulated.')}
                className="px-3 py-1 bg-white border border-[#c3c6d1] rounded text-[#43474f] hover:bg-[#e7eeff] cursor-pointer"
              >
                Previous
              </button>
              <button 
                onClick={() => alert('Viewing newer financial records is simulated.')}
                className="px-3 py-1 bg-[#001e40] text-white rounded hover:bg-[#003366] cursor-pointer font-bold"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
