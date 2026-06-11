import { useState } from 'react';
import { Church } from '../types';
import { PlusCircle, Search, Filter, Edit, Ban, CheckCircle, ChevronLeft, ChevronRight, X, Phone, User, MapPin } from 'lucide-react';

interface ChurchRegistryProps {
  churches: Church[];
  onAddChurch: (church: Omit<Church, 'id' | 'soulsWon'>) => void;
  onUpdateChurch: (church: Church) => void;
  isAddModalOpen: boolean;
  onCloseAddModal: () => void;
  onOpenAddModal: () => void;
}

export default function ChurchRegistry({
  churches,
  onAddChurch,
  onUpdateChurch,
  isAddModalOpen,
  onCloseAddModal,
  onOpenAddModal,
}: ChurchRegistryProps) {
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Editing state
  const [editingChurch, setEditingChurch] = useState<Church | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Add form fields
  const [addName, setAddName] = useState('');
  const [addRegion, setAddRegion] = useState('Southern Region');
  const [addCity, setAddCity] = useState('');
  const [addPastor, setAddPastor] = useState('');
  const [addContact, setAddContact] = useState('');
  const [addActive, setAddActive] = useState(true);
  const [addSoulTarget, setAddSoulTarget] = useState(200);

  // Filter logic
  const filteredChurches = churches.filter((church) => {
    const matchesSearch = 
      church.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      church.pastor.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRegion = 
      !regionFilter || 
      church.location.toLowerCase().includes(regionFilter.toLowerCase());

    const matchesStatus = 
      !statusFilter || 
      church.status === statusFilter;

    return matchesSearch && matchesRegion && matchesStatus;
  });

  // Pagination calculations
  const totalItems = filteredChurches.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedChurches = filteredChurches.slice(startIndex, startIndex + itemsPerPage);

  const handleSubmitAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addName || !addPastor) {
      alert('Please fill out the church name and leader fields.');
      return;
    }
    onAddChurch({
      name: addName,
      location: `${addCity || 'Campus'}, ${addRegion}`,
      pastor: addPastor,
      contact: addContact || '+265 ...',
      status: addActive ? 'Active' : 'Inactive',
      group: `${addRegion} Group`,
      soulTarget: Number(addSoulTarget),
    });
    // Reset add form
    setAddName('');
    setAddCity('');
    setAddPastor('');
    setAddContact('');
    setAddActive(true);
    setAddSoulTarget(200);
    onCloseAddModal();
  };

  const handleToggleStatus = (church: Church) => {
    const updated = {
      ...church,
      status: (church.status === 'Active' ? 'Inactive' : 'Active') as 'Active' | 'Inactive',
    };
    onUpdateChurch(updated);
  };

  const startEdit = (church: Church) => {
    setEditingChurch(church);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingChurch) {
      onUpdateChurch(editingChurch);
      setEditingChurch(null);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Breadcrumbs & Primary CTA */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#001e40]">Church Registry</h2>
          <p className="text-xs sm:text-sm text-[#43474f]">Manage and monitor all church locations across the zone.</p>
        </div>
        <button
          onClick={onOpenAddModal}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#001e40] text-white px-4 sm:px-5 py-2.5 rounded-lg font-bold shadow-md hover:bg-[#003366] transition-all cursor-pointer active:scale-95 duration-100 text-xs sm:text-sm shrink-0"
        >
          <PlusCircle size={18} />
          <span>Add New Church</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <section className="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#c3c6d1] flex flex-col gap-3 sm:gap-4 sm:flex-wrap sm:items-center">
        <div className="flex-1 w-full sm:min-w-[280px] relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737780]">
            <Search size={16} sm:size={18} />
          </span>
          <input
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs sm:text-sm focus:outline-none"
            placeholder="Search by Church Name or Pastor..."
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
          <select
            className="rounded-lg border border-[#c3c6d1] bg-white py-2 px-3 text-xs font-semibold focus:ring-2 focus:ring-[#003366] text-[#43474f] focus:outline-none cursor-pointer flex-1 sm:flex-none"
            value={regionFilter}
            onChange={(e) => {
              setRegionFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Regions</option>
            <option value="Southern Region">Southern Region</option>
            <option value="Central Region">Central Region</option>
            <option value="Eastern Region">Eastern Region</option>
            <option value="Northern Region">Northern Region</option>
          </select>

          <select
            className="rounded-lg border border-[#c3c6d1] bg-white py-2 px-3 text-xs font-semibold focus:ring-2 focus:ring-[#003366] text-[#43474f] focus:outline-none flex-1 sm:flex-none"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">Status: All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button
            onClick={() => {
              setSearchQuery('');
              setRegionFilter('');
              setStatusFilter('');
              setCurrentPage(1);
            }}
            className="bg-[#f0f3ff] text-[#003366] px-4 py-2 rounded-lg font-bold hover:bg-[#e7eeff] border border-[#c3c6d1] transition-colors text-xs cursor-pointer w-full sm:w-auto"
          >
            Clear Filters
          </button>
        </div>
      </section>

      {/* Church Data Table / Responsive Card Layout */}
      <section className="bg-white rounded-xl shadow-sm border border-[#c3c6d1] overflow-hidden">
        {/* Mobile View: Cards */}
        <div className="block md:hidden divide-y divide-[#c3c6d1]">
          {paginatedChurches.length > 0 ? (
            paginatedChurches.map((church) => (
              <div key={church.id} className="p-4 hover:bg-[#d5e3ff]/15 transition-colors space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-lg bg-[#e7eeff] flex items-center justify-center text-[#003366] shrink-0">
                      <span className="font-extrabold text-[10px]">
                        {church.name.includes('MUST') ? 'MUST' : church.name.includes('MUBAS') ? 'MUBAS' : church.name.includes('KUHeS') ? 'KUHeS' : church.name.includes('UNIMA') ? 'UNIMA' : church.name.includes('LUANAR') ? 'LUANAR' : 'BLW'}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#001e40] text-xs leading-normal">{church.name}</h4>
                      <p className="text-[11px] text-[#43474f] flex items-center gap-1 mt-0.5">
                        <MapPin size={11} className="text-[#737780]" />
                        {church.location}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase shrink-0 ${
                      church.status === 'Active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-red-100 text-[#ba1a1a]'
                    }`}
                  >
                    {church.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px] bg-[#f9f9ff] p-3 rounded-xl border border-[#c3c6d1]/20">
                  <div className="space-y-0.5">
                    <span className="text-[#737780] font-bold block uppercase tracking-wider text-[9px] flex items-center gap-1">
                      <User size={10} />
                      Pastor / Leader
                    </span>
                    <span className="font-bold text-[#001e40]">{church.pastor}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[#737780] font-bold block uppercase tracking-wider text-[9px] flex items-center gap-1">
                      <Phone size={10} />
                      Contact Phone
                    </span>
                    <span className="font-mono font-bold text-[#43474f] block break-all">{church.contact}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-1 gap-2">
                  <div className="text-[11px] font-semibold text-[#43474f]">
                    Zonal Group: <span className="font-bold text-slate-800 bg-[#f0f3ff] px-2 py-0.5 rounded-full text-[10px]">{church.group}</span>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEdit(church)}
                      className="p-2 text-[#003366] hover:bg-[#e7eeff] rounded-lg border border-[#c3c6d1]/50 cursor-pointer flex items-center gap-1 font-bold text-[11px]"
                      title="Edit parameters"
                    >
                      <Edit size={13} />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(church)}
                      className={`p-2 rounded-lg border cursor-pointer flex items-center gap-1 font-bold text-[11px] ${
                        church.status === 'Active'
                          ? 'border-red-200 text-[#ba1a1a] hover:bg-[#ffdad6]'
                          : 'border-green-200 text-green-700 hover:bg-green-100'
                      }`}
                    >
                      <Ban size={13} />
                      <span>{church.status === 'Active' ? 'Deactivate' : 'Activate'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-10 text-center font-semibold text-[#737780] text-xs">
              No records found matching current query.
            </div>
          )}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f0f3ff] border-b border-[#c3c6d1] text-[#43474f] text-[11px] font-bold uppercase tracking-wider">
                <th className="px-6 py-3.5">Church Name</th>
                <th className="px-6 py-3.5">Location</th>
                <th className="px-6 py-3.5">Pastor/Leader</th>
                <th className="px-6 py-3.5">Contact Number</th>
                <th className="px-6 py-3.5 text-center">Status</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c3c6d1] text-xs">
              {paginatedChurches.length > 0 ? (
                paginatedChurches.map((church) => (
                  <tr key={church.id} className="hover:bg-[#d5e3ff]/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#e7eeff] flex items-center justify-center text-[#003366]">
                          <span className="font-extrabold text-[10px]">
                            {church.name.includes('MUST') ? 'MUST' : church.name.includes('MUBAS') ? 'MUBAS' : church.name.includes('KUHeS') ? 'KUHeS' : church.name.includes('UNIMA') ? 'UNIMA' : church.name.includes('LUANAR') ? 'LUANAR' : 'BLW'}
                          </span>
                        </div>
                        <span className="font-bold text-[#001e40]">{church.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#43474f]">{church.location}</td>
                    <td className="px-6 py-4 font-semibold text-[#001e40]">{church.pastor}</td>
                    <td className="px-6 py-4 font-mono text-[#43474f]">{church.contact}</td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          church.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-[#ba1a1a]'
                        }`}
                      >
                        {church.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 shrink-0">
                        <button
                          onClick={() => startEdit(church)}
                          className="p-1.5 text-[#003366] hover:bg-[#e7eeff] rounded transition-colors cursor-pointer"
                          title="Edit church parameters"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(church)}
                          className={`p-1.5 rounded transition-colors cursor-pointer ${
                            church.status === 'Active'
                              ? 'text-[#ba1a1a] hover:bg-[#ffdad6]'
                              : 'text-green-700 hover:bg-green-100'
                          }`}
                          title={church.status === 'Active' ? 'Deactivate church' : 'Activate church'}
                        >
                          {church.status === 'Active' ? <Ban size={14} /> : <CheckCircle size={14} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center font-semibold text-[#737780]">
                    No records found matching current query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination element */}
        <div className="px-6 py-3 bg-[#f0f3ff] flex justify-between items-center text-xs">
          <p className="font-semibold text-[#43474f]">
            Showing {paginatedChurches.length} of {totalItems} churches (Page {currentPage} of {totalPages})
          </p>
          <div className="flex gap-1.5 items-center">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-2 py-1 bg-white border border-[#c3c6d1] rounded disabled:opacity-50 hover:bg-[#e7eeff] transition-colors cursor-pointer text-[#43474f]"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="font-bold text-[#001e40] px-1">{currentPage}</span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-2 py-1 bg-white border border-[#c3c6d1] rounded disabled:opacity-50 hover:bg-[#e7eeff] transition-colors cursor-pointer text-[#43474f]"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Form Dialog Modal: New Church Registration */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001e40]/40 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden transform scale-100 transition-all">
            {/* Modal Header */}
            <div className="bg-[#001e40] text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <PlusCircle size={20} className="text-[#fcd400]" />
                <h3 className="text-base font-bold">Add New Church Record</h3>
              </div>
              <button onClick={onCloseAddModal} className="hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitAdd} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Church Name</label>
                <input
                  className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                  placeholder="e.g. CE Johannesburg South"
                  type="text"
                  required
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Region</label>
                  <select
                    className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none cursor-pointer"
                    value={addRegion}
                    onChange={(e) => setAddRegion(e.target.value)}
                  >
                    <option value="Southern Region">Southern Region</option>
                    <option value="Central Region">Central Region</option>
                    <option value="Eastern Region">Eastern Region</option>
                    <option value="Northern Region">Northern Region</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Campus / City</label>
                  <input
                    className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                    placeholder="e.g. Chichiri, Blantyre"
                    type="text"
                    value={addCity}
                    onChange={(e) => setAddCity(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Senior Leader / Pastor</label>
                  <input
                    className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                    placeholder="Pastor Name"
                    type="text"
                    required
                    value={addPastor}
                    onChange={(e) => setAddPastor(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Soul Harvest Target</label>
                  <input
                    className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                    type="number"
                    required
                    value={addSoulTarget}
                    onChange={(e) => setAddSoulTarget(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Contact Phone</label>
                <input
                  className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                  placeholder="e.g. +265 888 123 456"
                  type="text"
                  value={addContact}
                  onChange={(e) => setAddContact(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2 pt-3">
                <input
                  checked={addActive}
                  onChange={(e) => setAddActive(e.target.checked)}
                  className="rounded text-[#003366] h-4 w-4"
                  id="add_active"
                  type="checkbox"
                />
                <label className="text-xs font-semibold text-[#111c2c] cursor-pointer selection:bg-transparent" htmlFor="add_active">
                  Mark as Active immediately
                </label>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 pt-4 border-t border-[#c3c6d1] mt-4">
                <button
                  type="button"
                  onClick={onCloseAddModal}
                  className="px-4 py-2 rounded-lg border border-[#c3c6d1] text-xs font-bold text-[#43474f] hover:bg-[#f0f3ff] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#fcd400] text-[#001e40] font-bold shadow-md hover:bg-[#e6bf00] text-xs cursor-pointer"
                >
                  Create Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Editing State Modal */}
      {editingChurch && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001e40]/40 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden transform scale-100 transition-all">
            <div className="bg-[#001e40] text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Edit size={20} className="text-[#fcd400]" />
                <h3 className="text-base font-bold">Edit Zonal Church Parameters</h3>
              </div>
              <button onClick={() => setEditingChurch(null)} className="hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Church Name</label>
                <input
                  className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                  type="text"
                  required
                  value={editingChurch.name}
                  onChange={(e) => setEditingChurch({ ...editingChurch, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Location/City</label>
                  <input
                    className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                    type="text"
                    required
                    value={editingChurch.location}
                    onChange={(e) => setEditingChurch({ ...editingChurch, location: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Zonal Group</label>
                  <input
                    className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                    type="text"
                    required
                    value={editingChurch.group}
                    onChange={(e) => setEditingChurch({ ...editingChurch, group: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Senior Leader / Pastor</label>
                  <input
                    className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                    type="text"
                    required
                    value={editingChurch.pastor}
                    onChange={(e) => setEditingChurch({ ...editingChurch, pastor: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Soul Harvest Target</label>
                  <input
                    className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                    type="number"
                    required
                    value={editingChurch.soulTarget}
                    onChange={(e) => setEditingChurch({ ...editingChurch, soulTarget: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Contact Phone</label>
                <input
                  className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                  type="text"
                  required
                  value={editingChurch.contact}
                  onChange={(e) => setEditingChurch({ ...editingChurch, contact: e.target.value })}
                />
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 pt-4 border-t border-[#c3c6d1]/20 mt-4">
                <button
                  type="button"
                  onClick={() => setEditingChurch(null)}
                  className="px-4 py-2 rounded-lg border border-[#c3c6d1] text-xs font-bold text-[#43474f] hover:bg-[#f0f3ff] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#001e40] text-white font-bold shadow-md hover:bg-[#003366] text-xs cursor-pointer"
                >
                  Save Updates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
