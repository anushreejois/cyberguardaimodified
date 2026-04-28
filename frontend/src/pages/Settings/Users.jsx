/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { 
  FiUsers, FiSearch, FiUserPlus, FiEdit2, FiTrash2, 
  FiShield, FiActivity, FiFilter, FiCheckCircle, FiAlertCircle 
} from 'react-icons/fi';
import { ShieldAlert, User, Terminal, ChevronRight, Loader2, Target } from 'lucide-react';
import UserModal from './UserModal';
import NordicLayout from '../../components/common/Layout/NordicLayout';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Arctic Forest Theme
  const theme = {
    mint: '#4ade80',
    teal: '#2dd4bf',
    crimson: '#ff003c',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  useEffect(() => {
    fetchUsers();
  }, [filterRole, filterStatus, searchTerm]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      let url = 'http://localhost:5000/api/users?';
      if (filterRole) url += `role=${filterRole}&`;
      if (filterStatus) url += `status=${filterStatus}&`;
      if (searchTerm) url += `search=${searchTerm}`;

      const response = await fetch(url);
      const data = await response.json();
      if (data.success) setUsers(data.users);
    } catch (error) {
      console.error('Neural Link Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('CRITICAL: Permanently revoke node access? This cannot be reversed.')) return;
    try {
      const response = await fetch(`http://localhost:5000/api/users/${userId}`, { method: 'DELETE' });
      const data = await response.json();
      if (data.success) fetchUsers();
    } catch (error) {
      console.error('Revocation Failure:', error);
    }
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <ShieldAlert className="text-[#ff003c]" size={28} />;
      case 'security_analyst': return <Target className="text-[#2dd4bf]" size={28} />;
      default: return <User className="text-[#648a7e]" size={28} />;
    }
  };

  return (
    <NordicLayout 
      title="Identity & Access Hub" 
      subtitle="Manage security personnel credentials and protocol permissions"
      icon={FiUsers}
    >
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700 pb-20">
        
        {/* 📊 Intelligence Summary Ribbon */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Nodes', val: users.length, icon: FiUsers, color: theme.teal },
            { label: 'Active Uplinks', val: users.filter(u => u.isActive).length, icon: FiCheckCircle, color: theme.mint },
            { label: 'Revoked/Inactive', val: users.filter(u => !u.isActive).length, icon: FiAlertCircle, color: theme.crimson }
          ].map((s, i) => (
            <div key={i} className="nordic-card p-6 bg-[#051a14] border-[#0f2922] group hover:border-[#2dd4bf]/40 transition-all">
              <div className="flex items-center gap-5">
                <div className="p-4 bg-[#010806] rounded-2xl border border-[#0f2922]">
                  <s.icon size={24} style={{ color: s.color }} />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-[#f0fdf4] tracking-tighter">{s.val}</h3>
                  <p className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest mt-1">{s.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 🔍 Filter & Action Console */}
        <div className="nordic-card p-6 bg-[#051a14] border-[#0f2922] flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[300px] relative group">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#648a7e] group-focus-within:text-[#2dd4bf] transition-colors" />
            <input
              type="text"
              placeholder="Search node identifier or protocol route..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-[#010806] border border-[#0f2922] rounded-xl text-[#f0fdf4] text-xs font-bold outline-none focus:border-[#2dd4bf] transition-all"
            />
          </div>

          <div className="flex items-center gap-3">
            <select 
              value={filterRole} 
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-3.5 bg-[#010806] border border-[#0f2922] rounded-xl text-[#648a7e] text-[10px] font-black uppercase tracking-widest outline-none focus:border-[#2dd4bf] cursor-pointer"
            >
              <option value="">All Roles</option>
              <option value="admin">Administrator</option>
              <option value="security_analyst">Security Analyst</option>
              <option value="user">Standard Operator</option>
            </select>

            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3.5 bg-[#010806] border border-[#0f2922] rounded-xl text-[#648a7e] text-[10px] font-black uppercase tracking-widest outline-none focus:border-[#2dd4bf] cursor-pointer"
            >
              <option value="">All Status</option>
              <option value="active">Online</option>
              <option value="inactive">Offline</option>
            </select>

            <button 
              onClick={() => { setSelectedUser(null); setIsModalOpen(true); }}
              className="flex items-center gap-2 bg-[#2dd4bf] text-[#020d0a] px-6 py-3.5 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-[#4ade80] transition-all shadow-lg shadow-[#2dd4bf]/10"
            >
              <FiUserPlus size={14} /> Provision Node
            </button>
          </div>
        </div>

        {/* 👥 User Matrix Grid */}
        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center">
            <Loader2 className="w-12 h-12 text-[#4ade80] animate-spin" />
            <p className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.3em] mt-6">Accessing Identity Ledger...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="nordic-card p-20 border border-dashed border-[#0f2922] flex flex-col items-center text-center">
            <Terminal size={48} className="text-[#648a7e] opacity-20 mb-6" />
            <h3 className="text-[#f0fdf4] font-black uppercase tracking-widest">No Intelligence nodes found</h3>
            <p className="text-[#648a7e] text-xs mt-2 uppercase font-bold">Protocol yield: NULL results</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {users.map(user => (
              <div 
                key={user._id} 
                className="nordic-card bg-[#051a14] border border-[#0f2922] p-8 hover:border-[#2dd4bf]/40 transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden"
              >
                {/* HUD Elements */}
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                  <Terminal size={80} />
                </div>

                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className="w-16 h-16 bg-[#010806] border border-[#0f2922] rounded-2xl flex items-center justify-center shadow-inner group-hover:border-[#4ade80]/30 transition-colors">
                    {getRoleIcon(user.role)}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEditUser(user)} className="w-8 h-8 bg-[#2dd4bf]/10 border border-[#2dd4bf]/20 rounded-lg flex items-center justify-center text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-[#020d0a] transition-all">
                      <FiEdit2 size={14} />
                    </button>
                    <button onClick={() => handleDelete(user._id)} className="w-8 h-8 bg-[#ff003c]/10 border border-[#ff003c]/20 rounded-lg flex items-center justify-center text-[#ff003c] hover:bg-[#ff003c] hover:text-white transition-all">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4 mb-6 relative z-10">
                  <div>
                    <h3 className="text-lg font-black text-[#f0fdf4] uppercase tracking-tight truncate">{user.fullName}</h3>
                    <p className="text-[10px] font-mono text-[#2dd4bf] truncate">{user.email}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest">Affiliation</p>
                    <p className="text-xs font-bold text-[#f0fdf4]">{user.organization || 'UNALIGNED NODE'}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-[#0f2922]">
                  <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border ${
                    user.role === 'admin' ? 'border-[#ff003c] text-[#ff003c]' : 'border-[#2dd4bf] text-[#2dd4bf]'
                  }`}>
                    {user.role.replace('_', ' ')}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border ${
                    user.isActive ? 'border-[#4ade80] text-[#4ade80]' : 'border-[#648a7e] text-[#648a7e]'
                  }`}>
                    {user.isActive ? 'Uplink: Active' : 'Uplink: Offline'}
                  </span>
                </div>

                {user.lastLogin && (
                  <p className="text-[8px] font-black text-[#648a7e] uppercase tracking-[0.2em] mt-4 opacity-40">
                    Last Protocol: {new Date(user.lastLogin).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        <UserModal
          isOpen={isModalOpen}
          onClose={() => { setIsModalOpen(false); setSelectedUser(null); }}
          onSave={fetchUsers}
          user={selectedUser}
        />
      </div>
    </NordicLayout>
  );
};

export default Users;