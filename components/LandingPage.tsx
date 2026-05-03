
import React, { useState, useEffect, useRef } from 'react';
import { 
  Gamepad2, Download, Activity, Radio, ShieldCheck, Zap, 
  Terminal, Loader2, Check, Star, Cpu, Lock, Globe, 
  ChevronDown, X, ShieldAlert, Key, Fingerprint, Shield
} from 'lucide-react';

const LandingPage: React.FC = () => {
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [accessGranted, setAccessGranted] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [pendingDownloadUrl, setPendingDownloadUrl] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLElement>(null);
  
  const TARGET_LINK_V1 = "https://drive.google.com/file/d/18Zcr2bQtx19IL4cozw8pXwJ8jN_g7fsK/view?usp=sharing";
  const TARGET_LINK_V2 = "https://drive.google.com/file/d/10W4qm0KSKEc8hFoGS-CBk3P20AoZ7r-j/view?usp=sharing";
  const INSTAGRAM_LINK = "https://www.instagram.com/patronmacro1?igsh=MXI2aTdmZWJ0a29vaA==";
  const CORRECT_PASSWORD = "BORN36YAZILIM";

  const logDatabase = [
    "[INFO] Initializing BORN KERNEL...",
    "[OK] Bypass module v4.1 loaded",
    "[INFO] Scanning hardware signatures...",
    "[OK] Mouse polling rate sync complete",
    "[WARN] High latency detected in node #42",
    "[INFO] Encrypting connection tunnel...",
    "[OK] Anti-cheat signatures obfuscated",
    "[INFO] Ready for deployment."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => {
        const nextLog = logDatabase[Math.floor(Math.random() * logDatabase.length)];
        const newLogs = [...prev, nextLog];
        return newLogs.slice(-5);
      });
    }, 2000);

    const observerOptions = { threshold: 0.1, root: null };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      clearInterval(interval);
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const initiateDownload = (url: string) => {
    setPendingDownloadUrl(url);
    setShowPasswordModal(true);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setAccessGranted(true);
      setPasswordError(false);
      setTimeout(() => {
        setShowPasswordModal(false);
        setIsAuthorizing(true);
        setTimeout(() => {
          if (pendingDownloadUrl) {
            window.open(pendingDownloadUrl, '_blank');
          }
          setIsAuthorizing(false);
          setAccessGranted(false);
          setPassword('');
          setPendingDownloadUrl(null);
        }, 2000);
      }, 1200);
    } else {
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 2000);
    }
  };

  const pricingPlans = [
    {
      duration: "1 HAFTALIK",
      price: "300 TL",
      features: ["Zula ve Point Blank", "7/24 Destek", "Anlık Güncelleme"],
      highlight: false
    },
    {
      duration: "1 AYLIK",
      price: "600 TL",
      features: ["Zula ve Point Blank", "7/24 Destek", "Anlık Güncelleme", "Özel Discord Rolü"],
      highlight: true
    },
    {
      duration: "SINIRSIZ",
      price: "2000 TL",
      features: ["Ömür Boyu Erişim", "VIP Destek", "Beta Sürüm Erişimi", "Tüm Gelecek Modüller"],
      highlight: false
    }
  ];

  const gameStatus = [
    { name: "ZULA", engine: "BattlEye", status: "UNDETECTED" },
    { name: "POINT BLANK", engine: "XignCode", status: "UNDETECTED" },
    { name: "CS:GO 2", engine: "VAC Live", status: "SOON" }
  ];

  const features = [
    { icon: <Zap size={24}/>, title: "Zero Latency", desc: "Kernel seviyesinde işlem hızı ile gecikmesiz tepki." },
    { icon: <Cpu size={24}/>, title: "HWID Spoofer", desc: "Donanım kimliğinizi gizleyerek ban riskini ortadan kaldırır." },
    { icon: <ShieldCheck size={24}/>, title: "Anti-Cheat Bypass", desc: "En güncel koruma sistemlerine karşı tam uyumluluk." },
    { icon: <Globe size={24}/>, title: "Cloud Sync", desc: "Ayarlarınız bulutta saklanır, her yerden erişin." }
  ];

  const faqs = [
    { q: "Nasıl kurulur?", a: "İndirdiğiniz dosyayı yönetici olarak çalıştırın ve lisans anahtarınızı girin." },
    { q: "Ban riski var mı?", a: "Kernel tabanlı sürücülerimiz sayesinde tespit edilme riski minimize edilmiştir." },
    { q: "Hangi oyunları destekliyor?", a: "Şu an Zula ve Point Blank tam desteklenmektedir." }
  ];

  const testimonials = [
    {
      name: "GHOST_X",
      role: "PRO PLAYER",
      content: "The bypass is flawless. 0 bans in 3 months of heavy usage. The kernel integration is truly next-level.",
      avatar: "https://picsum.photos/seed/ghost/100/100?grayscale",
      rating: 5
    },
    {
      name: "CYBER_VIPER",
      role: "COMPETITIVE STREAMER",
      content: "Macro response time is insane. Best in the market for Zula. My performance improved by 40% instantly.",
      avatar: "https://picsum.photos/seed/viper/100/100?grayscale",
      rating: 5
    },
    {
      name: "NEON_PULSE",
      role: "CASUAL GAMER",
      content: "Easy setup and great support. The UI is futuristic and the features actually work as advertised.",
      avatar: "https://picsum.photos/seed/pulse/100/100?grayscale",
      rating: 4
    }
  ];

  return (
    <main ref={scrollContainerRef} className="relative z-10 w-full h-full flex flex-col items-center overflow-y-auto overflow-x-hidden pt-0 pb-24 px-6 custom-scrollbar scroll-smooth text-white">
      <div className="fixed inset-0 bg-radial-vignette pointer-events-none z-[-1]"></div>

      {/* FIXED WIDGETS - STAY VISIBLE ALWAYS */}
      <div className="fixed left-4 bottom-4 md:left-8 md:bottom-12 hidden sm:block w-72 p-6 bg-black/60 border border-white/10 rounded-2xl backdrop-blur-2xl z-[60] shadow-2xl transition-all hover:scale-105">
        <div className="flex items-center gap-3 mb-4 border-b border-white/5 pb-3">
          <Terminal size={14} className="text-green-500" />
          <span className="text-[10px] font-mono text-white/60 uppercase tracking-[0.2em] font-bold">System Telemetry</span>
        </div>
        <div className="space-y-2">
          {logs.map((log, i) => (
            <div key={i} className="text-[10px] font-mono text-green-500/80 truncate animate-in slide-in-from-left-4 duration-500 flex gap-2">
              <span className="text-white/20">#</span> {log}
            </div>
          ))}
        </div>
      </div>

      <div className="fixed right-4 bottom-4 md:right-8 md:bottom-12 flex flex-col gap-4 md:gap-6 z-[60] scale-[0.7] sm:scale-90 lg:scale-100 origin-bottom-right">
        {/* VIDEO PREVIEW WIDGET */}
        <div className="flex flex-col gap-3 p-4 bg-black/60 border border-white/10 border-r-4 border-r-green-500 rounded-2xl backdrop-blur-2xl transition-all shadow-2xl hover:scale-[1.02] w-80 group max-w-[80vw]">
          <div className="flex items-center justify-between mb-1 px-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <span className="text-[10px] font-mono text-white/60 uppercase tracking-widest font-bold">BORN SOFTWARE TANITIM</span>
            </div>
            <span className="text-[9px] font-mono text-green-500/50">LIVE_FEED_01</span>
          </div>
          <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black">
             <iframe 
               width="100%" 
               height="100%" 
               src="https://www.youtube.com/embed/SIqxGU5JcAg?autoplay=1&mute=1&loop=1&playlist=SIqxGU5JcAg&controls=0&modestbranding=1&rel=0" 
               title="BORN SOFTWARE Tanıtım" 
               frameBorder="0" 
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
               allowFullScreen
               className="opacity-80 group-hover:opacity-100 transition-opacity"
             ></iframe>
             <div className="absolute inset-0 pointer-events-none border border-green-500/20 opacity-30 shadow-[inset_0_0_20px_rgba(34,197,94,0.2)]"></div>
             {/* Scanline effect over video */}
             <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                <div className="w-full h-[2px] bg-green-500/30 absolute top-0 animate-[scan_4s_linear_infinite]"></div>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-4 p-5 bg-black/60 border border-white/10 border-r-4 border-r-green-500 rounded-2xl backdrop-blur-2xl group hover:pr-8 transition-all shadow-2xl hover:scale-105">
          <Activity size={20} className="text-green-500" />
          <div className="flex flex-col">
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Network Ping</span>
            <span className="text-[14px] font-mono font-black text-green-500">14 MS</span>
          </div>
        </div>
        <div className="flex items-center gap-4 p-5 bg-black/60 border border-white/10 border-r-4 border-r-green-500 rounded-2xl backdrop-blur-2xl group hover:pr-8 transition-all shadow-2xl hover:scale-105">
          <Fingerprint size={20} className="text-green-500" />
          <div className="flex flex-col">
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-bold">Auth Bypass</span>
            <span className="text-[14px] font-mono font-black text-green-500">VERIFIED</span>
          </div>
        </div>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 transition-all duration-500">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => !accessGranted && setShowPasswordModal(false)}></div>
          
          <div className={`relative w-full max-w-lg p-1 bg-gradient-to-br ${passwordError ? 'from-red-500/50 to-red-900/50' : accessGranted ? 'from-green-500/50 to-emerald-900/50' : 'from-green-500/20 to-zinc-900/50'} rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] transition-all duration-500 transform animate-in zoom-in-95`}>
            
            <div className="relative w-full h-full bg-zinc-950/90 rounded-[2.4rem] p-10 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                    <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-green-500"></div>
                    <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-green-500"></div>
                    <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-green-500"></div>
                    <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-green-500"></div>
                </div>

                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="w-full h-[1px] bg-green-500/30 absolute top-0 animate-[modalScan_4s_linear_infinite]"></div>
                </div>

                <button 
                  onClick={() => setShowPasswordModal(false)}
                  className="absolute top-6 right-6 text-white/20 hover:text-white transition-colors z-20"
                >
                  <X size={24} />
                </button>

                <div className="flex flex-col items-center text-center relative z-10">
                  <div className={`relative p-6 rounded-full mb-8 transition-all duration-500 ${passwordError ? 'bg-red-500/10 text-red-500 scale-110 shadow-[0_0_40px_rgba(239,68,68,0.2)]' : accessGranted ? 'bg-green-500/10 text-green-500 scale-110 shadow-[0_0_40px_rgba(34,197,94,0.2)]' : 'bg-green-500/5 text-green-500 border border-green-500/20'}`}>
                    <div className="absolute inset-0 rounded-full border border-green-500/20 animate-[ping_3s_linear_infinite]"></div>
                    {passwordError ? <ShieldAlert size={56} /> : accessGranted ? <Fingerprint size={56} className="animate-pulse" /> : <Shield size={56} />}
                  </div>

                  <div className="space-y-2 mb-10">
                    <h2 className="text-3xl font-black font-mono tracking-[0.2em] uppercase">
                        {passwordError ? 'ACCESS DENIED' : accessGranted ? 'UNLOCKED' : 'SYSTEM LOCK'}
                    </h2>
                    <div className="flex items-center justify-center gap-2">
                        <div className={`h-1 w-12 rounded-full ${passwordError ? 'bg-red-500' : 'bg-green-500'}`}></div>
                        <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.4em]">BORN PROTOCOL</span>
                        <div className={`h-1 w-12 rounded-full ${passwordError ? 'bg-red-500' : 'bg-green-500'}`}></div>
                    </div>
                  </div>

                  <p className="text-[11px] font-mono text-white/50 uppercase tracking-[0.2em] mb-12 max-w-[80%] leading-relaxed">
                    {passwordError ? 'Security breach detected. Access key invalid.' : accessGranted ? 'Identity confirmed. Booting kernel sequence...' : 'The requested module is encrypted. Enter the administrative key to proceed.'}
                  </p>

                  <form onSubmit={handlePasswordSubmit} className="w-full space-y-6">
                    <div className="relative group">
                       <Key className="absolute left-6 top-1/2 -translate-y-1/2 text-green-500/40 group-focus-within:text-green-500 transition-colors" size={20} />
                       <input 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="SECURITY KEY"
                        className={`w-full bg-black/80 border ${passwordError ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'border-white/10 focus:border-green-500'} outline-none rounded-2xl py-6 pl-16 pr-6 text-sm font-mono tracking-[0.8em] uppercase transition-all shadow-2xl placeholder:text-white/5 placeholder:tracking-normal`}
                        autoFocus
                       />
                    </div>
                    <button 
                      type="submit"
                      disabled={accessGranted}
                      className={`w-full py-6 rounded-2xl font-black text-xs tracking-[0.6em] uppercase transition-all transform active:scale-[0.97] flex items-center justify-center gap-3 ${accessGranted ? 'bg-green-500 text-black shadow-[0_0_50px_rgba(34,197,94,0.4)]' : 'bg-green-500/10 hover:bg-green-500 hover:text-black border-2 border-green-500/30 text-green-500 shadow-xl'}`}
                    >
                      {accessGranted ? (
                        <><Loader2 size={18} className="animate-spin" /> AUTHORIZING</>
                      ) : (
                        'VERIFY IDENTITY'
                      )}
                    </button>
                  </form>
                </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Sections - Blurred when Modal is Open */}
      <div className={`w-full flex flex-col items-center transition-all duration-1000 ${showPasswordModal ? 'blur-3xl grayscale-[0.5] scale-[0.95] pointer-events-none' : 'blur-0'}`}>
        
        {/* Navigation */}
        <nav className="fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between items-center bg-black/80 backdrop-blur-lg z-50 border-b border-white/5">
          <div className="flex items-center space-x-3 group">
            <div className="p-2 bg-green-500/10 border border-green-500/30 rounded shadow-[0_0_10px_rgba(34,197,94,0.2)]">
              <Gamepad2 className="text-green-500" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black font-mono tracking-tighter text-white group-hover:text-green-400 transition-colors uppercase">
                BORN SOFTWARE
              </span>
              <span className="text-[8px] text-green-500/60 font-mono tracking-[0.3em]">SYSTEM AUTHENTICATED</span>
            </div>
          </div>
          <div className="flex space-x-8">
              <div className="hidden lg:flex flex-col items-end font-mono text-[9px] text-white/40">
                  <span className="tracking-widest uppercase text-[7px] mb-0.5">Encryption Engine</span>
                  <span className="text-green-500">AES-XTS-512</span>
              </div>
              <div className="flex flex-col items-end font-mono text-[9px] text-white/40">
                  <span className="tracking-widest uppercase text-[7px] mb-0.5">Status Terminal</span>
                  <span className="text-green-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> ONLINE
                  </span>
              </div>
          </div>
        </nav>

        {/* Hero Section - Centered and Proportioned */}
        <section className="relative text-center max-w-5xl w-full min-h-screen flex flex-col items-center justify-center py-20">
          <div className="reveal active flex flex-col items-center">
              <div className="mb-6 inline-flex items-center space-x-2 px-4 py-1.5 bg-green-500/5 border border-green-500/20 rounded-full">
                  <ShieldCheck size={14} className="text-green-500" />
                  <span className="text-[10px] font-mono text-green-500/80 tracking-widest uppercase">Kernel Integration: Active</span>
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-10 tracking-tighter leading-[0.85] uppercase glitch-text" data-text="DOMINANCE">
              DIGITAL <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-200 to-green-600">DOMINANCE</span>
              </h1>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl mt-12 px-4">
                  {gameStatus.map((game, i) => (
                      <div key={i} className="bg-zinc-950/40 border border-white/5 p-6 rounded-3xl flex flex-col items-center group hover:border-green-500/30 transition-all backdrop-blur-md hover:scale-105 shadow-xl">
                          <span className="text-[10px] font-mono text-white/40 mb-2 uppercase tracking-widest">{game.engine}</span>
                          <span className="text-xl font-black tracking-tight text-white mb-4">{game.name}</span>
                          <div className="flex items-center gap-2 px-4 py-1.5 bg-black/40 rounded-full border border-white/10">
                              <span className={`w-2 h-2 rounded-full ${game.status === 'UNDETECTED' ? 'bg-green-500 animate-pulse shadow-[0_0_12px_rgba(34,197,94,1)]' : 'bg-orange-500'}`}></span>
                              <span className={`text-[11px] font-mono font-bold ${game.status === 'UNDETECTED' ? 'text-green-500' : 'text-orange-500'}`}>{game.status}</span>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
        </section>

        {/* Core Features Grid */}
        <section className="w-full max-w-6xl mb-40 reveal px-4">
          <div className="text-center mb-20">
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase mb-6">ÜSTÜN ÖZELLİKLER</h2>
              <p className="text-white/30 text-xs font-mono tracking-[0.6em] uppercase">Advanced Technical Infrastructure</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((f, i) => (
                  <div key={i} className="p-10 bg-zinc-950/40 border border-white/10 rounded-[2.5rem] group hover:bg-green-500/5 hover:border-green-500/40 transition-all duration-500 backdrop-blur-md relative overflow-hidden flex flex-col items-center text-center">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-bl-full transform translate-x-12 -translate-y-12 group-hover:translate-x-6 group-hover:-translate-y-6 transition-transform duration-500"></div>
                      <div className="text-green-500 mb-8 group-hover:rotate-12 group-hover:scale-110 transition-all bg-green-500/10 w-16 h-16 flex items-center justify-center rounded-3xl border border-green-500/20">{f.icon}</div>
                      <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{f.title}</h3>
                      <p className="text-sm text-white/40 leading-relaxed font-mono">{f.desc}</p>
                  </div>
              ))}
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="w-full max-w-6xl mb-40 reveal px-4">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">LİSANS PLANLARI</h2>
                <div className="h-1.5 w-32 bg-green-500 mx-auto rounded-full shadow-[0_0_20px_rgba(34,197,94,0.6)]"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {pricingPlans.map((plan, idx) => (
                    <div key={idx} style={{ transitionDelay: `${idx * 150}ms` }} className={`reveal relative p-12 rounded-[3rem] border transition-all duration-700 group bg-zinc-950/40 backdrop-blur-md ${plan.highlight ? 'border-green-500 shadow-[0_0_60px_rgba(34,197,94,0.2)] md:scale-105 z-10' : 'border-white/10 hover:border-green-500/50'}`}>
                        {plan.highlight && (
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-green-500 text-black px-8 py-2.5 rounded-full text-[12px] font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                                <Star size={14} fill="black" /> EN POPÜLER
                            </div>
                        )}
                        <div className="text-center mb-12">
                            <h3 className="text-sm font-mono text-white/50 tracking-[0.5em] mb-4 uppercase">{plan.duration}</h3>
                            <div className="text-6xl font-black text-green-500 tracking-tighter">{plan.price}</div>
                        </div>
                        <ul className="space-y-6 mb-12">
                            {plan.features.map((feature, fidx) => (
                                <li key={fidx} className="flex items-center gap-5 text-sm text-white/70 font-mono text-left">
                                    <div className="w-6 h-6 bg-green-500/10 rounded-lg flex items-center justify-center shrink-0 border border-green-500/20">
                                        <Check size={14} className="text-green-500" />
                                    </div>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <button onClick={() => window.open(INSTAGRAM_LINK, '_blank')} className="w-full py-6 bg-zinc-900 border border-white/10 rounded-2xl text-xs font-black tracking-[0.5em] uppercase transition-all group-hover:bg-green-500 group-hover:text-black group-hover:border-green-500 group-hover:shadow-[0_0_40px_rgba(34,197,94,0.4)]">
                            SATIN AL
                        </button>
                    </div>
                ))}
            </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full max-w-6xl mb-40 reveal px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">USER FEEDBACK</h2>
            <p className="text-xs font-mono text-white/20 uppercase tracking-[0.6em]">Verified User Testimonials</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="group relative p-8 bg-zinc-950/40 border border-white/10 rounded-[2rem] backdrop-blur-md hover:border-green-500/50 transition-all duration-300 overflow-hidden">
                {/* Glitch Overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none z-0">
                  <div className="absolute inset-0 bg-green-500/5 mix-blend-screen animate-glitch-1"></div>
                  <div className="absolute inset-0 bg-emerald-500/5 mix-blend-screen animate-glitch-2"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border border-green-500/30 group-hover:border-green-500 transition-colors">
                      <img 
                        src={t.avatar} 
                        alt={t.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-green-500/10 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-black font-mono tracking-widest text-green-500 glitch-text" data-text={t.name}>{t.name}</span>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">{t.role}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star 
                        key={idx} 
                        size={10} 
                        fill={idx < t.rating ? "#22c55e" : "transparent"} 
                        className={idx < t.rating ? "text-green-500" : "text-white/10"} 
                      />
                    ))}
                  </div>
                  
                  <p className="text-sm text-white/60 font-mono leading-relaxed italic">
                    "{t.content}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="w-full max-w-4xl mb-40 reveal px-4">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">SSS</h2>
                <p className="text-xs font-mono text-white/20 uppercase tracking-[0.6em]">System Support Protocol</p>
            </div>
            <div className="space-y-6">
                {faqs.map((faq, i) => (
                    <div key={i} className="bg-zinc-950/40 border border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-md">
                        <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full p-10 flex justify-between items-center text-left hover:bg-white/5 transition-colors">
                            <span className="font-bold text-lg tracking-tight">{faq.q}</span>
                            <div className={`p-3 rounded-full bg-white/5 transition-all duration-300 ${openFaq === i ? 'rotate-180 bg-green-500/20 text-green-500' : ''}`}>
                                <ChevronDown size={20} />
                            </div>
                        </button>
                        <div className={`transition-all duration-500 ease-in-out ${openFaq === i ? 'max-h-80 p-10 pt-0 opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="h-[1px] w-full bg-white/5 mb-8"></div>
                            <p className="text-base text-white/50 font-mono leading-relaxed">{faq.a}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* DOWNLOAD BUTTONS SECTION */}
        <section className="reveal w-full max-w-2xl mx-auto mb-40 px-4 space-y-12">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-black uppercase tracking-widest">YAZILIM MERKEZİ</h2>
                <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.5em] mt-2">SECURE KERNEL DISTRIBUTIONS</p>
            </div>

            {/* V1 BUTTON */}
            <div className="relative group">
                <div className="absolute -inset-10 bg-green-500/10 rounded-[4rem] blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                <button disabled={isAuthorizing} onClick={() => initiateDownload(TARGET_LINK_V1)} className="relative w-full py-10 md:py-14 bg-zinc-950 border-2 border-white/10 hover:border-green-500/50 text-white rounded-[3rem] flex items-center justify-between px-12 transition-all transform hover:scale-[1.03] active:scale-[0.97] group overflow-hidden shadow-2xl backdrop-blur-xl">
                    <div className="flex flex-col items-start text-left relative z-10">
                        <span className="text-[11px] font-mono text-green-500 uppercase tracking-[0.7em] mb-3 font-black">BORN MODULE V1</span>
                        <span className="text-3xl md:text-5xl font-black tracking-tighter leading-none">
                            HEMEN İNDİR
                        </span>
                    </div>
                    <div className={`h-24 w-24 flex items-center justify-center rounded-[2rem] transition-all duration-700 relative z-10 shadow-2xl ${isAuthorizing && pendingDownloadUrl === TARGET_LINK_V1 ? 'bg-green-500' : 'bg-white/5 border border-white/10 group-hover:bg-green-500 group-hover:text-black group-hover:border-green-500 group-hover:rotate-6'}`}>
                        {isAuthorizing && pendingDownloadUrl === TARGET_LINK_V1 ? <Loader2 size={48} className="animate-spin" /> : <Download size={48} />}
                    </div>
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[3rem]">
                        <div className="w-full h-[3px] bg-green-500/20 absolute top-0 animate-[scan_4s_linear_infinite]"></div>
                    </div>
                </button>
            </div>

            {/* V2 BUTTON */}
            <div className="relative group">
                <div className="absolute -inset-10 bg-emerald-500/10 rounded-[4rem] blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                <button disabled={isAuthorizing} onClick={() => initiateDownload(TARGET_LINK_V2)} className="relative w-full py-10 md:py-14 bg-zinc-950 border-2 border-white/10 hover:border-emerald-500/50 text-white rounded-[3rem] flex items-center justify-between px-12 transition-all transform hover:scale-[1.03] active:scale-[0.97] group overflow-hidden shadow-2xl backdrop-blur-xl">
                    <div className="flex flex-col items-start text-left relative z-10">
                        <span className="text-[11px] font-mono text-emerald-500 uppercase tracking-[0.7em] mb-3 font-black">BORN SOFTWARE V2</span>
                        <span className="text-3xl md:text-5xl font-black tracking-tighter leading-none">
                            BORN SOFTWARE V2
                        </span>
                    </div>
                    <div className={`h-24 w-24 flex items-center justify-center rounded-[2rem] transition-all duration-700 relative z-10 shadow-2xl ${isAuthorizing && pendingDownloadUrl === TARGET_LINK_V2 ? 'bg-emerald-500' : 'bg-white/5 border border-white/10 group-hover:bg-emerald-500 group-hover:text-black group-hover:border-emerald-500 group-hover:-rotate-6'}`}>
                        {isAuthorizing && pendingDownloadUrl === TARGET_LINK_V2 ? <Loader2 size={48} className="animate-spin" /> : <Download size={48} />}
                    </div>
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[3rem]">
                        <div className="w-full h-[3px] bg-emerald-500/20 absolute bottom-0 animate-[scan_4s_linear_infinite_reverse]"></div>
                    </div>
                </button>
            </div>

            <div className="mt-10 text-[11px] font-mono text-white/30 uppercase tracking-[0.5em] flex justify-center items-center gap-8">
                <span>Core Build v2.4.0</span>
                <span className="w-2 h-2 rounded-full bg-white/10"></span>
                <span className="flex items-center gap-2 font-bold"><ShieldCheck size={14} className="text-green-500" /> Secure Encryption</span>
            </div>
        </section>

        {/* Footer */}
        <footer className="w-full px-12 py-20 flex flex-col md:flex-row justify-between items-center gap-12 text-[11px] font-mono text-white/20 uppercase tracking-[0.6em] bg-zinc-950/80 backdrop-blur-md border-t border-white/5">
          <div className="flex flex-col items-center md:items-start gap-3">
            <span className="font-black text-white/40 tracking-[1em]">BORN SYSTEMS</span>
            <span>&copy; {new Date().getFullYear()} • Excellence in Kernel Code</span>
          </div>
          <div className="flex items-center gap-16">
              <span className="hover:text-green-500 cursor-pointer transition-all hover:tracking-[1em]">Discord</span>
              <span onClick={() => window.open(INSTAGRAM_LINK, '_blank')} className="hover:text-green-500 cursor-pointer transition-all hover:tracking-[1em]">Instagram</span>
              <span className="hover:text-green-500 cursor-pointer transition-all hover:tracking-[1em]">Status</span>
          </div>
        </footer>
      </div>

      <style>{`
        .bg-radial-vignette {
            background: radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.98) 100%);
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        @keyframes modalScan {
            0% { transform: translateY(-100%); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateY(400%); opacity: 0; }
        }
        .glitch-text {
          position: relative;
        }
        .glitch-text:hover,
        .group:hover .glitch-text {
          animation: glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite;
        }
        .glitch-text:hover::before,
        .glitch-text:hover::after,
        .group:hover .glitch-text::before,
        .group:hover .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.8;
        }
        .glitch-text:hover::before,
        .group:hover .glitch-text::before {
          color: #0ff;
          z-index: -1;
          animation: glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) reverse both infinite;
        }
        .glitch-text:hover::after,
        .group:hover .glitch-text::after {
          color: #f0f;
          z-index: -2;
          animation: glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite;
        }
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-1 {
          0% { transform: translate(0); }
          25% { transform: translate(5px, -5px); }
          50% { transform: translate(-5px, 5px); }
          75% { transform: translate(5px, 5px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-2 {
          0% { transform: translate(0); }
          25% { transform: translate(-5px, 5px); }
          50% { transform: translate(5px, -5px); }
          75% { transform: translate(-5px, -5px); }
          100% { transform: translate(0); }
        }
        .animate-glitch-1 {
          animation: glitch-1 0.2s infinite;
        }
        .animate-glitch-2 {
          animation: glitch-2 0.3s infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(34, 197, 94, 0.3);
          border-radius: 10px;
        }
      `}</style>
    </main>
  );
};

export default LandingPage;
