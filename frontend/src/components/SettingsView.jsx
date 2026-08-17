import React, { useState } from 'react';
import { 
  Settings, 
  Users, 
  Link, 
  LayoutTemplate, 
  ShieldCheck, 
  Key,
  Edit2,
  Sparkles,
  Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SettingsView({ darkMode, workspaceName, workspaceInitials, workspaceLogo, onUpdateWorkspaceName, onUpdateWorkspaceLogo }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [editName, setEditName] = useState(workspaceName);
  const [editLogo, setEditLogo] = useState(null);
  const [logoMenuOpen, setLogoMenuOpen] = useState(false);
  
  const fileInputRef = React.useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setEditLogo(event.target.result);
        setLogoMenuOpen(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const displayLogo = editLogo || workspaceLogo;

  const panelBg    = darkMode ? 'bg-[#111827] border-white/5'  : 'bg-white border-gray-100';
  const headerTxt  = darkMode ? 'text-white'                  : 'text-[#194b9e]'; // Matching original text color in some places, or slate-900
  const mainHeader = darkMode ? 'text-white'                  : 'text-[#194b9e]'; 
  const mutedTxt   = darkMode ? 'text-gray-400'               : 'text-gray-500';
  const sideLink   = darkMode ? 'text-gray-400 hover:text-gray-200 hover:bg-white/5' : 'text-gray-600 hover:text-[#194b9e] hover:bg-gray-100';
  const activeLink = darkMode ? 'bg-white/10 text-white font-medium' : 'bg-gray-200/60 text-[#194b9e] font-semibold';
  const divider    = darkMode ? 'border-white/5'              : 'border-gray-100';

  const SIDEBAR_ITEMS = [
    { section: 'Workspace', items: [
      { id: 'overview', icon: Settings, label: 'Overview' },
      { id: 'members', icon: Users, label: 'Members' },
      { id: 'sharing', icon: Link, label: 'Sharing & access' },
      { id: 'design', icon: LayoutTemplate, label: 'Design & templates' },
    ]},
    { section: 'Admin', items: [
      { id: 'security', icon: ShieldCheck, label: 'Security & authentication' },
    ]},
    { section: 'Personal', items: [
      { id: 'apikeys', icon: Key, label: 'My API keys' },
    ]},
  ];

  return (
    <div className="flex w-full h-full">
      {/* ── Settings Secondary Sidebar ───────────────────────────────────── */}
      <div className={`flex flex-col w-[240px] flex-shrink-0 border-r ${panelBg} pt-6 pb-4 px-4 overflow-y-auto`}>
        {SIDEBAR_ITEMS.map((group, idx) => (
          <div key={group.section} className={idx !== 0 ? 'mt-6' : ''}>
            <h3 className={`text-[13px] font-bold mb-2 px-2 ${mainHeader}`}>{group.section}</h3>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] transition-colors ${isActive ? activeLink : sideLink}`}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* ── Settings Main Content ────────────────────────────────────────── */}
      <div className={`flex-1 overflow-y-auto p-10 ${darkMode ? 'bg-[#0D1117]' : 'bg-white'}`}>
        <div className="max-w-3xl mx-auto">
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-10">
              <h1 className={`text-2xl font-bold ${mainHeader}`}>Basic info</h1>

              {/* Workspace Logo */}
              <div className={`flex flex-col sm:flex-row sm:items-start pb-8 border-b gap-8 ${divider}`}>
                <div className="w-[280px] flex-shrink-0">
                  <h3 className={`text-[15px] font-bold mb-1 ${mainHeader}`}>Workspace logo</h3>
                  <p className={`text-[13px] ${mutedTxt}`}>An image to represent your workspace</p>
                </div>
                <div className="flex-1 relative flex items-center gap-6">
                  <div>
                    <div 
                      className="relative group cursor-pointer inline-block"
                      onClick={() => setLogoMenuOpen(!logoMenuOpen)}
                    >
                      {displayLogo ? (
                        <img src={displayLogo} alt="Workspace Logo" className="w-24 h-24 rounded-full object-cover border border-gray-200" />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-[#839f82] flex items-center justify-center text-3xl font-bold text-[#1a2f19]">
                          {workspaceInitials}
                        </div>
                      )}
                      <div className="absolute bottom-0 right-0 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-500 shadow-sm hover:bg-gray-50 transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </div>
                    </div>

                    <AnimatePresence>
                      {logoMenuOpen && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setLogoMenuOpen(false)} />
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            transition={{ duration: 0.15 }}
                            className={`absolute top-full left-10 mt-2 z-50 w-56 rounded-xl shadow-lg overflow-hidden border ${darkMode ? 'bg-[#1A2235] border-white/10' : 'bg-white border-gray-100'}`}
                          >
                            <div className="p-1.5">
                              <button 
                                onClick={() => fileInputRef.current?.click()}
                                className={`flex items-center gap-3 w-full p-2 rounded-lg text-sm transition-colors ${darkMode ? 'text-gray-300 hover:bg-white/5 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'}`}
                              >
                                <Upload className="w-4 h-4" />
                                Upload new photo
                              </button>
                              <input 
                                type="file" 
                                ref={fileInputRef} 
                                className="hidden" 
                                accept="image/*"
                                onChange={handleFileChange}
                              />
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  {editLogo && (
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => {
                          if (onUpdateWorkspaceLogo) onUpdateWorkspaceLogo(editLogo);
                          setEditLogo(null);
                        }}
                        className="bg-[#0f4b9e] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-800 transition-colors"
                      >
                        Save
                      </button>
                      <button 
                        onClick={() => setEditLogo(null)}
                        className={`px-4 py-2 text-sm font-semibold transition-colors ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Workspace Name */}
              <div className={`flex flex-col sm:flex-row sm:items-start pb-8 border-b gap-8 ${divider}`}>
                <div className="w-[280px] flex-shrink-0">
                  <h3 className={`text-[15px] font-bold mb-1 ${mainHeader}`}>Workspace name</h3>
                  <p className={`text-[13px] ${mutedTxt}`}>e.g. your team or company name</p>
                </div>
                <div className="flex-1 max-w-sm flex items-center gap-3">
                  <input 
                    type="text" 
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors ${darkMode ? 'bg-white/5 border-white/10 text-white focus:border-blue-500' : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 shadow-sm'}`}
                  />
                  {editName !== workspaceName && (
                    <>
                      <button 
                        onClick={() => {
                          if (onUpdateWorkspaceName) onUpdateWorkspaceName(editName);
                        }}
                        className="bg-[#0f4b9e] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-800 transition-colors"
                      >
                        Save
                      </button>
                      <button 
                        onClick={() => setEditName(workspaceName)}
                        className={`px-4 py-2 text-sm font-semibold transition-colors ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Upgrade Banner */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0f2e64] via-[#2162c9] to-[#6cb0ff] p-8 mt-4 shadow-md flex items-center justify-between">
                {/* Decorative sparkles */}
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 opacity-60">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div className="absolute bottom-4 right-1/4 w-2 h-2 rounded-full bg-white/40" />
                <div className="absolute top-8 right-12 w-2 h-2 rounded-full bg-white/40" />
                
                <div className="relative z-10 flex flex-col gap-2 max-w-sm">
                  <h2 className="text-xl font-bold text-white">Upgrade your workspace</h2>
                  <p className="text-[13px] text-white/90">Unlock better AI models, remove Gamma branding, and more</p>
                </div>
                <button className="relative z-10 bg-white text-[#194b9e] px-8 py-2.5 rounded-full font-bold text-sm shadow-sm hover:bg-gray-50 transition-colors">
                  Upgrade
                </button>
              </div>

              {/* Footer info */}
              <div className="flex flex-col items-end gap-1 mt-12 text-[10px] text-gray-400">
                <span>Workspace ID: 5a7zmdjk5tcnw76</span>
                <span>Build version: 38vby6mck (latest)</span>
                <span>Made with <span className="text-blue-500">💙</span> by the team at Gamma</span>
              </div>
            </div>
          )}

          {activeTab !== 'overview' && (
            <div className="flex items-center justify-center h-64 border-2 border-dashed border-gray-200 rounded-2xl">
              <p className="text-gray-500">This section is under construction.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
