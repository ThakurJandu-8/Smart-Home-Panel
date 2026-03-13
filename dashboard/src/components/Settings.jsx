import React, { useState, useEffect } from 'react';
import { 
  User, Shield, Bell, Globe, ChevronLeft, Save, Key, 
  UserCircle, Eye, EyeOff, Users, RefreshCw, Lock, 
  ToggleLeft, ToggleRight, Wifi, Cpu, Radio, Check, X,
  AlertTriangle, Volume2, VolumeX
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ───────────── Modal backdrop ─────────────
const Modal = ({ onClose, title, children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: 20 }}
      onClick={e => e.stopPropagation()}
      className="glass-card p-8 w-full max-w-md space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors p-1">
          <X size={20} />
        </button>
      </div>
      {children}
    </motion.div>
  </motion.div>
);

// ───────────── Toggle row inside modals ─────────────
const SettingToggle = ({ label, sub, defaultOn = false }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <div>
        <p className="text-sm text-white font-medium">{label}</p>
        {sub && <p className="text-[10px] text-slate-500 mt-0.5">{sub}</p>}
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`w-11 h-6 rounded-full p-1 transition-colors duration-300 ${on ? 'bg-indigo-600' : 'bg-slate-800'}`}
      >
        <motion.div
          animate={{ x: on ? 20 : 0 }}
          transition={{ type: 'spring', stiffness: 600, damping: 32 }}
          className="w-4 h-4 bg-white rounded-full shadow"
        />
      </button>
    </div>
  );
};

