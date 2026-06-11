import { useState } from 'react';
import { Pastor } from '../types';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  User, 
  Badge, 
  Phone, 
  CheckCircle2, 
  AlertCircle,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PastorManagementProps {
  pastors: Pastor[];
  onAddPastor: (pastor: Omit<Pastor, 'id'>) => void;
  onUpdatePastor: (pastor: Pastor) => void;
  onDeletePastor: (id: string) => void;
}

export default function PastorManagement({
  pastors,
  onAddPastor,
  onUpdatePastor,
  onDeletePastor,
}: PastorManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingPastor, setEditingPastor] = useState<Pastor | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    contact: '',
    status: 'Active' as const,
  });

  const filteredPastors = pastors.filter(
    (pastor) =>
      pastor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pastor.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pastor.contact.includes(searchQuery)
  );

  const handleOpenAddModal = () => {
    setEditingPastor(null);
    setFormData({ name: '', title: '', contact: '', status: 'Active' });
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (pastor: Pastor) => {
    setEditingPastor(pastor);
    setFormData({
      name: pastor.name,
      title: pastor.title,
      contact: pastor.contact,
      status: pastor.status,
    });
    setIsAddModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setEditingPastor(null);
    setFormData({ name: '', title: '', contact: '', status: 'Active' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.title || !formData.contact) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingPastor) {
      onUpdatePastor({
        ...editingPastor,
        ...formData,
      });
    } else {
      onAddPastor(formData);
    }

    handleCloseModal();
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-gradient-to-br from-[#f5f7fa] to-white">
      {/* Header Section */}
      <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 border-b border-[#e0e4eb]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001e40] mb-1">Pastor Database</h1>
            <p className="text-xs sm:text-sm text-[#737780]">Manage pastors and their titles</p>
          </div>
          <button
            onClick={handleOpenAddModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#003366] text-white rounded-lg hover:bg-[#002244] transition-colors font-semibold text-sm shrink-0"
          >
            <Plus size={18} />
            Add Pastor
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737780]" size={18} />
          <input
            type="text"
            placeholder="Search by name, title, or contact..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-[#c3c6d1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366] focus:border-transparent text-sm"
          />
        </div>
      </div>

      {/* Pastors Grid */}
      <div className="flex-1 overflow-auto p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence>
            {filteredPastors.length > 0 ? (
              filteredPastors.map((pastor) => (
                <motion.div
                  key={pastor.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-[#e0e4eb] p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#003366] to-[#001e40] rounded-full flex items-center justify-center shrink-0">
                        <User size={20} className="text-white" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-[#001e40] truncate">{pastor.name}</h3>
                        <p className="text-xs text-[#737780] truncate">{pastor.title}</p>
                      </div>
                    </div>
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold shrink-0 ml-2 ${
                      pastor.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {pastor.status === 'Active' ? (
                        <CheckCircle2 size={14} />
                      ) : (
                        <AlertCircle size={14} />
                      )}
                      <span className="hidden sm:inline">{pastor.status}</span>
                    </div>
                  </div>

                  <div className="space-y-2 sm:space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <Badge size={14} className="text-[#003366] shrink-0" />
                      <span className="text-[#43474f] truncate">{pastor.title}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <Phone size={14} className="text-[#003366] shrink-0" />
                      <span className="text-[#43474f] truncate">{pastor.contact}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-[#e0e4eb]">
                    <button
                      onClick={() => handleOpenEditModal(pastor)}
                      className="flex items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold text-[#003366] bg-[#e7eeff] rounded-lg hover:bg-[#d4deff] transition-colors"
                    >
                      <Edit2 size={14} />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => onDeletePastor(pastor.id)}
                      className="flex items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold text-red-700 bg-red-100 rounded-lg hover:bg-red-200 transition-colors"
                    >
                      <Trash2 size={14} />
                      <span>Delete</span>
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-12">
                <User size={48} className="text-[#c3c6d1] mb-4" />
                <p className="text-[#737780] font-semibold">No pastors found</p>
                <p className="text-xs sm:text-sm text-[#a0a4ac]">
                  {searchQuery ? 'Try adjusting your search' : 'Add a new pastor to get started'}
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Add/Edit Pastor Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-lg shadow-xl max-w-md w-full"
            >
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#e0e4eb]">
                <h2 className="text-lg sm:text-xl font-bold text-[#001e40]">
                  {editingPastor ? 'Edit Pastor' : 'Add New Pastor'}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="p-1 hover:bg-[#f0f3ff] rounded-full transition-colors"
                >
                  <X size={20} className="text-[#737780]" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-[#001e40] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#c3c6d1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366] text-sm"
                    placeholder="Enter pastor's full name"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-[#001e40] mb-2">
                    Title/Position *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#c3c6d1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366] text-sm"
                    placeholder="e.g., Campus Chaplain, Head Pastor"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-[#001e40] mb-2">
                    Contact *
                  </label>
                  <input
                    type="tel"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#c3c6d1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366] text-sm"
                    placeholder="e.g., +265 888 123 456"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-[#001e40] mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Active' | 'Inactive' })}
                    className="w-full px-4 py-2.5 border border-[#c3c6d1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003366] text-sm"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-4 py-2.5 border border-[#c3c6d1] text-[#43474f] rounded-lg hover:bg-[#f5f7fa] transition-colors font-semibold text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 bg-[#003366] text-white rounded-lg hover:bg-[#002244] transition-colors font-semibold text-sm"
                  >
                    {editingPastor ? 'Update' : 'Add'} Pastor
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
