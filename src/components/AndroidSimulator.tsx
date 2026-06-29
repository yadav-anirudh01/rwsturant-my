import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, Bell, Download, QrCode, Wifi, Battery, Play, ShieldAlert, 
  Layers, Laptop, Command, Terminal, ChevronRight, Menu, CheckCircle2, 
  AlertCircle, Sparkles, RefreshCw, Smartphone as PhoneIcon, HeartPulse,
  LogOut, Star, ClipboardList, Send, Trash2, ArrowLeft, Home, Square
} from 'lucide-react';
import { User } from '../types';

interface AndroidSimulatorProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  user: User;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  renderActiveView: () => React.ReactNode;
}

interface SimulatedNotification {
  id: string;
  title: string;
  body: string;
  time: string;
}

export default function AndroidSimulator({
  currentTab,
  setCurrentTab,
  user,
  onLogout,
  searchQuery,
  setSearchQuery,
  renderActiveView
}: AndroidSimulatorProps) {
  // Simulator configuration
  const [deviceColor, setDeviceColor] = useState<'black' | 'white' | 'blue'>('black');
  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);
  const [notifications, setNotifications] = useState<SimulatedNotification[]>([
    { id: '1', title: '🥦 Inventory Alert', body: 'Fresh Tomatoes stock is below safe threshold.', time: 'Just now' },
    { id: '2', title: '🤖 AI Predictor Engine', body: 'Tomorrow\'s peak revenue projection updated to $4,200.', time: '5m ago' },
    { id: '3', title: '🛎️ Table Planner', body: 'Reservation confirmed for Table #4 (Walk-in Booker).', time: '10m ago' }
  ]);
  const [activeBanner, setActiveBanner] = useState<SimulatedNotification | null>(null);

  // Custom Push Broadcaster fields
  const [customTitle, setCustomTitle] = useState('🔥 Promo Boost');
  const [customBody, setCustomBody] = useState('Chef recommended Chef\'s Special Salmon is trending!');

  // Mobile navigation drawer toggle
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Gradle Compiler states
  const [buildProgress, setBuildProgress] = useState(0);
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [buildStatus, setBuildStatus] = useState<'idle' | 'building' | 'success' | 'error'>('idle');
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Status Bar dynamic clock
  const [timeStr, setTimeStr] = useState('12:00 PM');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Listen to application events to trigger live pushes
  useEffect(() => {
    const handleEventNotification = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && detail.title && detail.body) {
        triggerPush(detail.title, detail.body);
      }
    };
    window.addEventListener('android-notification', handleEventNotification);
    return () => window.removeEventListener('android-notification', handleEventNotification);
  }, []);

  // Helper to trigger push banner
  const triggerPush = (title: string, body: string) => {
    const newNotif: SimulatedNotification = {
      id: Date.now().toString(),
      title,
      body,
      time: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
    setActiveBanner(newNotif);

    // Auto dismiss banner after 4.5 seconds
    setTimeout(() => {
      setActiveBanner(curr => curr?.id === newNotif.id ? null : curr);
    }, 4500);

    // Audio chime mockup check (gentle beep)
    try {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, context.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.15);
      gain.gain.setValueAtTime(0.04, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(context.destination);
      osc.start();
      osc.stop(context.currentTime + 0.35);
    } catch (e) {
      // Ignored if browser policy blocks Audio Context until user interaction
    }
  };

  // Run simulated Android Gradle Compiler
  const handleCompileAPK = () => {
    if (isBuilding) return;
    setIsBuilding(true);
    setBuildProgress(0);
    setBuildStatus('building');
    setBuildLogs([]);

    const steps = [
      { text: 'Starting Gradle Daemon...', delay: 400 },
      { text: '> Configure project :app', delay: 800 },
      { text: '> Task :app:preBuild UP-TO-DATE', delay: 1100 },
      { text: '> Task :app:processDebugManifest (Updating manifest elements...)', delay: 1400 },
      { text: '> Task :app:compileDebugKotlin (Analyzing 24 Kotlin components)', delay: 2000 },
      { text: '> Task :app:generateDebugResources (Binding XML vector layouts)', delay: 2600 },
      { text: '> Task :app:javaPreCompileDebug', delay: 3000 },
      { text: '> Task :app:compileDebugJavaWithJavac (Compiling Capacitor Plugins)', delay: 3600 },
      { text: '> Task :app:mergeDebugJavaResource', delay: 4100 },
      { text: '> Task :app:transformClassesWithDexForDebug (D8 Dex compiler running)', delay: 4800 },
      { text: '> Task :app:packageDebug (Generating APK package payload...)', delay: 5400 },
      { text: '> Task :app:zipalignDebug (Aligning APK alignment optimization)', delay: 6000 },
      { text: '> Sign Debug APK (Fingerprint: SHA-256 Verified)', delay: 6500 },
      { text: 'BUILD SUCCESSFUL in 7s (Generated com.restaurantos.app-debug.apk)', delay: 7000 }
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setBuildLogs(prev => [...prev, step.text]);
        setBuildProgress(Math.round(((index + 1) / steps.length) * 100));
        
        if (index === steps.length - 1) {
          setIsBuilding(false);
          setBuildStatus('success');
        }
      }, step.delay);
    });
  };

  // Auto-scroll build console logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [buildLogs]);

  // Allowed navigation items for user's role
  const menuItems = [
    { id: 'dashboard', label: 'Analytics', icon: Layers, roles: ['Admin', 'Manager', 'Cashier'] },
    { id: 'ai', label: 'AI Predictor', icon: Sparkles, roles: ['Admin', 'Manager'] },
    { id: 'pos', label: 'POS Gourmet', icon: Star, roles: ['Admin', 'Manager', 'Cashier', 'Waiter', 'Customer'] },
    { id: 'orders', label: 'Orders', icon: ClipboardList, roles: ['Admin', 'Manager', 'Cashier'] },
    { id: 'kitchen', label: 'Kitchen KDS', icon: HeartPulse, roles: ['Admin', 'Chef'] },
    { id: 'tables', label: 'Tables', icon: Smartphone, roles: ['Admin', 'Manager', 'Waiter'] },
    { id: 'inventory', label: 'Inventory', icon: Download, roles: ['Admin', 'Manager'] },
    { id: 'menu', label: 'Menu Editor', icon: Menu, roles: ['Admin', 'Manager'] },
    { id: 'employees', label: 'Employees', icon: ClipboardList, roles: ['Admin', 'Manager'] },
    { id: 'reports', label: 'Reports', icon: ClipboardList, roles: ['Admin', 'Manager'] },
    { id: 'settings', label: 'Settings', icon: Laptop, roles: ['Admin', 'Manager'] }
  ].filter(it => it.roles.includes(user.role));

  const primaryTabs = menuItems.slice(0, 4);
  const secondaryTabs = menuItems.slice(4);

  // Simulated Device Border color Tailwind mapping
  const deviceBorderClasses = {
    black: 'border-slate-800 bg-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.8)]',
    white: 'border-slate-300 bg-slate-200 shadow-[0_0_50px_rgba(255,255,255,0.1)]',
    blue: 'border-slate-700 bg-slate-800 shadow-[0_0_50px_rgba(59,130,246,0.2)]'
  };

  const handleDeviceNavBtn = (action: 'back' | 'home' | 'recents') => {
    if (action === 'home') {
      const defaultTab = user.role === 'Chef' ? 'kitchen' : user.role === 'Customer' ? 'pos' : 'dashboard';
      setCurrentTab(defaultTab);
    } else if (action === 'back') {
      // Simple default back routing
      if (currentTab !== 'dashboard') {
        const defaultTab = user.role === 'Chef' ? 'kitchen' : user.role === 'Customer' ? 'pos' : 'dashboard';
        setCurrentTab(defaultTab);
      }
    } else {
      // Toggle custom apps / process list notification overlay
      setShowNotificationDrawer(prev => !prev);
    }
  };

  return (
    <div className="flex-1 bg-[#090A0E] overflow-y-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8 select-none">
      
      {/* LEFT COLUMN: THE GOOGLE PIXEL SIMULATOR */}
      <div className="flex-1 flex flex-col items-center justify-center">
        
        {/* Device Color customizer buttons */}
        <div className="flex items-center gap-2.5 mb-5 bg-[#15181F] border border-high-density-border px-4 py-2.5 rounded-full text-xs font-mono">
          <span className="text-slate-400">Device Finish:</span>
          <button 
            onClick={() => setDeviceColor('black')}
            className={`w-4 h-4 rounded-full bg-slate-950 border-2 ${deviceColor === 'black' ? 'border-blue-500 scale-110' : 'border-transparent'} cursor-pointer`}
          />
          <button 
            onClick={() => setDeviceColor('white')}
            className={`w-4 h-4 rounded-full bg-slate-100 border-2 ${deviceColor === 'white' ? 'border-blue-500 scale-110' : 'border-transparent'} cursor-pointer`}
          />
          <button 
            onClick={() => setDeviceColor('blue')}
            className={`w-4 h-4 rounded-full bg-blue-600 border-2 ${deviceColor === 'blue' ? 'border-blue-500 scale-110' : 'border-transparent'} cursor-pointer`}
          />
          <span className="ml-2.5 px-2.5 py-0.5 rounded bg-blue-600/10 text-blue-400 font-bold uppercase text-[9px] tracking-wider animate-pulse">
            Android 14 PWA
          </span>
        </div>

        {/* Real physical device container */}
        <div className={`relative w-[398px] h-[830px] rounded-[48px] border-[12px] ${deviceBorderClasses[deviceColor]} transition-all duration-300 flex flex-col overflow-hidden`}>
          
          {/* CAMERA PUNCH HOLE notch */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-black z-40 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-900/80"></div>
          </div>

          {/* SPEAKER EAR PIECE */}
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-black/40 z-40"></div>

          {/* PHYSICAL SIDE BUTTONS (Power & Volume) */}
          <div className="absolute right-[-14px] top-32 w-[3px] h-12 bg-slate-800 rounded-l border border-slate-700/50"></div>
          <div className="absolute right-[-14px] top-52 w-[3px] h-20 bg-slate-800 rounded-l border border-slate-700/50"></div>

          {/* LIVE PUSH POPUP BANNER inside device */}
          {activeBanner && (
            <div className="absolute top-12 left-3 right-3 bg-slate-950/95 border border-blue-500/30 rounded-2xl p-3.5 z-50 flex gap-3 shadow-xl shadow-black/80 animate-bounce duration-500">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 font-bold text-xs">
                R
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-bold text-white truncate">{activeBanner.title}</p>
                  <span className="text-[9px] font-mono text-slate-500">Now</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-normal mt-0.5">{activeBanner.body}</p>
              </div>
            </div>
          )}

          {/* ANDROID STATUS BAR (High Fidelity layout) */}
          <div className="h-10 bg-slate-950 px-6 pt-2 flex justify-between items-center text-white text-xs select-none z-30 shrink-0">
            <span className="font-semibold font-mono tracking-wider">{timeStr}</span>
            <div className="flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 text-white" />
              <span className="text-[10px] font-mono font-bold">5G</span>
              <Battery className="h-4 w-4 text-white font-bold" />
            </div>
          </div>

          {/* APP SCREEN CONTAINER */}
          <div className="flex-1 bg-high-density-bg flex flex-col relative overflow-hidden">
            
            {/* MOBILE SYSTEM DRAWER OVERLAY */}
            {mobileDrawerOpen && (
              <div className="absolute inset-0 bg-black/70 z-40 flex">
                <div className="w-72 bg-high-density-sidebar h-full border-r border-high-density-border p-5 flex flex-col justify-between animate-slide-in">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center font-bold text-white text-lg">R</div>
                        <div>
                          <p className="font-bold text-sm text-white">RestaurantOS</p>
                          <span className="text-[9px] font-mono text-blue-400 font-semibold uppercase">Workspace Node</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => setMobileDrawerOpen(false)}
                        className="text-slate-400 hover:text-white font-bold text-lg p-1"
                      >
                        ×
                      </button>
                    </div>

                    <div className="space-y-1.5 max-h-[500px] overflow-y-auto">
                      {menuItems.map(item => {
                        const Icon = item.icon;
                        const isSel = currentTab === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              setCurrentTab(item.id);
                              setMobileDrawerOpen(false);
                            }}
                            className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-left transition-all ${
                              isSel ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-slate-200 hover:bg-high-density-highlight'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t border-high-density-border pt-4 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs uppercase">
                        {user.name.slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{user.name}</p>
                        <p className="text-[9px] text-slate-500 font-mono uppercase">{user.role}</p>
                      </div>
                    </div>
                    <button
                      onClick={onLogout}
                      className="w-full py-2 bg-[#1E293B] hover:bg-rose-950/20 text-slate-300 hover:text-rose-400 border border-high-density-border text-[11px] font-bold rounded-lg cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <LogOut className="h-3.5 w-3.5" /> Sign Out Session
                    </button>
                  </div>
                </div>
                <div className="flex-1" onClick={() => setMobileDrawerOpen(false)}></div>
              </div>
            )}

            {/* NOTIFICATION CENTER PULL-DOWN PANEL */}
            {showNotificationDrawer && (
              <div className="absolute inset-x-0 top-0 h-[380px] bg-slate-950/98 border-b border-high-density-border z-40 p-5 flex flex-col justify-between shadow-2xl">
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-high-density-border pb-2.5">
                    <p className="text-xs font-bold font-mono uppercase text-slate-400 flex items-center gap-1.5">
                      <Bell className="h-3.5 w-3.5 text-blue-500" /> Simulated Push Center
                    </p>
                    <button 
                      onClick={() => setNotifications([])}
                      className="text-[10px] text-slate-500 hover:text-rose-400 font-semibold cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-[250px] overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="text-center py-8 space-y-1">
                        <Bell className="h-8 w-8 text-slate-700 mx-auto" />
                        <p className="text-xs text-slate-500">No active notifications</p>
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className="p-3 bg-high-density-bg border border-high-density-border rounded-xl flex gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 font-bold text-[10px]">
                            R
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center">
                              <p className="text-xs font-bold text-white truncate">{notif.title}</p>
                              <span className="text-[8px] font-mono text-slate-500">{notif.time}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-normal mt-0.5">{notif.body}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-high-density-border flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>Android OS v14</span>
                  <button 
                    onClick={() => setShowNotificationDrawer(false)}
                    className="text-blue-500 font-bold hover:underline"
                  >
                    Close Panel
                  </button>
                </div>
              </div>
            )}

            {/* MOBILE SYSTEM NAV HEADER BAR */}
            <div className="h-12 bg-[#0F1117] border-b border-high-density-border px-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setMobileDrawerOpen(true)}
                  className="p-1 hover:bg-high-density-highlight rounded text-slate-300"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">R</div>
                  <span className="font-extrabold text-white text-xs tracking-tight">RestaurantOS AI</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button 
                  onClick={() => setShowNotificationDrawer(prev => !prev)}
                  className="p-1.5 hover:bg-high-density-highlight rounded text-slate-300 relative"
                >
                  <Bell className="h-4.5 w-4.5" />
                  {notifications.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
                  )}
                </button>
                <div className="text-[9px] font-mono px-2 py-0.5 rounded bg-blue-600/10 border border-blue-500/20 text-blue-400 font-bold uppercase">
                  {user.role}
                </div>
              </div>
            </div>

            {/* VIEWPORT AREA */}
            <div className="flex-1 overflow-hidden flex flex-col">
              {renderActiveView()}
            </div>

            {/* MATERIAL DESIGN BOTTOM TAB BAR */}
            {user.role !== 'Customer' && (
              <div className="h-14 bg-[#0F1117] border-t border-high-density-border px-2 flex justify-around items-center shrink-0">
                {primaryTabs.map(item => {
                  const Icon = item.icon;
                  const isSel = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentTab(item.id)}
                      className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
                        isSel ? 'text-blue-500' : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                      <span className="text-[9px] font-semibold mt-1 truncate max-w-[80px]">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

          </div>

          {/* ANDROID DEVICE HARDWARE NAV BUTTONS (Interactive!) */}
          <div className="h-11 bg-slate-950 flex justify-around items-center shrink-0 px-12 pb-1.5">
            <button 
              onClick={() => handleDeviceNavBtn('back')}
              className="p-2 text-slate-500 hover:text-white transition-colors cursor-pointer"
              title="Android Back"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button 
              onClick={() => handleDeviceNavBtn('home')}
              className="p-2 text-slate-500 hover:text-white transition-colors cursor-pointer"
              title="Android Home"
            >
              <div className="w-4 h-4 rounded-full border-2 border-current"></div>
            </button>
            <button 
              onClick={() => handleDeviceNavBtn('recents')}
              className="p-2 text-slate-500 hover:text-white transition-colors cursor-pointer"
              title="Android Task Manager / Drawer"
            >
              <div className="w-3.5 h-3.5 border-2 border-current rounded-sm"></div>
            </button>
          </div>

        </div>

      </div>

      {/* RIGHT COLUMN: DEVELOPER COMPILER AND CONTROL PANEL */}
      <div className="w-full lg:w-[480px] shrink-0 space-y-6 flex flex-col justify-between">
        
        {/* QR Code and Quick Local scan panel */}
        <div className="bg-high-density-panel border border-high-density-border rounded-xl p-5 space-y-4">
          <div className="flex gap-3">
            <div className="p-3 bg-blue-600/10 border border-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
              <QrCode className="h-7 w-7 text-blue-400" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Scan to Run on Real Phone</h4>
              <p className="text-xs text-slate-500 mt-0.5">Test this complete Android application container live on your physical smartphone instantly.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-high-density-bg p-3.5 rounded-lg border border-high-density-border/40">
            {/* Custom SVG QR Code */}
            <div className="w-20 h-20 bg-white p-1 rounded shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full text-slate-950">
                <rect x="0" y="0" width="25" height="25" fill="currentColor" />
                <rect x="5" y="5" width="15" height="15" fill="white" />
                <rect x="10" y="10" width="5" height="5" fill="currentColor" />
                
                <rect x="75" y="0" width="25" height="25" fill="currentColor" />
                <rect x="80" y="5" width="15" height="15" fill="white" />
                <rect x="85" y="10" width="5" height="5" fill="currentColor" />

                <rect x="0" y="75" width="25" height="25" fill="currentColor" />
                <rect x="5" y="80" width="15" height="15" fill="white" />
                <rect x="10" y="85" width="5" height="5" fill="currentColor" />

                <rect x="35" y="35" width="30" height="30" fill="currentColor" />
                <rect x="40" y="40" width="20" height="20" fill="white" />
                <rect x="48" y="48" width="4" height="4" fill="currentColor" />

                <rect x="40" y="0" width="5" height="15" fill="currentColor" />
                <rect x="55" y="15" width="10" height="5" fill="currentColor" />
                <rect x="0" y="40" width="15" height="5" fill="currentColor" />
                <rect x="20" y="55" width="10" height="5" fill="currentColor" />

                <rect x="85" y="40" width="10" height="10" fill="currentColor" />
                <rect x="70" y="55" width="15" height="15" fill="currentColor" />
                <rect x="40" y="85" width="25" height="5" fill="currentColor" />
                <rect x="80" y="80" width="10" height="5" fill="currentColor" />
              </svg>
            </div>
            <div className="space-y-1.5 flex-1 min-w-0">
              <p className="text-[10px] font-mono text-slate-500 uppercase">Live Hot Reload link</p>
              <p className="text-xs text-blue-400 font-mono font-semibold truncate leading-tight">
                {window.location.origin}
              </p>
              <p className="text-[10px] text-slate-400">Open in Chrome or Safari, then select <strong>"Add to Home Screen"</strong> to run immersive.</p>
            </div>
          </div>
        </div>

        {/* Capacitor Android build pipeline simulator panel */}
        <div className="bg-high-density-panel border border-high-density-border rounded-xl p-5 space-y-4 flex-1 flex flex-col justify-between">
          <div className="space-y-1">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <Terminal className="h-4.5 w-4.5 text-blue-400" />
              Android Studio Packaging (Capacitor)
            </h4>
            <p className="text-xs text-slate-400">This codebase includes a native integration layout. You can package this React App directly as an Android APK using Gradle wrapper.</p>
          </div>

          {/* Interactive Compile screen */}
          <div className="bg-slate-950 rounded-xl border border-high-density-border/80 flex-1 min-h-[160px] p-4 flex flex-col justify-between relative overflow-hidden font-mono text-[11px] leading-relaxed">
            {buildStatus === 'idle' ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-2.5">
                <Command className="h-8 w-8 text-slate-700" />
                <div>
                  <p className="text-xs font-semibold text-slate-400">Gradle Daemon Offline</p>
                  <p className="text-[10px] text-slate-600 mt-1">Click below to start compilation and generate native package logs.</p>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between h-full">
                <div ref={logContainerRef} className="flex-1 overflow-y-auto space-y-1 max-h-[140px] pr-1.5">
                  {buildLogs.map((log, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-slate-600 select-none">[{idx + 1}]</span>
                      <span className={log.includes('SUCCESS') ? 'text-blue-400 font-bold' : log.includes('Task') ? 'text-slate-400 font-semibold' : 'text-slate-500'}>
                        {log}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="pt-3 border-t border-high-density-border/40 mt-2 flex justify-between items-center text-[10px] text-slate-500 shrink-0">
                  <div className="flex items-center gap-2">
                    {buildStatus === 'building' ? (
                      <RefreshCw className="h-3 w-3 text-blue-400 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                    )}
                    <span>Compiling: {buildProgress}%</span>
                  </div>
                  <span>com.restaurantos.app</span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {buildProgress > 0 && (
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-high-density-border/40">
                <div className="bg-blue-600 h-full rounded-full transition-all duration-300" style={{ width: `${buildProgress}%` }}></div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleCompileAPK}
                disabled={isBuilding}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white font-bold text-xs rounded-lg cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 transition-colors"
              >
                <Play className="h-3.5 w-3.5" />
                {isBuilding ? 'Building Gradle...' : 'Run Gradle assembleDebug'}
              </button>
              
              <button
                onClick={() => {
                  const data = `Capacitor Setup Instructions:\n\n1. Install dependencies:\n   $ npm install\n2. Build React source:\n   $ npm run build\n3. Initialize native directory (done):\n   $ npx cap add android\n4. Copy assets & sync plugins:\n   $ npx cap sync\n5. Open in Android Studio:\n   $ npx cap open android\n\nInside Android Studio, select "Build APK" or "Run on device" to deploy your com.restaurantos.app directly onto any Android phone.`;
                  const blob = new Blob([data], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'android-capacitor-build-guide.txt';
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="px-3.5 bg-high-density-bg hover:bg-high-density-highlight text-slate-400 hover:text-white border border-high-density-border rounded-lg cursor-pointer flex items-center justify-center transition-colors"
                title="Download Gradle Guide"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Push Broadcaster testing console */}
        <div className="bg-high-density-panel border border-high-density-border rounded-xl p-5 space-y-4">
          <div className="space-y-1">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <Bell className="h-4.5 w-4.5 text-blue-400" />
              Interactive FCM Push Broadcaster
            </h4>
            <p className="text-xs text-slate-400">Trigger simulated push notifications to verify the mobile device handles Firebase Cloud Messaging payloads instantly.</p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[9px] font-mono text-slate-500 uppercase mb-1">Notification Title</label>
              <input 
                type="text" 
                value={customTitle}
                onChange={e => setCustomTitle(e.target.value)}
                className="w-full bg-high-density-bg border border-high-density-border rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50"
              />
            </div>
            <div>
              <label className="block text-[9px] font-mono text-slate-500 uppercase mb-1">Body Text Content</label>
              <textarea 
                value={customBody}
                onChange={e => setCustomBody(e.target.value)}
                className="w-full h-14 bg-high-density-bg border border-high-density-border rounded-lg p-2 text-xs text-white focus:outline-none focus:border-blue-500/50 resize-none"
              />
            </div>
            
            <button 
              onClick={() => triggerPush(customTitle, customBody)}
              className="w-full py-2 bg-high-density-bg hover:bg-high-density-highlight text-slate-300 hover:text-white border border-high-density-border rounded-lg text-xs font-semibold cursor-pointer flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="h-3.5 w-3.5 text-blue-400" />
              Broadcast FCM Push Payload
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
