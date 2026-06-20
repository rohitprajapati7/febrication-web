import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiGrid, FiList, FiBriefcase, FiMessageSquare, FiImage, FiAward, FiUsers, FiLogOut, FiMenu } from 'react-icons/fi';

const MOCK_INQUIRIES = [
  { id: 1, name: 'Rahul Sharma', phone: '+91 98765 43210', service: 'Structural Fabrication', message: 'Need quotation for 200MT structural steel.', date: '2024-12-15', status: 'New' },
  { id: 2, name: 'Priya Patel', phone: '+91 87654 32109', service: 'SS Fabrication', message: 'Pharmaceutical grade SS 316L tanks required.', date: '2024-12-14', status: 'Contacted' },
  { id: 3, name: 'Amit Kumar', phone: '+91 76543 21098', service: 'Shed Fabrication', message: '50,000 sq ft warehouse shed project.', date: '2024-12-13', status: 'Quoted' },
];

const SIDEBAR_ITEMS = [
  { icon: FiGrid, label: 'Dashboard' },
  { icon: FiBriefcase, label: 'Services' },
  { icon: FiList, label: 'Projects' },
  { icon: FiImage, label: 'Gallery' },
  { icon: FiAward, label: 'Certifications' },
  { icon: FiUsers, label: 'Careers' },
  { icon: FiMessageSquare, label: 'Inquiries' },
  { icon: FiUsers, label: 'Testimonials' },
];

