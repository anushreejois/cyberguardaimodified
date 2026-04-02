/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { FiUsers, FiSearch, FiUserPlus, FiEdit2, FiTrash2, FiShield, FiActivity } from 'react-icons/fi';
import UserModal from './UserModal';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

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
      
      if (data.success) {
        setUsers(data.users);
      } else {
        alert('Failed to fetch users: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error fetching users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: 'DELETE'
      });

      const data = await response.json();
      
      if (data.success) {
        alert('User deleted successfully!');
        fetchUsers();
      } else {
        alert(data.message || 'Failed to delete user');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error deleting user');
    }
  };

  const handleAddUser = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleModalSave = () => {
    fetchUsers();
  };

  const getRoleIcon = (role) => {
    const icons = {
      admin: '👑',
      security_analyst: '🔍',
      user: '👤'
    };
    return icons[role] || '👤';
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      admin: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
      security_analyst: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40',
      user: 'bg-gray-500/20 text-gray-400 border-gray-500/40'
    };
    return colors[role] || 'bg-gray-500/20 text-gray-400 border-gray-500/40';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] to-[#1a1f3a] p-8">
      {/* Header */}
      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-6 mb-8 backdrop-blur-sm">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <FiShield className="text-cyan-400 text-4xl" />
            <div>
              <h1 className="text-3xl font-bold text-white">User Management</h1>
              <p className="text-gray-400 mt-1">Manage CyberGuard security personnel and access levels</p>
            </div>
          </div>
          <button 
            onClick={handleAddUser}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
          >
            <FiUserPlus /> Add New User
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
              <FiUsers className="text-2xl text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">{users.length}</h3>
              <p className="text-gray-400 text-sm">Total Users</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <FiActivity className="text-2xl text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">{users.filter(u => u.isActive).length}</h3>
              <p className="text-gray-400 text-sm">Active Users</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
              <FiShield className="text-2xl text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">{users.filter(u => !u.isActive).length}</h3>
              <p className="text-gray-400 text-sm">Inactive Users</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6 mb-8 backdrop-blur-sm">
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="flex-1 min-w-[300px] relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 text-xl" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />
          </div>

          {/* Role Filter */}
          <select 
            value={filterRole} 
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all cursor-pointer min-w-[150px]"
          >
            <option value="" className="bg-slate-800">All Roles</option>
            <option value="admin" className="bg-slate-800">Admin</option>
            <option value="security_analyst" className="bg-slate-800">Security Analyst</option>
            <option value="user" className="bg-slate-800">User</option>
          </select>

          {/* Status Filter */}
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all cursor-pointer min-w-[150px]"
          >
            <option value="" className="bg-slate-800">All Status</option>
            <option value="active" className="bg-slate-800">Active</option>
            <option value="inactive" className="bg-slate-800">Inactive</option>
          </select>
        </div>
      </div>

      {/* Users Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-400">Accessing secure user database...</p>
        </div>
      ) : users.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <FiUsers className="text-6xl text-cyan-500/30 mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No users found</h3>
          <p className="text-gray-400">Try adjusting your filters or add a new user</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {users.map(user => (
            <div 
              key={user._id} 
              className="bg-slate-800/80 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 cursor-pointer"
            >
              {/* Avatar & Actions */}
              <div className="flex justify-between items-start mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-4xl">
                  {getRoleIcon(user.role)}
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEditUser(user)}
                    className="w-9 h-9 bg-blue-500/20 border border-blue-500/40 rounded-lg flex items-center justify-center text-blue-400 hover:bg-blue-500/30 transition-all"
                  >
                    <FiEdit2 size={16} />
                  </button>
                  <button 
                    onClick={() => handleDelete(user._id)}
                    className="w-9 h-9 bg-red-500/20 border border-red-500/40 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-all"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>

              {/* User Info */}
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-white mb-1">{user.fullName}</h3>
                <p className="text-cyan-400 text-sm mb-1">{user.email}</p>
                <p className="text-gray-400 text-sm">{user.organization || 'No organization'}</p>
                {user.jobTitle && <p className="text-gray-500 text-xs mt-1">{user.jobTitle}</p>}
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeColor(user.role)}`}>
                  {getRoleIcon(user.role)} {user.role.replace('_', ' ')}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                  user.isActive 
                    ? 'bg-green-500/20 text-green-400 border-green-500/40' 
                    : 'bg-orange-500/20 text-orange-400 border-orange-500/40'
                }`}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>

              {/* Footer */}
              {user.lastLogin && (
                <div className="pt-4 border-t border-cyan-500/20">
                  <p className="text-xs text-gray-500">
                    Last login: {new Date(user.lastLogin).toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* User Modal */}
      <UserModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={handleModalSave}
        user={selectedUser}
      />
    </div>
  );
};

export default Users;