// ─────────────────────────────────────────
const Settings = ({ profile, onUpdateProfile }) => {
  const [activeView, setActiveView] = useState('overview');
  const [modal, setModal]   = useState(null); // currently open modal id
  const [showPw, setShowPw] = useState({ curr: false, new: false, conf: false });
  const [formData, setFormData] = useState({ ...profile });
  const [pwData, setPwData]     = useState({ current: '', newPw: '', confirm: '' });
  const [saved, setSaved]       = useState(false);
  const [esp32IP, setEsp32IP]   = useState('192.168.1.100');

  useEffect(() => { setFormData({ ...profile }); }, [profile]);

  const back = () => setActiveView('overview');

  const handleSaveProfile = () => {
    onUpdateProfile(formData);
    setSaved(true);
    setTimeout(() => { setSaved(false); back(); }, 1200);
  };

  const handleSavePw = () => {
    if (!pwData.newPw || pwData.newPw !== pwData.confirm) return;
    // In a real app this would call an API
    setSaved(true);
    setTimeout(() => { setSaved(false); back(); }, 1200);
  };

  // ── modals catalogue ──────────────────────────────────
  const modals = {
    'manage-perms': (
      <Modal title="Manage Permissions" onClose={() => setModal(null)}>
        <p className="text-slate-500 text-sm mb-2">Control access levels for each system role.</p>
        {[
          { role: 'Admin',  perms: ['Full Access', 'Hardware Control', 'User Management'] },
          { role: 'Viewer', perms: ['Read-only Sensors', 'No Device Toggle'] },
        ].map(r => (
          <div key={r.role} className="glass-card p-4 space-y-2">
            <p className="text-indigo-400 font-black text-xs uppercase tracking-widest">{r.role}</p>
            {r.perms.map(p => (
              <div key={p} className="flex items-center gap-2 text-sm text-slate-300">
                <Check size={14} className="text-emerald-500 shrink-0" /> {p}
              </div>
            ))}
          </div>
        ))}
        <button onClick={() => setModal(null)} className="w-full py-3 bg-indigo-600 rounded-xl text-white font-bold hover:bg-indigo-500 transition-all">
          Close
        </button>
      </Modal>
    ),
    'switch-user': (
      <Modal title="Switch User" onClose={() => setModal(null)}>
        <p className="text-slate-500 text-sm">Select an account to switch to.</p>
        {['Thakur (Admin)', 'Guest Viewer', 'Maintenance'].map((u, i) => (
          <button key={u} onClick={() => setModal(null)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left
              ${i === 0 ? 'border-indigo-500/30 bg-indigo-500/10' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black
              ${i === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
              {u[0]}
            </div>
            <div>
              <p className="text-sm font-bold text-white">{u}</p>
              {i === 0 && <p className="text-[10px] text-indigo-400 font-black uppercase">Active</p>}
            </div>
          </button>
        ))}
      </Modal>
    ),
    '2fa': (
      <Modal title="Two-Factor Authentication" onClose={() => setModal(null)}>
        <SettingToggle label="Enable 2FA" sub="Requires OTP on every login" defaultOn={false} />
        <SettingToggle label="SMS Backup Code" sub="Send code to +91 *** **** 7890" defaultOn={true} />
        <SettingToggle label="Authenticator App" sub="Google / Authy TOTP" defaultOn={false} />
        <button onClick={() => setModal(null)} className="w-full py-3 bg-indigo-600 rounded-xl text-white font-bold">Save 2FA Settings</button>
      </Modal>
    ),
    'access-logs': (
      <Modal title="Recent Access Logs" onClose={() => setModal(null)}>
        {[
          { time: '22:10', event: 'Profile updated', ip: '192.168.1.5', ok: true },
          { time: '21:45', event: 'Login — Thakur', ip: '192.168.1.5', ok: true },
          { time: '18:30', event: 'Failed login attempt', ip: '10.0.0.44', ok: false },
          { time: '08:00', event: 'System boot', ip: 'localhost', ok: true },
        ].map((l, i) => (
          <div key={i} className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0">
            <div className={`w-2 h-2 rounded-full ${l.ok ? 'bg-emerald-500' : 'bg-rose-500'}`} />
            <div className="flex-1">
              <p className="text-sm text-white">{l.event}</p>
              <p className="text-[10px] text-slate-500">{l.ip} · {l.time}</p>
            </div>
          </div>
        ))}
      </Modal>
    ),
    'gas-alerts': (
      <Modal title="Gas Leak Alerts" onClose={() => setModal(null)}>
        <SettingToggle label="MQ-2 Sensor Alerts" sub="Trigger buzzer + notification on gas spike" defaultOn={true} />
        <SettingToggle label="Push Notification" sub="Browser alert when gas > 2500 ppm" defaultOn={true} />
        <SettingToggle label="Auto-turn Off Fan" sub="Turn fan ON when gas detected" defaultOn={false} />
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sensitivity Threshold (ADC)</label>
          <input type="number" defaultValue={2500} className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500/50" />
        </div>
        <button onClick={() => setModal(null)} className="w-full py-3 bg-indigo-600 rounded-xl text-white font-bold">Save Alert Settings</button>
      </Modal>
    ),
    'motion-sensitivity': (
      <Modal title="Motion Sensitivity" onClose={() => setModal(null)}>
        <SettingToggle label="PIR Motion Alerts" sub="Notify on any movement" defaultOn={true} />
        <SettingToggle label="Night Mode (11 PM – 6 AM)" sub="Higher sensitivity at night" defaultOn={true} />
        <SettingToggle label="Log Motion Events" sub="Keep record of all detections" defaultOn={false} />
        <button onClick={() => setModal(null)} className="w-full py-3 bg-indigo-600 rounded-xl text-white font-bold">Save</button>
      </Modal>
    ),
    'newsletter': (
      <Modal title="Notification Preferences" onClose={() => setModal(null)}>
        <SettingToggle label="Email Digest" sub="Weekly summary of system activity" defaultOn={false} />
        <SettingToggle label="Security Alerts via Email" sub="Immediate email on breaches" defaultOn={true} />
        <SettingToggle label="Firmware Update Notifications" sub="Get notified on new ESP32 OTA" defaultOn={true} />
        <button onClick={() => setModal(null)} className="w-full py-3 bg-indigo-600 rounded-xl text-white font-bold">Save Preferences</button>
      </Modal>
    ),
    'esp32-ip': (
      <Modal title="ESP32 Static IP" onClose={() => setModal(null)}>
        <p className="text-slate-500 text-sm">Set the static IP address your ESP32 uses on your local network.</p>
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">IP Address</label>
          <input type="text" value={esp32IP} onChange={e => setEsp32IP(e.target.value)}
            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white font-mono outline-none focus:border-indigo-500/50" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">WebSocket Port</label>
          <input type="number" defaultValue={81} className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white font-mono outline-none focus:border-indigo-500/50" />
        </div>
        <button onClick={() => { setModal(null); }} className="w-full py-3 bg-indigo-600 rounded-xl text-white font-bold">Update & Reconnect</button>
      </Modal>
    ),
    'mqtt': (
      <Modal title="MQTT Broker Info" onClose={() => setModal(null)}>
        <div className="space-y-4">
          {[
            { label: 'Broker Host', val: 'broker.hivemq.com' },
            { label: 'Port', val: '1883' },
            { label: 'Topic Prefix', val: 'smarthome/thakur/' },
          ].map(f => (
            <div key={f.label} className="space-y-1">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{f.label}</label>
              <input type="text" defaultValue={f.val} className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white font-mono outline-none focus:border-indigo-500/50" />
            </div>
          ))}
        </div>
        <button onClick={() => setModal(null)} className="w-full py-3 bg-indigo-600 rounded-xl text-white font-bold">Save MQTT Config</button>
      </Modal>
    ),
    'firmware': (
      <Modal title="ESP32 Firmware" onClose={() => setModal(null)}>
        <div className="glass-card p-4 space-y-2">
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Current Version</span>
            <span className="text-xs text-white font-bold">v1.3.2</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Latest Available</span>
            <span className="text-xs text-emerald-400 font-bold">v1.3.2 (Up to date)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Board</span>
            <span className="text-xs text-white font-bold">ESP32 Dev Module</span>
          </div>
        </div>
        <SettingToggle label="Auto-OTA Updates" sub="Automatically install firmware patches" defaultOn={false} />
        <button onClick={() => setModal(null)} className="w-full py-3 bg-slate-800 rounded-xl text-slate-400 font-bold border border-white/10">
          Check for Updates
        </button>
      </Modal>
    ),
  };

  // ── section config ────────────────────────────────────
  const sections = [
    {
      id: 'account', title: 'Account & Profile', icon: User,
      items: [
        { label: 'Edit Profile',        action: () => setActiveView('edit-profile') },
        { label: 'Manage Permissions',  action: () => setModal('manage-perms') },
        { label: 'Switch User',         action: () => setModal('switch-user') },
      ]
    },
    {
      id: 'security', title: 'Security Config', icon: Shield,
      items: [
        { label: 'Change Password',       action: () => setActiveView('change-password') },
        { label: '2FA Authentication',    action: () => setModal('2fa') },
        { label: 'Access Logs',           action: () => setModal('access-logs') },
      ]
    },
    {
      id: 'notifications', title: 'System Notifications', icon: Bell,
      items: [
        { label: 'Gas Leak Alerts',      action: () => setModal('gas-alerts') },
        { label: 'Motion Sensitivity',   action: () => setModal('motion-sensitivity') },
        { label: 'Newsletter',           action: () => setModal('newsletter') },
      ]
    },
    {
      id: 'network', title: 'Network & IoT', icon: Globe,
      items: [
        { label: 'ESP32 Static IP',      action: () => setModal('esp32-ip') },
        { label: 'MQTT Broker Info',     action: () => setModal('mqtt') },
        { label: 'ESP32 Firmware Check', action: () => setModal('firmware') },
      ]
    },
  ];

  // ── sub-views ─────────────────────────────────────────
  const SubPageHeader = ({ onBack }) => (
    <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest mb-8">
      <ChevronLeft size={16} /> Back to Settings
    </button>
  );

  // ── render ────────────────────────────────────────────
  return (
    <div className="space-y-8">
      {/* Modal layer */}
      <AnimatePresence>{modal && modals[modal]}</AnimatePresence>

      {/* Title */}
      {activeView === 'overview' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-3xl font-bold text-white mb-2">System Settings</h2>
          <p className="text-slate-500">Configure your smart hub and security preferences.</p>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {/* ── OVERVIEW ── */}
        {activeView === 'overview' && (
          <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((section, idx) => (
              <motion.div key={section.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }} className="glass-card p-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400"><section.icon size={22} /></div>
                  <h3 className="text-lg font-bold text-white">{section.title}</h3>
                </div>
                <div className="space-y-2">
                  {section.items.map((item, i) => (
                    <button key={i} onClick={item.action}
                      className="w-full text-left p-4 rounded-xl bg-white/5 border border-white/0 hover:border-indigo-500/20 hover:bg-indigo-500/5 transition-all text-slate-300 text-sm font-medium group flex items-center justify-between">
                      {item.label}
                      <ChevronLeft size={14} className="rotate-180 opacity-0 group-hover:opacity-100 text-indigo-400 transition-opacity" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* ── EDIT PROFILE ── */}
        {activeView === 'edit-profile' && (
          <motion.div key="edit-profile" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto">
            <SubPageHeader onBack={back} />
            <div className="glass-card p-8 space-y-8">
              <div className="flex items-center gap-6 pb-6 border-b border-white/5">
                <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <UserCircle size={40} className="text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{profile.name}</h3>
                  <p className="text-slate-500 text-sm">Update your public profile and handle.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'Full Name',   key: 'name',  type: 'text' },
                  { label: 'Email',       key: 'email', type: 'email' },
                ].map(f => (
                  <div key={f.key} className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{f.label}</label>
                    <input type={f.type} value={formData[f.key] || ''}
                      onChange={e => setFormData({ ...formData, [f.key]: e.target.value })}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-indigo-500/50 transition-all text-white font-medium" />
                  </div>
                ))}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Bio</label>
                  <textarea value={formData.bio || ''} rows={3}
                    onChange={e => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-indigo-500/50 transition-all text-white font-medium resize-none" />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-white/5">
                <button onClick={back} className="px-6 py-3 text-slate-400 font-bold text-sm hover:text-white">Cancel</button>
                <motion.button onClick={handleSaveProfile}
                  whileTap={{ scale: 0.97 }}
                  className={`px-8 py-3 rounded-xl text-white font-bold text-sm flex items-center gap-2 transition-all
                    ${saved ? 'bg-emerald-600' : 'bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/20'}`}>
                  {saved ? <Check size={18} /> : <Save size={18} />}
                  {saved ? 'Saved!' : 'Save Changes'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── CHANGE PASSWORD ── */}
        {activeView === 'change-password' && (
          <motion.div key="change-password" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
            className="max-w-xl mx-auto">
            <SubPageHeader onBack={back} />
            <div className="glass-card p-8 space-y-6">
              <div className="flex items-center gap-4 pb-6 border-b border-white/5">
                <div className="p-3 rounded-xl bg-orange-500/10 text-orange-400"><Key size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">Secure Password</h3>
                  <p className="text-slate-500 text-sm">Use a strong password with 8+ chars.</p>
                </div>
              </div>

              {[
                { label: 'Current Password', key: 'curr' },
                { label: 'New Password',     key: 'new'  },
                { label: 'Confirm Password', key: 'conf' },
              ].map(f => (
                <div key={f.key} className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{f.label}</label>
                  <div className="relative">
                    <input
                      type={showPw[f.key] ? 'text' : 'password'}
                      value={f.key === 'curr' ? pwData.current : f.key === 'new' ? pwData.newPw : pwData.confirm}
                      onChange={e => setPwData({ ...pwData, [f.key === 'curr' ? 'current' : f.key === 'new' ? 'newPw' : 'confirm']: e.target.value })}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white outline-none focus:border-orange-500/50 transition-all" />
                    <button onClick={() => setShowPw(p => ({ ...p, [f.key]: !p[f.key] }))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                      {showPw[f.key] ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              ))}

              {pwData.newPw && pwData.newPw !== pwData.confirm && (
                <p className="text-rose-400 text-xs flex items-center gap-1"><AlertTriangle size={12} /> Passwords do not match</p>
              )}

              <motion.button
                onClick={handleSavePw}
                whileTap={{ scale: 0.97 }}
                disabled={!pwData.newPw || pwData.newPw !== pwData.confirm}
                className={`w-full py-4 rounded-xl text-white font-bold text-sm transition-all
                  ${saved ? 'bg-emerald-600' : 'bg-orange-600 hover:bg-orange-500 shadow-xl shadow-orange-600/20 disabled:opacity-40 disabled:cursor-not-allowed'}`}>
                {saved ? '✓ Password Updated!' : 'Update Security Credentials'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Settings;