const STATUS_COLORS = { New: 'bg-orange-500', Contacted: 'bg-blue-500', Quoted: 'bg-green-500', Closed: 'bg-steel-500' };

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inquiries, setInquiries] = useState(MOCK_INQUIRIES);

  // ── LOGIN ──
  if (!loggedIn) {
    return (
      <>
        <Helmet>
          <title>Admin Login | SteelForce Industries</title>
          <meta name="robots" content="noindex,nofollow" />
        </Helmet>
        <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `linear-gradient(rgba(255,107,43,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,43,0.3) 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-8 w-full max-w-md relative z-10">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="font-heading font-black text-white text-2xl">SF</span>
              </div>
              <h1 className="font-heading text-3xl font-black text-white">Admin Panel</h1>
              <p className="text-steel-400 text-sm mt-1">SteelForce Industries</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-steel-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Username</label>
                <input type="text" value={credentials.username} onChange={(e) => setCredentials({ ...credentials, username: e.target.value })} placeholder="admin" className="w-full bg-navy-800 border border-steel-500/20 text-white placeholder-steel-500 rounded px-3 py-3" />
              </div>
              <div>
                <label className="block text-steel-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Password</label>
                <input type="password" value={credentials.password} onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} placeholder="••••••••" className="w-full bg-navy-800 border border-steel-500/20 text-white placeholder-steel-500 rounded px-3 py-3" onKeyDown={(e) => e.key === 'Enter' && setLoggedIn(true)} />
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                onClick={() => {
                  if (credentials.username === 'admin' && credentials.password === 'admin123') setLoggedIn(true);
                  else setError('Invalid credentials. Use admin / admin123');
                }}
                className="btn-orange w-full justify-center"
              >
                Sign In
              </button>
              <p className="text-steel-500 text-xs text-center">Demo: admin / admin123</p>
            </div>
          </motion.div>
        </div>
      </>
    );
  }

  // ── DASHBOARD ──
  return (
    <>
      <Helmet>
        <title>Admin Dashboard | SteelForce Industries</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="min-h-screen bg-navy-950 flex">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-56' : 'w-14'} transition-all duration-300 bg-navy-900 border-r border-orange-500/10 flex flex-col shrink-0`}>
          <div className="flex items-center gap-2 p-4 border-b border-orange-500/10">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center shrink-0">
              <span className="font-heading font-black text-white text-sm">SF</span>
            </div>
            {sidebarOpen && <span className="font-heading font-bold text-white text-sm">SteelForce</span>}
          </div>
          <nav className="flex-1 py-4">
            {SIDEBAR_ITEMS.map(({ icon: Icon, label }) => (
              <button
                key={label}
                onClick={() => setActiveTab(label)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${activeTab === label ? 'bg-orange-500/10 text-orange-400 border-r-2 border-orange-500' : 'text-steel-400 hover:text-white hover:bg-navy-800'}`}
              >
                <Icon size={16} className="shrink-0" />
                {sidebarOpen && label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-orange-500/10">
            <button onClick={() => setLoggedIn(false)} className={`w-full flex items-center gap-3 text-steel-400 hover:text-red-400 text-sm transition-colors ${!sidebarOpen ? 'justify-center' : ''}`}>
              <FiLogOut size={16} />
              {sidebarOpen && 'Logout'}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
          {/* Top bar */}
          <div className="h-14 bg-navy-900 border-b border-orange-500/10 flex items-center px-5 gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-steel-400 hover:text-white">
              <FiMenu size={20} />
            </button>
            <h1 className="font-heading font-bold text-white">{activeTab}</h1>
            <div className="ml-auto flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold">A</div>
              <span className="text-steel-300 text-sm hidden md:block">Admin</span>
            </div>
          </div>

          <div className="flex-1 p-5 overflow-y-auto">
            {activeTab === 'Dashboard' && (
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
                  {[
                    { label: 'Total Inquiries', value: 47, color: 'border-orange-500' },
                    { label: 'Active Projects', value: 12, color: 'border-blue-500' },
                    { label: 'Open Jobs', value: 6, color: 'border-green-500' },
                    { label: 'Gallery Images', value: 84, color: 'border-purple-500' },
                  ].map((stat) => (
                    <div key={stat.label} className={`glass-card p-5 border-l-4 ${stat.color}`}>
                      <p className="text-3xl font-heading font-black text-white">{stat.value}</p>
                      <p className="text-steel-400 text-sm mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="glass-card p-5">
                  <h3 className="font-heading text-xl font-bold text-white mb-4">Recent Inquiries</h3>
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="flex items-center gap-4 p-3 bg-navy-800 rounded">
                        <div className="flex-1">
                          <p className="text-white font-semibold text-sm">{inq.name}</p>
                          <p className="text-steel-400 text-xs">{inq.service} · {inq.phone}</p>
                        </div>
                        <span className={`text-xs text-white px-2 py-0.5 rounded ${STATUS_COLORS[inq.status]}`}>{inq.status}</span>
                        <span className="text-steel-500 text-xs">{inq.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Inquiries' && (
              <div className="glass-card overflow-hidden">
                <div className="p-5 border-b border-orange-500/10 flex items-center justify-between">
                  <h3 className="font-heading text-xl font-bold text-white">Contact Leads</h3>
                  <span className="text-steel-400 text-sm">{inquiries.length} entries</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-orange-500/10">
                        {['Name', 'Phone', 'Service', 'Message', 'Date', 'Status', 'Action'].map((h) => (
                          <th key={h} className="text-left px-4 py-3 text-steel-500 font-medium uppercase text-xs tracking-wide">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.map((inq) => (
                        <tr key={inq.id} className="border-b border-navy-700 hover:bg-navy-800/50">
                          <td className="px-4 py-3 text-white font-medium">{inq.name}</td>
                          <td className="px-4 py-3 text-steel-300">{inq.phone}</td>
                          <td className="px-4 py-3 text-steel-300">{inq.service}</td>
                          <td className="px-4 py-3 text-steel-400 max-w-xs truncate">{inq.message}</td>
                          <td className="px-4 py-3 text-steel-400">{inq.date}</td>
                          <td className="px-4 py-3">
                            <span className={`text-xs text-white px-2 py-0.5 rounded ${STATUS_COLORS[inq.status]}`}>{inq.status}</span>
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={inq.status}
                              onChange={(e) => setInquiries(inquiries.map((i) => i.id === inq.id ? { ...i, status: e.target.value } : i))}
                              className="bg-navy-700 text-white text-xs rounded px-2 py-1"
                            >
                              {Object.keys(STATUS_COLORS).map((s) => <option key={s}>{s}</option>)}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {!['Dashboard', 'Inquiries'].includes(activeTab) && (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="text-6xl mb-4">🚧</div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-2">{activeTab} Management</h3>
                  <p className="text-steel-400">This module is ready for backend integration.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
