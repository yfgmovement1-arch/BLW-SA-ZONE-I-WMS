import { useState } from 'react';
import { ShieldCheck, UserPlus, Trash2, Mail, CheckCircle2, X } from 'lucide-react';

interface ZonalUser {
  id: string;
  name: string;
  role: string;
  email: string;
  status: 'Active' | 'Deactivated';
  lastActive: string;
}

export default function UserManagement() {
  const [users, setUsers] = useState<ZonalUser[]>([
    {
      id: '1',
      name: 'Pastor David',
      role: 'Zonal Representative',
      email: 'pastor.david@blwsazone1.org',
      status: 'Active',
      lastActive: '5 mins ago',
    },
    {
      id: '2',
      name: 'Admin Unit I',
      role: 'Super Administrator',
      email: 'admin.unit1@blwsazone1.org',
      status: 'Active',
      lastActive: 'Online Now',
    },
    {
      id: '3',
      name: 'Pastor Sarah Khumalo',
      role: 'Group Coordinator',
      email: 'sarah.khumalo@blwsazone1.org',
      status: 'Active',
      lastActive: '3 hours ago',
    },
    {
      id: '4',
      name: 'Pastor Michael Ngidi',
      role: 'Group Pastor',
      email: 'michael.ngidi@blwsazone1.org',
      status: 'Active',
      lastActive: 'Yesterday',
    },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('Group Pastor');
  const [email, setEmail] = useState('');

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Please fill out all user information fields.');
      return;
    }
    const newUser: ZonalUser = {
      id: Date.now().toString(),
      name,
      role,
      email,
      status: 'Active',
      lastActive: 'NeverLoggedIn',
    };
    setUsers([...users, newUser]);
    setName('');
    setEmail('');
    setIsAddModalOpen(false);
    alert('Administrative credentials dispatched to target mail box!');
  };

  const handleToggleStatus = (id: string) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        return {
          ...u,
          status: u.status === 'Active' ? 'Deactivated' : 'Active'
        } as ZonalUser;
      }
      return u;
    }));
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Are you absolutely sure you want to revoke this user account access?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-[#001e40]">User Manager Portal</h2>
          <p className="text-sm text-[#43474f]">Assign, coordinate, and supervise authorized accounts for Zonal Group leaders.</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-[#001e40] text-white px-5 py-2.5 rounded-lg text-xs font-bold shadow-md hover:bg-[#003366] transition-all cursor-pointer"
        >
          <UserPlus size={14} />
          <span>Invite New Admin</span>
        </button>
      </div>

      <section className="bg-white rounded-xl border border-[#c3c6d1] shadow-sm overflow-hidden text-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f0f3ff] text-[#43474f] text-[11px] font-bold uppercase tracking-wider border-b border-[#c3c6d1]">
                <th className="px-6 py-3.5">User</th>
                <th className="px-6 py-3.5">Zonal Office Role</th>
                <th className="px-6 py-3.5">Email Address</th>
                <th className="px-6 py-3.5">Last Interaction</th>
                <th className="px-6 py-3.5 text-center">Status</th>
                <th className="px-6 py-3.5 text-right">Revocation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c3c6d1]">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[#d5e3ff]/20 transition-colors">
                  <td className="px-6 py-4 font-bold text-[#001e40]">{user.name}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f0f3ff] text-[#003366] font-bold tracking-wide">
                      <ShieldCheck size={11} />
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-[#43474f] hover:underline">
                    <a href={`mailto:${user.email}`} className="flex items-center gap-1">{user.email}</a>
                  </td>
                  <td className="px-6 py-4 text-[#43474f] font-semibold">{user.lastActive}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleToggleStatus(user.id)}
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase cursor-pointer ${
                        user.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-[#ba1a1a]'
                      }`}
                    >
                      {user.status}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="p-1 px-2 hover:bg-[#ffdad6] text-[#ba1a1a] rounded transition-colors cursor-pointer inline-flex items-center gap-1 font-bold"
                    >
                      <Trash2 size={13} />
                      <span>Revoke</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Invite user modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001e40]/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden transform scale-100 transition-all">
            <div className="bg-[#001e40] text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <UserPlus size={18} className="text-[#fcd400]" />
                <h3 className="text-sm font-bold">Invite New Administrator</h3>
              </div>
              <button onClick={() => setIsAddModalOpen(false)} className="hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Full Name</label>
                <input
                  className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                  placeholder="e.g. Deacon Joshua Molefe"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Administrative Role</label>
                <select
                  className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] bg-white text-xs focus:ring-2 focus:ring-[#003366] focus:outline-none"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="Group Coordinator">Group Coordinator</option>
                  <option value="Group Pastor">Group Pastor</option>
                  <option value="Zonal Cell Leader">Zonal Cell Leader</option>
                  <option value="Regional Super Auditor">Regional Super Auditor</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#43474f] uppercase tracking-wider">Email Address</label>
                <input
                  className="w-full px-3 py-2 rounded-lg border border-[#c3c6d1] focus:ring-2 focus:ring-[#003366] text-xs focus:outline-none"
                  placeholder="e.g. joshua@yourdomain.org"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#c3c6d1]/20 mt-4">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#c3c6d1] text-xs font-bold text-[#43474f] hover:bg-[#f0f3ff] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#fcd400] text-[#001e40] font-bold shadow-md hover:bg-[#e6bf00] text-xs cursor-pointer"
                >
                  Confirm & Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
