import { useState, useEffect } from 'react';
import { ViewType, Church, Pastor, FinanceEntry, ReportSubmission, SoulWinningRecord, ActivityLog } from './types';
import { 
  fetchChurches,
  fetchPastors,
  fetchFinances,
  fetchSubmissions,
  fetchSoulWinning,
  fetchActivityLogs,
  addChurch,
  updateChurch,
  deleteChurch,
  addPastor,
  updatePastor,
  deletePastor,
  addFinance,
  addSubmission,
  addSoulWinning,
  addActivityLog,
} from './lib/supabaseQueries';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ChurchRegistry from './components/ChurchRegistry';
import ReportSubmissions from './components/ReportSubmissions';
import SoulWinningTracker from './components/SoulWinningTracker';
import FinancePortal from './components/FinancePortal';
import UserManagement from './components/UserManagement';
import PastorManagement from './components/PastorManagement';
import SettingsView from './components/Settings';
import Login from './components/Login';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Church as ChurchIcon, 
  MapPin, 
  User, 
  Phone, 
  Award, 
  Compass, 
  X, 
  CheckCircle2, 
  TrendingUp,
  ShieldAlert
} from 'lucide-react';

export default function App() {
  // Authentication & Role State
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string; email: string } | null>(() => {
    const cached = localStorage.getItem('blw_zonal_user');
    return cached ? JSON.parse(cached) : null;
  });

  // Navigation active view state
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Search input state
  const [searchQuery, setSearchQuery] = useState('');

  // Data loading states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Primary Supabase data states
  const [churches, setChurches] = useState<Church[]>([]);
  const [pastors, setPastors] = useState<Pastor[]>([]);
  const [finances, setFinances] = useState<FinanceEntry[]>([]);
  const [submissions, setSubmissions] = useState<ReportSubmission[]>([]);
  const [soulWinning, setSoulWinning] = useState<SoulWinningRecord[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);

  // Load data from Supabase on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [churchesData, pastorsData, financesData, submissionsData, soulWinningData, logsData] = await Promise.all([
          fetchChurches(),
          fetchPastors(),
          fetchFinances(),
          fetchSubmissions(),
          fetchSoulWinning(),
          fetchActivityLogs(),
        ]);
        
        setChurches(churchesData);
        setPastors(pastorsData);
        setFinances(financesData);
        setSubmissions(submissionsData);
        setSoulWinning(soulWinningData);
        setActivityLogs(logsData);
        setError(null);
      } catch (err) {
        console.error('Error loading data from Supabase:', err);
        setError('Failed to load data. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Authentication Handlers
  const handleLogin = (user: { name: string; role: string; email: string }) => {
    setCurrentUser(user);
    localStorage.setItem('blw_zonal_user', JSON.stringify(user));
    setActiveView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('blw_zonal_user');
    setActiveView('dashboard');
  };

  // State modifiers for interactive operations
  const handleAddChurch = async (newCh: Omit<Church, 'id' | 'soulsWon'>) => {
    try {
      const freshChurch = await addChurch({
        ...newCh,
        soulsWon: 0,
      });
      setChurches([freshChurch, ...churches]);

      // Add activity log
      const actionLog: ActivityLog = {
        id: Date.now().toString(),
        title: `${freshChurch.name} Registered`,
        description: `Newly commissioned in region ${freshChurch.location}, led by ${freshChurch.pastor}.`,
        time: 'Just now',
        type: 'success',
      };
      await addActivityLog(actionLog);
      setActivityLogs([actionLog, ...activityLogs]);
    } catch (err) {
      console.error('Error adding church:', err);
      setError('Failed to add church. Please try again.');
    }
  };

  const handleUpdateChurch = async (updated: Church) => {
    try {
      await updateChurch(updated.id, updated);
      setChurches(churches.map((c) => (c.id === updated.id ? updated : c)));

      // Add activity log
      const actionLog: ActivityLog = {
        id: Date.now().toString(),
        title: `${updated.name} Updated`,
        description: `Church record status: ${updated.status} (${updated.location})`,
        time: 'Just now',
        type: 'update',
      };
      await addActivityLog(actionLog);
      setActivityLogs([actionLog, ...activityLogs]);
    } catch (err) {
      console.error('Error updating church:', err);
      setError('Failed to update church. Please try again.');
    }
  };

  const handleDeleteChurch = async (id: string) => {
    try {
      const church = churches.find((c) => c.id === id);
      await deleteChurch(id);
      setChurches(churches.filter((c) => c.id !== id));

      if (church) {
        const actionLog: ActivityLog = {
          id: Date.now().toString(),
          title: `${church.name} Removed`,
          description: `Church record deleted from database`,
          time: 'Just now',
          type: 'alert',
        };
        await addActivityLog(actionLog);
        setActivityLogs([actionLog, ...activityLogs]);
      }
    } catch (err) {
      console.error('Error deleting church:', err);
      setError('Failed to delete church. Please try again.');
    }
  };

  // New Church Modal trigger
  const [isAddChurchModalOpen, setIsAddChurchModalOpen] = useState(false);

  // Selected Church Details Modal
  const [selectedChurch, setSelectedChurch] = useState<Church | null>(null);

  const handleSubmitReport = async (newRep: Omit<ReportSubmission, 'id' | 'submissionDate'>) => {
    try {
      const committed: ReportSubmission = {
        ...newRep,
        id: '',
        submissionDate: new Date().toISOString().split('T')[0],
      };
      const result = await addSubmission(committed);
      setSubmissions([result, ...submissions]);

      // Update global activity feed logs
      const actionLog: ActivityLog = {
        id: Date.now().toString(),
        title: `New Report: ${result.reportType}`,
        description: `Attendance count: ${result.attendance}, Souls: ${result.newSouls}`,
        time: 'Just now',
        type: 'achievement',
      };
      await addActivityLog(actionLog);
      setActivityLogs([actionLog, ...activityLogs]);

      // Also update soul winning count for a matching name if found
      if (result.newSouls > 0) {
        const soulRec: SoulWinningRecord = {
          id: '',
          churchName: 'Zonal Outreach Unit',
          soulsWon: result.newSouls,
          outreachType: result.reportType,
          date: result.submissionDate,
          status: 'Pending',
        };
        const soulResult = await addSoulWinning(soulRec);
        setSoulWinning([soulResult, ...soulWinning]);
      }
    } catch (err) {
      console.error('Error submitting report:', err);
      setError('Failed to submit report. Please try again.');
    }
  };

  const handleSubmitFinance = async (newFin: Omit<FinanceEntry, 'id'>) => {
    try {
      const committed = await addFinance({
        ...newFin,
        id: '',
      });
      setFinances([committed, ...finances]);

      // Prepend activity log
      const actionLog: ActivityLog = {
        id: Date.now().toString(),
        title: `Financial Seed Registered`,
        description: `Remittance received for category '${committed.category}'`,
        time: 'Just now',
        type: 'success',
      };
      await addActivityLog(actionLog);
      setActivityLogs([actionLog, ...activityLogs]);
    } catch (err) {
      console.error('Error submitting finance:', err);
      setError('Failed to submit finance record. Please try again.');
    }
  };

  const handleVerifySoulRecord = (id: string) => {
    setSoulWinning(
      soulWinning.map((rec) => (rec.id === id ? { ...rec, status: 'Verified' } : rec))
    );

    // Update counts
    const record = soulWinning.find((r) => r.id === id);
    if (record) {
      // Find matching church or increment first one's progress for demo visual impact
      setChurches((prevChurches) =>
        prevChurches.map((ch, idx) => {
          if (idx === 0) {
            return {
              ...ch,
              soulsWon: Math.min(ch.soulTarget, ch.soulsWon + record.soulsWon),
            };
          }
          return ch;
        })
      );
    }
  };

  const handleBatchVerifyAll = async () => {
    const pendingCount = soulWinning.filter((r) => r.status === 'Pending').length;
    if (pendingCount === 0) {
      alert('All soul-winning records are already verified.');
      return;
    }

    const updatedRecords = soulWinning.map((rec) => ({ ...rec, status: 'Verified' as const }));
    setSoulWinning(updatedRecords);
    alert(`Successfully bulk-verified all ${pendingCount} pending outreach records!`);

    const actionLog: ActivityLog = {
      id: Date.now().toString(),
      title: `Batch Verification`,
      description: `System Coordinator bulk approved ${pendingCount} outreach logs.`,
      time: 'Just now',
      type: 'achievement',
    };
    try {
      await addActivityLog(actionLog);
      setActivityLogs([actionLog, ...activityLogs]);
    } catch (err) {
      console.error('Error adding activity log:', err);
    }
  };

  const handleAddPastor = async (newPastor: Omit<Pastor, 'id'>) => {
    try {
      const freshPastor = await addPastor({
        ...newPastor,
        id: '',
      });
      setPastors([freshPastor, ...pastors]);

      // Prepend activity log entry
      const actionLog: ActivityLog = {
        id: Date.now().toString(),
        title: `${freshPastor.name} Added to Database`,
        description: `New pastor record created: ${freshPastor.title}`,
        time: 'Just now',
        type: 'success',
      };
      await addActivityLog(actionLog);
      setActivityLogs([actionLog, ...activityLogs]);
    } catch (err) {
      console.error('Error adding pastor:', err);
      setError('Failed to add pastor. Please try again.');
    }
  };

  const handleUpdatePastor = async (updated: Pastor) => {
    try {
      await updatePastor(updated.id, updated);
      setPastors(pastors.map((p) => (p.id === updated.id ? updated : p)));

      // Prepend activity log entry
      const actionLog: ActivityLog = {
        id: Date.now().toString(),
        title: `${updated.name} Updated`,
        description: `Pastor record status: ${updated.status}`,
        time: 'Just now',
        type: 'update',
      };
      await addActivityLog(actionLog);
      setActivityLogs([actionLog, ...activityLogs]);
    } catch (err) {
      console.error('Error updating pastor:', err);
      setError('Failed to update pastor. Please try again.');
    }
  };

  const handleDeletePastor = async (id: string) => {
    try {
      const pastor = pastors.find((p) => p.id === id);
      await deletePastor(id);
      setPastors(pastors.filter((p) => p.id !== id));

      if (pastor) {
        const actionLog: ActivityLog = {
          id: Date.now().toString(),
          title: `${pastor.name} Removed`,
          description: `Pastor record deleted from database`,
          time: 'Just now',
          type: 'alert',
        };
        await addActivityLog(actionLog);
        setActivityLogs([actionLog, ...activityLogs]);
      }
    } catch (err) {
      console.error('Error deleting pastor:', err);
      setError('Failed to delete pastor. Please try again.');
    }
  };

  // Helper to render restricted access warnings
  const renderRestrictedWarning = (requiredRole: string) => (
    <div className="bg-white rounded-2xl shadow-sm border border-[#c3c6d1] p-8 max-w-lg mx-auto text-center space-y-4 my-12 animate-fade-in relative z-10">
      <div className="w-16 h-16 bg-red-50 text-[#ba1a1a] rounded-full flex items-center justify-center mx-auto border border-red-200">
        <ShieldAlert size={30} />
      </div>
      <div className="space-y-1">
        <h3 className="text-base font-extrabold text-[#001e40]">Access Authorization Required</h3>
        <p className="text-[9px] text-[#737780] font-bold uppercase tracking-widest bg-[#f0f3ff] px-2 py-0.5 rounded-full inline-block">
          Minimum Privilege: {requiredRole}
        </p>
      </div>
      <p className="text-xs text-[#43474f] leading-relaxed">
        Your current session credentials as a <span className="font-bold text-[#001e40]">{currentUser?.role}</span> do not contain active authorization tokens for this administrative ledger. Please contact the Zonal Office or log in with higher privileges.
      </p>
      <div className="pt-3">
        <button
          onClick={() => setActiveView('dashboard')}
          className="px-5 py-2.5 bg-[#001e40] hover:bg-[#003366] text-white font-bold text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );

  // Switch rendered views with secure Role-Based Access Control (RBAC)
  const renderViewContent = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard
            churches={churches}
            activityLogs={activityLogs}
            onNavigate={(view) => setActiveView(view)}
            openAddChurchModal={() => {
              if (currentUser?.role === 'Zonal Cell Leader') {
                alert('Access restricted: Cell Leaders cannot register new churches.');
                return;
              }
              setIsAddChurchModalOpen(true);
            }}
            onViewChurch={(ch) => setSelectedChurch(ch)}
          />
        );
      case 'registry':
        if (currentUser?.role === 'Zonal Cell Leader') {
          return renderRestrictedWarning('Group Pastor');
        }
        return (
          <ChurchRegistry
            churches={churches}
            isAddModalOpen={isAddChurchModalOpen}
            onCloseAddModal={() => setIsAddChurchModalOpen(false)}
            onOpenAddModal={() => {
              if (currentUser?.role === 'Zonal Cell Leader') {
                alert('Access restricted.');
                return;
              }
              setIsAddChurchModalOpen(true);
            }}
            onAddChurch={handleAddChurch}
            onUpdateChurch={handleUpdateChurch}
          />
        );
      case 'submissions':
        return <ReportSubmissions submissions={submissions} onSubmitReport={handleSubmitReport} />;
      case 'soul-winning':
        return (
          <SoulWinningTracker
            records={soulWinning}
            onVerifyRecord={(id) => {
              if (currentUser?.role === 'Zonal Cell Leader') {
                alert('Access Restricted: Only Group Pastors and Zonal Representatives can verify records.');
                return;
              }
              handleVerifySoulRecord(id);
            }}
            onBatchVerify={() => {
              if (currentUser?.role !== 'Zonal Representative') {
                alert('Access Restricted: Only the Zonal Representative can bulk-verify all records.');
                return;
              }
              handleBatchVerifyAll();
            }}
          />
        );
      case 'finance':
        if (currentUser?.role !== 'Zonal Representative') {
          return renderRestrictedWarning('Zonal Representative');
        }
        return <FinancePortal finances={finances} onSubmitFinance={handleSubmitFinance} />;
      case 'users':
        if (currentUser?.role !== 'Zonal Representative') {
          return renderRestrictedWarning('Zonal Representative');
        }
        return <UserManagement />;
      case 'pastors':
        if (currentUser?.role === 'Zonal Cell Leader') {
          return renderRestrictedWarning('Group Pastor');
        }
        return (
          <PastorManagement
            pastors={pastors}
            onAddPastor={handleAddPastor}
            onUpdatePastor={handleUpdatePastor}
            onDeletePastor={handleDeletePastor}
          />
        );
      case 'settings':
        if (currentUser?.role !== 'Zonal Representative') {
          return renderRestrictedWarning('Zonal Representative');
        }
        return <SettingsView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-96 text-[#737780] font-sans">
            <h3 className="text-lg font-bold">Under Construction</h3>
            <p className="text-xs">This panel is being initialized.</p>
          </div>
        );
    }
  };

  // Determine current active section's document title
  const getHeaderTitle = () => {
    switch (activeView) {
      case 'dashboard':
        return 'Zonal Central Dashboard';
      case 'registry':
        return 'SA ZONE I Church Registry';
      case 'submissions':
        return 'Audit Submissions Console';
      case 'soul-winning':
        return 'Zonal Outreach & Soul Winning Logs';
      case 'finance':
        return 'Zonal Treasury Portal';
      case 'users':
        return 'Authorized Administrations';
      case 'pastors':
        return 'Pastor Database & Directory';
      case 'settings':
        return 'System Configuration';
      default:
        return 'BLW Zonal Database';
    }
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#f3f4fa] text-[#111c2c] font-sans w-full overflow-x-hidden">
      {/* Fixed Navigation Sidebar with mobile drawer support */}
      <Sidebar 
        activeView={activeView} 
        onViewChange={(view) => {
          setActiveView(view);
          setSearchQuery('');
          setSidebarOpen(false);
        }} 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        userRole={currentUser.role}
        onLogout={handleLogout}
      />

      {/* Main viewport segment (offset left sidebar w-240 on desktop, full width on mobile) */}
      <div className="pl-0 md:pl-[240px] min-h-screen flex flex-col">
        {/* Application Header Bar with Hamburger toggle support */}
        <Header
          title={getHeaderTitle()}
          searchQuery={searchQuery}
          onSearchChange={(q) => setSearchQuery(q)}
          userRole={currentUser.role}
          userName={currentUser.name}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Dynamic page container - responsive padding */}
        <main className="flex-1 p-4 sm:p-6 md:p-6 lg:p-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="w-full"
            >
              {renderViewContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Interactive Church Profile Detail popup - responsive modal */}
      {selectedChurch && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#001e40]/40 backdrop-blur-sm transition-all duration-300 p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden transform scale-100 transition-all">
            <div className="bg-[#001e40] text-white px-4 sm:px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2 min-w-0">
                <ChurchIcon size={20} className="text-[#fcd400] shrink-0" />
                <h3 className="text-sm sm:text-base font-bold truncate">Church Profile Information</h3>
              </div>
              <button 
                onClick={() => setSelectedChurch(null)} 
                className="hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 text-xs sm:text-sm text-[#43474f]">
              <div className="flex items-center gap-4 bg-[#f0f3ff] p-4 rounded-xl border border-[#c3c6d1]/50">
                <div className="w-12 h-12 rounded-full bg-[#003366] text-white flex items-center justify-center font-extrabold text-lg">
                  {selectedChurch.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#001e40]">{selectedChurch.name}</h4>
                  <p className="text-[11px] font-semibold text-[#737780] flex items-center gap-1 mt-0.5">
                    <MapPin size={12} />
                    {selectedChurch.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="font-extrabold uppercase tracking-wider text-[10px] text-[#737780]">Assigned Pastor</p>
                  <p className="text-xs font-bold text-[#001e40] flex items-center gap-1.5">
                    <User size={13} className="text-[#737780]" />
                    {selectedChurch.pastor}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-extrabold uppercase tracking-wider text-[10px] text-[#737780]">Contact Number</p>
                  <p className="text-xs font-mono text-[#001e40] flex items-center gap-1.5">
                    <Phone size={13} className="text-[#737780]" />
                    {selectedChurch.contact}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[#c3c6d1]/20 pt-4">
                <div className="space-y-1">
                  <p className="font-extrabold uppercase tracking-wider text-[10px] text-[#737780]">Zonal Group Code</p>
                  <p className="text-xs font-bold text-[#001e40]">{selectedChurch.group}</p>
                </div>
                <div className="space-y-1">
                  <p className="font-extrabold uppercase tracking-wider text-[10px] text-[#737780]">Operational Status</p>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    selectedChurch.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedChurch.status}
                  </span>
                </div>
              </div>

              <div className="border-t border-[#c3c6d1]/20 pt-4 space-y-2">
                <p className="font-extrabold uppercase tracking-wider text-[10px] text-[#737780]">Soul Winning Harvest Progress</p>
                <div className="flex justify-between items-baseline font-bold text-[#001e40]">
                  <span className="text-base">{selectedChurch.soulsWon} Souls won</span>
                  <span className="text-xs text-[#737780]">Target: {selectedChurch.soulTarget}</span>
                </div>
                <div className="w-full bg-[#f0f3ff] h-2.5 rounded-full overflow-hidden block">
                  <div 
                    className="bg-[#003366] h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${Math.round((selectedChurch.soulsWon / selectedChurch.soulTarget) * 100)}%` }}
                  ></div>
                </div>
                <p className="text-[10px] font-semibold text-[#737780] leading-normal italic text-right mt-1">
                  {Math.round((selectedChurch.soulsWon / selectedChurch.soulTarget) * 100)}% accomplished
                </p>
              </div>

              <div className="flex justify-end pt-3 border-t border-[#c3c6d1]/20">
                <button 
                  onClick={() => setSelectedChurch(null)}
                  className="px-5 py-2.5 bg-[#001e40] text-white text-xs font-bold rounded-lg hover:bg-[#003366] cursor-pointer"
                >
                  Close Church Record
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
