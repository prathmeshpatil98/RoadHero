import React, { useState } from 'react';
import { Badge } from '../../components/ui/PremiumComponents';
import { 
  Building, Users, Bell, Sliders, Shield, Save, 
  Trash2, Mail, Phone, Lock, Sparkles, CheckCircle2, Plus 
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'members' | 'notifications' | 'security'>('general');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states
  const [orgName, setOrgName] = useState('RoadHero Operations Inc.');
  const [dispatchPhone, setDispatchPhone] = useState('+1 (800) 555-HERO');
  const [dispatchEmail, setDispatchEmail] = useState('dispatch-center@roadhero.com');
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [aiPrompts, setAiPrompts] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Handle Form Save
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Team members mock list
  const [members, setMembers] = useState([
    { name: 'Agent Henderson', email: 'henderson@roadhero.com', role: 'Duty Dispatcher', status: 'Online' },
    { name: 'Sarah Connor', email: 'sconnor@roadhero.com', role: 'Billing Admin', status: 'Offline' },
    { name: 'Bruce Wayne', email: 'bwayne@roadhero.com', role: 'Executive Commander', status: 'Online' },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">System Settings</h1>
        <p className="text-xs text-zinc-400 mt-1">Configure organizational profiles, team permissions, and operational alert toggles.</p>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-white/5 space-x-6 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
        <button
          onClick={() => setActiveTab('general')}
          className={`pb-3 border-b-2 flex items-center space-x-1.5 transition-colors ${
            activeTab === 'general' ? 'border-brand-500 text-white font-extrabold' : 'border-transparent hover:text-zinc-300'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Organization Profile</span>
        </button>

        <button
          onClick={() => setActiveTab('members')}
          className={`pb-3 border-b-2 flex items-center space-x-1.5 transition-colors ${
            activeTab === 'members' ? 'border-brand-500 text-white font-extrabold' : 'border-transparent hover:text-zinc-300'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Members & Roles</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`pb-3 border-b-2 flex items-center space-x-1.5 transition-colors ${
            activeTab === 'notifications' ? 'border-brand-500 text-white font-extrabold' : 'border-transparent hover:text-zinc-300'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Alert Rules</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`pb-3 border-b-2 flex items-center space-x-1.5 transition-colors ${
            activeTab === 'security' ? 'border-brand-500 text-white font-extrabold' : 'border-transparent hover:text-zinc-300'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Security & API</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="glass-panel p-6 rounded-2xl border border-white/5">
        {/* Tab 1: General */}
        {activeTab === 'general' && (
          <form onSubmit={handleSave} className="space-y-6 text-xs max-w-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Company Metadata</h3>
            
            <div className="space-y-4">
              {/* Org Name */}
              <div className="space-y-1">
                <label className="text-zinc-500 font-bold uppercase text-[10px]">Command Entity Name</label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2 bg-zinc-900 border border-white/5 rounded-xl text-zinc-200 focus:outline-none focus:border-brand-500/50"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  required
                />
              </div>

              {/* Grid: Email & Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-zinc-500 font-bold uppercase text-[10px]">Dispatch Phone</label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2 bg-zinc-900 border border-white/5 rounded-xl text-zinc-200 focus:outline-none focus:border-brand-500/50"
                    value={dispatchPhone}
                    onChange={(e) => setDispatchPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-500 font-bold uppercase text-[10px]">Support Email</label>
                  <input
                    type="email"
                    className="w-full px-3.5 py-2 bg-zinc-900 border border-white/5 rounded-xl text-zinc-200 focus:outline-none focus:border-brand-500/50"
                    value={dispatchEmail}
                    onChange={(e) => setDispatchEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Theme preference */}
              <div className="space-y-1">
                <label className="text-zinc-500 font-bold uppercase text-[10px]">Appearance Preset</label>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-zinc-950 border-2 border-brand-500/40 rounded-xl text-center cursor-pointer flex flex-col justify-between items-center space-y-2">
                    <div className="w-10 h-6 bg-zinc-900 rounded border border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-zinc-950" />
                      <div className="absolute top-1 left-3.5 w-4 h-1 bg-brand-500 rounded-full" />
                    </div>
                    <span className="font-extrabold text-[10px] text-white uppercase tracking-wider">RoadHero Dark</span>
                  </div>
                  
                  <div className="p-3 bg-zinc-900 border border-white/5 opacity-50 rounded-xl text-center cursor-not-allowed flex flex-col justify-between items-center space-y-2">
                    <div className="w-10 h-6 bg-zinc-800 rounded border border-white/5" />
                    <span className="font-bold text-[10px] text-zinc-500 uppercase tracking-wider">Aero Glass (Lock)</span>
                  </div>

                  <div className="p-3 bg-zinc-900 border border-white/5 opacity-50 rounded-xl text-center cursor-not-allowed flex flex-col justify-between items-center space-y-2">
                    <div className="w-10 h-6 bg-zinc-800 rounded border border-white/5" />
                    <span className="font-bold text-[10px] text-zinc-500 uppercase tracking-wider">Executive Gold (Lock)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button
                type="submit"
                className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-black font-extrabold rounded-xl transition-all shadow-brand-glow text-xs flex items-center space-x-1"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
              {saveSuccess && (
                <div className="flex items-center space-x-1 text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/15 p-1.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Profile metadata saved successfully!</span>
                </div>
              )}
            </div>
          </form>
        )}

        {/* Tab 2: Members */}
        {activeTab === 'members' && (
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Authorized Command Personnel</h3>
                <p className="text-[11px] text-zinc-500 mt-0.5">Manage dashboard access permissions and roles.</p>
              </div>
              <button className="px-3.5 py-1.5 bg-zinc-900 border border-white/5 hover:text-white text-zinc-300 rounded-xl font-bold text-xs flex items-center space-x-1">
                <Plus className="w-3.5 h-3.5 mr-1" />
                <span>Invite Member</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-white/5 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-zinc-950/40 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
                    <th className="px-5 py-3">User</th>
                    <th className="px-5 py-3">Authorization Role</th>
                    <th className="px-5 py-3">Duty Status</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs text-zinc-300">
                  {members.map((mem, index) => (
                    <tr key={index} className="hover:bg-white/[0.01] transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="font-bold text-white">{mem.name}</div>
                        <div className="text-[10px] text-zinc-500 mt-0.5">{mem.email}</div>
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-zinc-300">
                        {mem.role}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge variant={mem.status === 'Online' ? 'available' : 'offline'}>
                          {mem.status.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {mem.email !== 'henderson@roadhero.com' && (
                          <button
                            onClick={() => setMembers(members.filter((_, i) => i !== index))}
                            className="p-1 hover:bg-red-500/10 hover:text-red-400 text-zinc-650 rounded-lg transition-colors"
                            title="Revoke Access"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Notifications Alert Toggles */}
        {activeTab === 'notifications' && (
          <form onSubmit={handleSave} className="space-y-6 text-xs max-w-xl">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Operational Dispatch Alert Rules</h3>
              <p className="text-[11px] text-zinc-500 mt-0.5">Toggle alert preferences and audio warnings.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 bg-zinc-900/40 border border-white/5 rounded-xl">
                <div>
                  <h4 className="font-bold text-white">Emergency Critical SMS Alerts</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Send immediate SMS warnings to shift managers on Critical severity towing calls.</p>
                </div>
                <input
                  type="checkbox"
                  className="w-4 h-4 bg-zinc-900 border border-white/10 rounded-lg accent-brand-500"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3.5 bg-zinc-900/40 border border-white/5 rounded-xl">
                <div>
                  <h4 className="font-bold text-white">AI Co-Pilot Real-time Suggestions</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Flag forecast notifications and surge recommendations directly on the dispatcher screen.</p>
                </div>
                <input
                  type="checkbox"
                  className="w-4 h-4 bg-zinc-900 border border-white/10 rounded-lg accent-brand-500"
                  checked={aiPrompts}
                  onChange={(e) => setAiPrompts(e.target.checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3.5 bg-zinc-900/40 border border-white/5 rounded-xl">
                <div>
                  <h4 className="font-bold text-white">Dispatch Hub Audio Ping</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Sound an audio ping in the command room when a new ticket is added to the queue.</p>
                </div>
                <input
                  type="checkbox"
                  className="w-4 h-4 bg-zinc-900 border border-white/10 rounded-lg accent-brand-500"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button
                type="submit"
                className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-black font-extrabold rounded-xl transition-all shadow-brand-glow text-xs flex items-center space-x-1"
              >
                <Save className="w-4 h-4" />
                <span>Save Alert Rules</span>
              </button>
              {saveSuccess && (
                <div className="flex items-center space-x-1 text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/15 p-1.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Alert rules updated successfully!</span>
                </div>
              )}
            </div>
          </form>
        )}

        {/* Tab 4: Security API keys */}
        {activeTab === 'security' && (
          <div className="space-y-6 text-xs max-w-xl">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Credential Security</h3>
              <p className="text-[11px] text-zinc-500 mt-0.5">Auditing connection protocols and API keys.</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-zinc-500 font-bold uppercase text-[10px]">Stripe Webhook Secret</label>
                <div className="flex space-x-2">
                  <input
                    type="password"
                    value="whsec_892348239084209384092384"
                    disabled
                    className="w-full px-3.5 py-2 bg-zinc-900 border border-white/5 rounded-xl text-zinc-500 select-all cursor-not-allowed"
                  />
                  <button className="px-3.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold rounded-xl border border-white/5 transition-all">
                    Reveal
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-500 font-bold uppercase text-[10px]">React Leaflet Map Layer Secret</label>
                <div className="flex space-x-2">
                  <input
                    type="password"
                    value="map_layer_carto_db_dark_matter_public_0091"
                    disabled
                    className="w-full px-3.5 py-2 bg-zinc-900 border border-white/5 rounded-xl text-zinc-500 select-all cursor-not-allowed"
                  />
                  <button className="px-3.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold rounded-xl border border-white/5 transition-all">
                    Reveal
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/5 text-[10px] text-zinc-500 flex items-center space-x-2">
              <Lock className="w-3.5 h-3.5 text-zinc-650" />
              <span>Settings and key scopes are governed under ISO-27001 dispatch policy. Access is logged.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
