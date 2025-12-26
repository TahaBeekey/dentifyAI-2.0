
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  CheckCircle2, 
  MessageSquare, 
  ArrowRight, 
  Menu, 
  X, 
  Zap, 
  ShieldCheck, 
  Clock, 
  ChevronDown,
  ArrowUpRight, 
  ChevronUp,
  TrendingDown, 
  ShieldAlert,
  Star,
  Search,
  Settings,
  Rocket, 
  BarChart3,
  Wallet,
  Home,
  ChevronLeft,
  Video,
  Phone,
  Plus,
  CheckCheck,
  Activity,
  Award,
  Shield,
  HelpCircle,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

// --- Cal.com Trigger Props ---
const calProps = {
  "data-cal-link": "tahabekey/dentifyai-audit",
  "data-cal-namespace": "dentifyai-audit",
  "data-cal-config": '{"layout":"month_view"}'
} as React.ButtonHTMLAttributes<HTMLButtonElement>;

// --- Helper for Smooth Scrolling ---
const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
  e.preventDefault();
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// --- Standardized Premium CTA Component ---
const StandardCTA = ({ 
  children, 
  className = "", 
  showArrow = true, 
  iconSize = 24,
  ...props 
}: { 
  children: React.ReactNode, 
  className?: string, 
  showArrow?: boolean,
  iconSize?: number
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button 
      {...calProps} 
      {...props}
      className={`btn-premium-cta ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-3">
        {children}
        {showArrow && <ArrowRight className="cta-arrow" size={iconSize} />}
      </span>
    </button>
  );
};

// --- Custom Hook: Active Section Observer ---
const useActiveSection = (sectionIds: string[]) => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: [0.1, 0.3, 0.5], rootMargin: '-10% 0px -70% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
};

// --- Custom Hook: Viewport Entry Trigger ---
const useOnViewportEntry = (ref: React.RefObject<HTMLElement | null>) => {
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return hasEntered;
};

// --- Animated Counter Hook ---
const useAnimatedNumber = (value: number, duration: number = 600) => {
  const [displayValue, setDisplayValue] = useState(value);
  const startTime = useRef<number | null>(null);
  const startValue = useRef(value);

  useEffect(() => {
    startValue.current = displayValue;
    startTime.current = null;
    
    const animate = (now: number) => {
      if (!startTime.current) startTime.current = now;
      const progress = Math.min((now - startTime.current) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4); 
      
      const nextValue = startValue.current + (value - startValue.current) * easeProgress;
      setDisplayValue(nextValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);

  return Math.round(displayValue);
};

// --- Simplified Section Wrapper ---
const Section = ({ 
  children, 
  id, 
  className = ""
}: { 
  children?: React.ReactNode, 
  id?: string, 
  className?: string
}) => {
  return (
    <section 
      id={id} 
      className={`relative min-h-screen flex flex-col justify-center py-20 md:py-32 w-full border-t border-white/5 ${className}`}
    >
      {children}
    </section>
  );
};

// --- REAL-TIME IMPACT DASHBOARD ---
const RevenueCalculator = () => {
  const [messages, setMessages] = useState(250);
  const [respTime, setRespTime] = useState(15); 
  const [replyRate, setReplyRate] = useState(65);
  const [convRate, setConvRate] = useState(25);
  const [noShowRate, setNoShowRate] = useState(20);
  const [avgRev, setAvgRev] = useState(600);

  const [aiReplyRate, setAiReplyRate] = useState(98); 
  const [aiRespTime, setAiRespTime] = useState(1); 
  const [aiNoShowRate, setAiNoShowRate] = useState(8); 
  const [aiConvRate, setAiConvRate] = useState(32); 

  const results = useMemo(() => {
    const currentRR = replyRate / 100;
    const currentCR = convRate / 100;
    const currentNSR = noShowRate / 100;
    const currentRespTimeFactor = Math.max(0.2, 1 - (respTime / 60) * 0.8);
    const currentShows = messages * currentRR * currentCR * currentRespTimeFactor * (1 - currentNSR);
    const currentMonthlyRev = currentShows * avgRev;

    const targetRR = aiReplyRate / 100;
    const targetCR = aiConvRate / 100;
    const targetNSR = aiNoShowRate / 100;
    const targetRespTimeFactor = Math.max(0.2, 1 - (aiRespTime / 60) * 0.8);
    const targetShows = messages * targetRR * targetCR * targetRespTimeFactor * (1 - targetNSR);
    const targetMonthlyRev = targetShows * avgRev;

    const monthlyLost = Math.max(0, targetMonthlyRev - currentMonthlyRev);
    const yearlyLost = monthlyLost * 12;

    return { monthlyLost, yearlyLost, currentMonthlyRev, targetMonthlyRev };
  }, [messages, respTime, replyRate, convRate, noShowRate, avgRev, aiReplyRate, aiRespTime, aiNoShowRate, aiConvRate]);

  const animatedYearly = useAnimatedNumber(results.yearlyLost, 800);

  const formatMAD = (n: number) => new Intl.NumberFormat('fr-MA', { 
    style: 'currency', currency: 'MAD', maximumFractionDigits: 0 
  }).format(Math.round(n / 100) * 100);

  const getClinicColor = (val: number, type: 'time' | 'rate' | 'noshow', limit: number = 60) => {
    let intensity = 0;
    if (type === 'time') intensity = Math.min(100, (val / limit) * 100);
    if (type === 'rate') intensity = 100 - val;
    if (type === 'noshow') intensity = (val / 40) * 100;
    const red = 255;
    const gAndB = Math.floor(255 - (Math.min(100, intensity) * 2.55)); 
    return `rgb(${red}, ${Math.max(0, gAndB)}, ${Math.max(0, gAndB)})`;
  };

  const KPIRow = ({ label, currentVal, targetVal, unit, type, max }: any) => {
    const currentPerc = (currentVal / max) * 100;
    const targetPerc = (targetVal / max) * 100;
    const clinicColor = getClinicColor(currentVal, type, max);
    
    return (
      <div className="space-y-3 group/row">
        <div className="flex justify-between items-baseline text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
          <span className="text-white/40 group-hover/row:text-white/80 transition-colors">{label}</span>
          <div className="flex gap-4">
            <span style={{ color: clinicColor }}>Actuel: {currentVal}{unit}</span>
            <span className="text-blue-400">Cible: {targetVal}{unit}</span>
          </div>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full transition-all duration-700 ease-out z-10" 
            style={{ width: `${currentPerc}%`, backgroundColor: clinicColor }}
          ></div>
          <div 
            className="absolute top-0 left-0 h-full transition-all duration-700 ease-out z-20 opacity-40" 
            style={{ 
              width: `${targetPerc}%`, 
              backgroundColor: '#3b82f6',
              boxShadow: '0 0 10px rgba(59, 130, 246, 0.3)'
            }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10 w-full">
      <div className="text-center mb-10">
        <p className="text-blue-400 font-bold uppercase text-xs md:text-sm tracking-[0.4em] mb-4">TABLEAU DE BORD IMPACT</p>
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">
          Analysez votre <span className="text-blue-400">croissance.</span>
        </h2>
      </div>

      <div className="relative group">
        <div 
          className="absolute -inset-4 rounded-[4rem] transition-all duration-1000 opacity-20 pointer-events-none blur-3xl"
          style={{ backgroundColor: results.yearlyLost > 150000 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(59, 130, 246, 0.2)' }}
        ></div>

        <div className="glass-card rounded-[3rem] md:rounded-[4rem] p-6 md:p-12 border border-white/10 shadow-2xl relative z-10 overflow-hidden flex flex-col gap-10 bg-white/[0.03] backdrop-blur-3xl">
          
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20">
            <div className="space-y-10">
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Leads Mensuels</span>
                    <span className="text-white font-black text-xl">{messages}</span>
                  </div>
                  <input type="range" min="50" max="2000" step="50" value={messages} onChange={(e) => setMessages(Number(e.target.value))} className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500" />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Panier Moyen (MAD)</span>
                    <span className="text-white font-black text-xl">{avgRev}</span>
                  </div>
                  <input type="range" min="100" max="5000" step="100" value={avgRev} onChange={(e) => setAvgRev(Number(e.target.value))} className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500" />
                </div>
              </div>

              <div className="h-px bg-white/5 w-full"></div>

              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <Activity size={18} className="text-red-500/60" />
                  <span className="text-white font-black uppercase text-xs tracking-widest">Paramètres Cabinet Actuel</span>
                </div>
                {[
                  { label: "Temps de réponse (min)", val: respTime, set: setRespTime, min: 1, max: 60 },
                  { label: "Taux de réponse (%)", val: replyRate, set: setReplyRate, min: 10, max: 100 },
                  { label: "Conv. RDV (%)", val: convRate, set: setConvRate, min: 5, max: 80 },
                  { label: "No-shows (%)", val: noShowRate, set: setNoShowRate, min: 0, max: 50 }
                ].map((input, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase">
                      <span>{input.label}</span>
                      <span className="text-white">{input.val}</span>
                    </div>
                    <input type="range" min={input.min} max={input.max} value={input.val} onChange={(e) => input.set(Number(e.target.value))} className="w-full h-1 bg-white/5 rounded-full appearance-none cursor-pointer accent-red-600" />
                  </div>
                ))}
              </div>

              <div className="p-6 bg-blue-500/5 rounded-3xl border border-blue-500/10 space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <Zap size={18} className="text-blue-400" />
                  <span className="text-white font-black uppercase text-xs tracking-widest">Cibles DentifyAI</span>
                </div>
                {[
                  { label: "Cible Temps Réponse (min)", val: aiRespTime, set: setAiRespTime, min: 1, max: 5 },
                  { label: "Cible Taux Réponse (%)", val: aiReplyRate, set: setAiReplyRate, min: 80, max: 100 },
                  { label: "Cible Conv. RDV (%)", val: aiConvRate, set: setAiConvRate, min: 10, max: 60 },
                  { label: "Cible No-shows (%)", val: aiNoShowRate, set: setAiNoShowRate, min: 0, max: 20 }
                ].map((input, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-blue-400/60 uppercase">
                      <span>{input.label}</span>
                      <span className="text-blue-400">{input.val}</span>
                    </div>
                    <input type="range" min={input.min} max={input.max} value={input.val} onChange={(e) => input.set(Number(e.target.value))} className="w-full h-1 bg-white/5 rounded-full appearance-none cursor-pointer accent-blue-500" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-12 bg-white/5 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border border-white/5">
              <div className="text-center space-y-2">
                <h4 className="text-white font-black uppercase text-xs tracking-widest">Diagnostic des Performances</h4>
                <p className="text-white/20 text-[10px] font-medium uppercase">Overlay: Gain de performance DentifyAI</p>
              </div>

              <div className="space-y-10">
                <KPIRow label="Délai de réponse" currentVal={respTime} targetVal={aiRespTime} unit="m" type="time" max={60} />
                <KPIRow label="Capacité de traitement" currentVal={replyRate} targetVal={aiReplyRate} unit="%" type="rate" max={100} />
                <KPIRow label="Efficacité conversion" currentVal={convRate} targetVal={aiConvRate} unit="%" type="rate" max={80} />
                <KPIRow label="Sûreté des rendez-vous" currentVal={noShowRate} targetVal={aiNoShowRate} unit="%" type="noshow" max={50} />
              </div>

              <div className="pt-8 border-t border-white/5 flex flex-col items-center gap-4">
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest text-center">Estimation du gain de productivité</p>
                <div className="text-3xl font-black text-blue-400">+{Math.round(((results.targetMonthlyRev / (results.currentMonthlyRev || 1)) - 1) * 100)}%</div>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
              <div className="space-y-2">
                <p className="text-red-500/80 font-bold uppercase text-[10px] tracking-[0.3em]">Manque à gagner mensuel</p>
                <h4 className="text-2xl md:text-3xl font-black text-white tracking-tighter">{formatMAD(results.monthlyLost)}</h4>
              </div>
              <div className="space-y-2 md:text-right">
                <p className="text-blue-400 font-bold uppercase text-[10px] tracking-[0.3em]">Potentiel Récupérable / Mois</p>
                <div className="flex flex-col md:items-end">
                   <h4 className="text-2xl md:text-3xl font-black text-blue-400 tracking-tighter">{formatMAD(results.targetMonthlyRev)}</h4>
                   <span className="text-blue-400/20 text-[8px] font-bold uppercase mt-1">Nouveau CA Mensuel Estimé</span>
                </div>
              </div>
            </div>

            <div className="h-px bg-white/5 w-full"></div>

            <div className="text-center space-y-6">
              <p className="text-white/40 font-bold uppercase text-xs md:text-sm tracking-[0.5em] mb-2">Impact Financier Annuel Total</p>
              <h4 className="text-6xl md:text-8xl lg:text-[120px] font-black text-red-600 tracking-tighter leading-none drop-shadow-[0_0_30px_rgba(220,38,38,0.2)]">
                {formatMAD(animatedYearly)}
              </h4>
              <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em] max-w-xl mx-auto italic">
                C'est le montant qui s'échappe de votre cabinet chaque année par manque d'automatisation.
              </p>
            </div>

            <div className="mt-8 flex flex-col items-center gap-8">
              <StandardCTA 
                className="w-full max-w-xl py-8 md:py-10 rounded-full bg-white text-[#001a35] text-2xl md:text-3xl font-black shadow-[0_25px_50px_-12px_rgba(255,255,255,0.25)] hover:shadow-[0_25px_60px_-12px_rgba(59,130,246,0.3)]"
                iconSize={40}
              >
                Arrêter ces pertes
              </StandardCTA>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- GUIDED ANIMATED DEMO COMPONENT ---
const AnimatedDemo = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const demoRef = useRef<HTMLDivElement>(null);
  const hasStarted = useOnViewportEntry(demoRef);

  const demoSequence = [
    { type: 'received', text: "Bonjour 👋 Bienvenue au Cabinet Dentaire. Que souhaitez-vous faire ?", delay: 1000, typing: 1500 },
    { type: 'sent', text: "Bonjour, je voudrais prendre un rendez-vous pour un détartrage svp.", delay: 2000 },
    { type: 'received', text: "Je vérifie les disponibilités immédiates... ⏳", delay: 1000, typing: 1200 },
    { type: 'received', text: "Voici les prochains créneaux :\n\n- Demain à 14:30\n- Mercredi à 10:00", delay: 800, typing: 1800 },
    { type: 'sent', text: "Demain à 14:30 me convient parfaitement.", delay: 2000 },
    { type: 'received', text: "C'est noté ! ✅ Votre RDV est confirmé pour demain à 14:30. À bientôt !", delay: 1000, typing: 1500 },
  ];

  useEffect(() => {
    if (!hasStarted || demoStep >= demoSequence.length) return;

    const currentMsg = demoSequence[demoStep];
    const timeout = setTimeout(() => {
      if (currentMsg.type === 'received' && currentMsg.typing) {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [...prev, currentMsg]);
          setDemoStep(prev => prev + 1);
        }, currentMsg.typing);
      } else {
        setMessages(prev => [...prev, currentMsg]);
        setDemoStep(prev => prev + 1);
      }
    }, currentMsg.delay);

    return () => clearTimeout(timeout);
  }, [hasStarted, demoStep]);

  return (
    <div ref={demoRef} className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
      <div className="relative">
        <div className="absolute -left-20 -top-20 w-64 h-64 bg-blue-600 blur-[120px] opacity-20 pointer-events-none"></div>
        <p className="text-blue-400 font-bold uppercase text-xs md:text-sm tracking-[0.3em] mb-4">L'EXPÉRIENCE PATIENT ULTIME</p>
        <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">Zéro friction.<br />Zéro attente.</h2>
        <p className="text-white/40 text-lg md:text-2xl font-medium mb-12 leading-relaxed">
          Libérez vos lignes téléphoniques. Vos patients réservent en 30 secondes sur WhatsApp, sans que votre équipe ne touche un seul bouton.
        </p>
        
        <div className="space-y-8">
          {[
            { step: 1, label: "Conversation 24/7", desc: "L'IA répond instantanément, même la nuit et le week-end.", active: demoStep >= 1 },
            { step: 2, label: "Booking Automatique", desc: "Synchronisation directe avec votre agenda réel.", active: demoStep >= 4 },
            { step: 3, label: "Confirmation Instantanée", desc: "Le patient reçoit son rappel et les infos d'accès.", active: demoStep >= 6 },
            { step: 4, label: "Sécurité & Privacité", desc: "Données chiffrées conformes aux standards médicaux.", active: true }
          ].map((item, i) => (
            <div key={i} className={`flex gap-6 transition-all duration-700 ${item.active ? 'opacity-100 translate-x-2' : 'opacity-20'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${item.active ? 'bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'bg-white/5 border border-white/10'}`}>
                {item.active ? <CheckCircle2 size={24} className="text-white" /> : <div className="text-white/20 font-bold">{item.step}</div>}
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">{item.label}</h4>
                <p className="text-white/40 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center relative perspective-container">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full animate-glow-pulse pointer-events-none"></div>
        
        <div className="relative mx-auto w-full max-w-[340px] h-[680px] bg-[#1a1a1a] rounded-[3.5rem] border-[12px] border-[#0a0a0a] shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)] overflow-hidden transition-transform duration-1000 rotate-y-tilt">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#0a0a0a] rounded-b-3xl z-50"></div>
          
          <div className="h-full flex flex-col bg-white font-['Inter']">
            <div className="bg-[#075e54] pt-12 pb-4 px-5 flex items-center gap-4 shadow-lg z-40 relative">
              <ChevronLeft className="text-white" size={24} />
              <div className="w-10 h-10 rounded-full bg-blue-600 border border-white/20 overflow-hidden flex items-center justify-center text-white font-extrabold text-xs shadow-inner">DA</div>
              <div className="flex-1">
                <h4 className="text-white font-bold text-[14px] leading-tight">DentifyAI Clinic</h4>
                <p className="text-white/80 text-[10px] flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> En ligne
                </p>
              </div>
              <div className="flex items-center gap-4 text-white">
                <Video size={18} /><Phone size={18} />
              </div>
            </div>

            <div className="flex-1 wa-wallpaper p-4 space-y-4 overflow-y-auto relative scrollbar-hide flex flex-col pt-6">
              <div className="mx-auto bg-blue-100/90 px-3 py-1 rounded-lg text-[10px] text-blue-900/60 font-black uppercase tracking-widest mb-4">AUJOURD'HUI</div>
              
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`relative max-w-[85%] p-3 rounded-2xl shadow-sm animate-reveal ${
                    msg.type === 'received' 
                      ? 'bg-white rounded-tl-none self-start wa-bubble-received text-[#303030]' 
                      : 'bg-[#dcf8c6] rounded-tr-none self-end wa-bubble-sent text-[#303030]'
                  }`}
                >
                  <p className="text-[14px] leading-snug whitespace-pre-line">{msg.text}</p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-[9px] text-slate-400">14:3{i}</span>
                    {msg.type === 'sent' && <CheckCheck size={12} className="text-blue-500" />}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="relative max-w-[80px] bg-white p-3 rounded-2xl rounded-tl-none wa-bubble-received self-start shadow-sm flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              )}
            </div>

            <div className="bg-[#f0f0f0] p-4 flex items-center gap-4 border-t border-slate-200">
              <Plus className="text-[#007aff]" size={24} />
              <div className="flex-1 bg-white rounded-full py-2 px-5 flex items-center justify-between border border-slate-300 shadow-inner">
                <span className="text-slate-400 text-sm italic">Taper un message...</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .perspective-container {
          perspective: 1200px;
        }
        .rotate-y-tilt {
          transform: rotateY(-8deg) rotateX(4deg);
          transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .perspective-container:hover .rotate-y-tilt {
          transform: rotateY(-2deg) rotateX(1deg);
        }
      `}</style>
    </div>
  );
};

// --- FAQ Component (Optimized as Conversion Safety Net) ---
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    { 
      q: "Est-ce que l'IA remplace ma secrétaire ?", 
      a: "Non, elle la libère. Votre secrétaire s'occupe de l'accueil physique et des soins, l'IA s'occupe du flux WhatsApp incessant. C'est un binôme performant.",
      tag: "Libération du temps"
    },
    { 
      q: "Fonctionne-t-il avec mon logiciel de gestion ?", 
      a: "Oui, nous nous synchronisons avec Google Calendar, Outlook et la majorité des APIs de gestion dentaire via nos intégrations intelligentes.",
      tag: "Compatibilité totale"
    },
    { 
      q: "L'IA comprend-elle la Darija et l'Arabizi ?", 
      a: "Parfaitement. Nos modèles sont entraînés spécifiquement sur le langage parlé au Maroc (Darija, Arabizi, Français) pour une communication fluide et naturelle.",
      tag: "Localisation native"
    },
    { 
      q: "Mes données patients sont-elles sécurisées ?", 
      a: "La sécurité est notre priorité. Toutes les données sont chiffrées de bout en bout et nous respectons les standards de confidentialité médicale les plus stricts.",
      tag: "Sécurité médicale"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-16 relative">
        <div className="absolute -inset-10 bg-blue-500/5 blur-[80px] rounded-full opacity-50 pointer-events-none"></div>
        <h2 className="text-4xl md:text-8xl font-black text-slate-950 tracking-tighter relative z-10">FAQ.</h2>
        <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.2em] mt-2 relative z-10">Réponses aux questions courantes des cliniques dentaires</p>
      </div>
      
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div 
            key={i} 
            className={`group bg-white rounded-[1.8rem] md:rounded-[2rem] overflow-hidden transition-all duration-500 border border-slate-100 ${openIndex === i ? 'shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] ring-1 ring-blue-500/10' : 'shadow-sm hover:shadow-md hover:border-slate-200'}`}
          >
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)} 
              className="w-full px-6 md:px-10 py-5 md:py-8 flex items-center justify-between text-left group"
            >
              <div className="flex flex-col gap-1.5">
                <span className={`text-lg md:text-2xl font-bold transition-colors duration-300 ${openIndex === i ? 'text-blue-600' : 'text-slate-900 group-hover:text-blue-500'}`}>
                  {faq.q}
                </span>
                <span className={`text-[10px] font-black uppercase tracking-widest transition-opacity duration-300 ${openIndex === i ? 'text-blue-600/60' : 'text-slate-400 opacity-60'}`}>
                  {faq.tag}
                </span>
              </div>
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-500 flex-shrink-0 ml-4 ${openIndex === i ? 'rotate-180 bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-50 text-slate-400 border border-slate-200'}`}>
                <ChevronDown size={24} />
              </div>
            </button>
            <div className={`px-6 md:px-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${openIndex === i ? 'max-h-[400px] pb-8 md:pb-12 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="text-slate-500 text-base md:text-xl border-t border-slate-50 pt-6 md:pt-8 leading-relaxed font-medium">
                {faq.a}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center animate-reveal delay-300">
        <div className="inline-flex flex-col items-center gap-6 p-8 bg-blue-50/50 rounded-[2.5rem] border border-blue-100/50 backdrop-blur-sm shadow-inner">
          <p className="text-slate-600 text-sm md:text-base font-bold">Une question spécifique pour votre cabinet ?</p>
          <StandardCTA 
            className="px-8 py-3.5 rounded-full bg-white text-blue-600 font-black uppercase text-[10px] tracking-widest shadow-md"
            iconSize={16}
          >
            Poser ma question en direct
          </StandardCTA>
        </div>
      </div>
    </div>
  );
};

// --- ADAPTIVE BOTTOM NAVIGATION PILL ---
const FloatingNav = ({ visible, activeSection }: { visible: boolean, activeSection: string }) => {
  const navItems = [
    { id: 'services', label: 'Système' },
    { id: 'demo', label: 'Démo' },
    { id: 'loss-calculator', label: 'Impact' }
  ];

  // Identify sections with light backgrounds to apply adaptive contrast
  const lightSections = ['probleme', 'services', 'workflow', 'faq'];
  const isLightMode = lightSections.includes(activeSection);

  // Dynamic Styles for the Pill Container
  const pillClasses = isLightMode
    ? "bg-slate-950/5 backdrop-blur-3xl border-slate-900/10 shadow-[0_20px_60px_rgba(0,0,0,0.15)]" // Light section mode
    : "bg-white/5 backdrop-blur-2xl border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"; // Dark section mode

  const textClasses = isLightMode ? "text-slate-900/60" : "text-white/40";
  const activeTextClasses = "text-blue-600 font-black";
  const separatorClasses = isLightMode ? "border-slate-900/10" : "border-white/10";

  return (
    <div 
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 rounded-full px-4 py-3 flex items-center gap-3 md:gap-6 z-[100] transition-all duration-700 border ${pillClasses} ${visible ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10 pointer-events-none'}`}
      style={{ minWidth: '320px', maxWidth: '90vw' }}
    >
      <button 
        onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${activeSection === 'hero' ? activeTextClasses : `${textClasses} hover:text-blue-600`}`}
      >
        <Home size={20} />
      </button>
      
      <div className={`flex-1 flex items-center justify-around gap-2 px-2 border-l ${separatorClasses}`}>
        {navItems.map((item) => (
          <button 
            key={item.id}
            onClick={(e) => scrollToSection(e, item.id)} 
            className={`text-[10px] md:text-xs uppercase tracking-widest transition-all duration-300 ${activeSection === item.id ? activeTextClasses : `${textClasses} font-bold hover:text-blue-600`}`}
          >
            {item.label}
          </button>
        ))}
        <button {...calProps} className={`font-extrabold text-[10px] md:text-xs uppercase tracking-widest transition-colors ${isLightMode ? 'text-slate-900 hover:text-blue-600' : 'text-white/80 hover:text-blue-400'}`}>
          Audit
        </button>
      </div>
    </div>
  );
};

const Navbar = ({ visible, activeSection }: { visible: boolean, activeSection: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { id: 'probleme', label: 'Problème' },
    { id: 'services', label: 'Système' },
    { id: 'demo', label: 'Démo' },
    { id: 'loss-calculator', label: 'Impact' }
  ];

  // Identify if the current section is "light" themed
  const lightSections = ['probleme', 'services', 'workflow', 'faq'];
  const isLightMode = lightSections.includes(activeSection);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-700 ${!visible ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100 pointer-events-auto'} py-6 md:py-10`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center relative z-[1002]">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-premium group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
            <Zap className="text-[#001a35] w-6 h-6" fill="currentColor" />
          </div>
          <span className="text-2xl font-extrabold text-white">DentifyAI</span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="p-1.5 rounded-full bg-blue-500/10 backdrop-blur-md border border-blue-400/20 flex items-center gap-2 shadow-inner">
            {navLinks.map((link) => (
              <button 
                key={link.id}
                onClick={(e) => scrollToSection(e, link.id)} 
                className={`px-6 py-3 rounded-full font-bold transition-all ${activeSection === link.id ? 'bg-white/10 text-white shadow-sm border border-white/10' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <StandardCTA 
            className={`ml-4 px-10 py-4 rounded-full font-extrabold shadow-xl transition-all ${
              isLightMode ? "bg-[#001a35] text-white hover:bg-blue-600" : "bg-white text-[#001a35] hover:bg-blue-50"
            }`}
          >
            Audit gratuit
          </StandardCTA>
        </div>
        <button className="md:hidden text-white w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/10 border border-blue-400/20 backdrop-blur-md" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full z-[1001] px-4 pt-28 pb-10 bg-blue-600/10 backdrop-blur-2xl border-b border-blue-400/20 shadow-2xl animate-menu-slide rounded-b-[2rem]">
          <div className="flex flex-col space-y-4 items-center">
            {navLinks.map((link, idx) => (
              <button 
                key={link.id}
                onClick={(e) => { setIsOpen(false); scrollToSection(e, link.id); }} 
                className={`text-2xl font-extrabold transition-all hover:scale-110 animate-item-pop ${activeSection === link.id ? 'text-blue-400' : 'text-white'} ${idx === 0 ? 'delay-100' : idx === 1 ? 'delay-200' : idx === 2 ? 'delay-300' : 'delay-400'}`}
              >
                {link.label}
              </button>
            ))}
            <StandardCTA 
              onClick={() => setIsOpen(false)} 
              className="mt-6 w-full py-6 rounded-2xl bg-white text-[#001a35] text-xl font-extrabold shadow-xl animate-item-pop delay-500"
            >
              Audit Gratuit
            </StandardCTA>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Main App ---
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const sectionIds = useMemo(() => ['hero', 'probleme', 'services', 'demo', 'workflow', 'loss-calculator', 'garantie', 'faq', 'booking'], []);
  const activeSection = useActiveSection(sectionIds);
  const problemRef = useRef<HTMLElement>(null);
  const problemEntered = useOnViewportEntry(problemRef);
  const guaranteeRef = useRef<HTMLElement>(null);
  const guaranteeEntered = useOnViewportEntry(guaranteeRef);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 150);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#001a35] selection:bg-blue-500/30">
      <Navbar visible={!scrolled} activeSection={activeSection} />
      <FloatingNav visible={scrolled} activeSection={activeSection} />

      {/* Hero */}
      <header id="hero" className="sticky top-0 h-screen flex items-center overflow-hidden z-0 bg-[#001a35]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full grid lg:grid-cols-12 gap-12 items-end relative z-10">
          <div className="lg:col-span-8">
            <div className="text-left relative">
              <div className="absolute -inset-10 bg-white/5 blur-3xl rounded-full opacity-20 pointer-events-none"></div>
              <p className="text-white/40 font-bold uppercase text-xs md:text-sm tracking-[0.4em] mb-8 relative z-10 animate-reveal">DENTIFY AI MOROCCO</p>
              <h1 className="text-5xl md:text-[80px] lg:text-[100px] font-extrabold text-white leading-[0.95] tracking-tighter mb-4 text-gradient-light relative z-10 animate-reveal">
                Opérez en paix.<br />On gère vos patients.
              </h1>
            </div>
          </div>
          <div className="lg:col-span-4 lg:pb-12 space-y-10">
            <div className="glass-card p-8 rounded-[2rem] md:rounded-[2.5rem] border border-white/10 shadow-premium animate-reveal delay-200">
              <p className="text-white/60 text-lg md:text-xl border-l-4 border-blue-500 pl-6 mb-8">
                Un assistant IA sur WhatsApp qui qualifie, réserve et relance automatiquement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-reveal delay-400">
                <button onClick={(e) => scrollToSection(e, 'demo')} className="px-8 py-4 rounded-full btn-premium-cta bg-blue-500/10 text-white font-bold border border-blue-400/20 backdrop-blur-md active:scale-95 transition-all">
                  <span className="flex items-center gap-2">Démo <ArrowRight size={20} className="cta-arrow" /></span>
                </button>
                <StandardCTA className="px-8 py-4 rounded-full bg-white text-[#001a35] font-extrabold shadow-xl">
                  Audit Gratuit
                </StandardCTA>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="relative z-10 bg-[#001a35] content-shadow-top">
        {/* PROBLEM SECTION */}
        <Section id="probleme" className="bg-white relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-[0.05]" style={{ background: 'radial-gradient(circle, rgba(255, 100, 100, 0.5) 0%, transparent 60%)' }}></div>
          
          <div ref={problemRef} className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-8xl font-black text-slate-950 tracking-tighter leading-tight mb-8">
                L'attente <span className="relative inline-block text-slate-900">
                  <span className="text-red-800/90 italic">tue</span>
                  {problemEntered && <span className="absolute bottom-0 md:bottom-2 left-0 w-full h-1 md:h-2 bg-red-600/10 rounded-full animate-underline"></span>}
                </span><br />
                votre cabinet.
              </h2>
              <div className={`w-32 md:w-64 h-px bg-slate-200 mx-auto mb-10 ${problemEntered ? 'animate-divider-draw' : 'opacity-0'}`}></div>
              <p className="text-slate-500 text-lg md:text-2xl max-w-2xl mx-auto font-medium">Chaque minute de retard coûte un patient et une opportunité de croissance.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[
                { step: "01", icon: <Clock className="text-white animate-micro-pulse" />, color: "bg-red-600", title: "Rapidité Fatale", desc: "Le patient contacte le cabinet suivant en 3 minutes s'il n'a pas de réponse.", offset: "rotate-[0.2deg] translate-y-2" },
                { step: "02", icon: <X className="text-white animate-micro-blink" />, color: "bg-red-500", title: "Flux Ingérable", desc: "Le bruit WhatsApp fait perdre des leads précieux et sature votre équipe.", offset: "rotate-[-0.3deg] translate-y-[-4px]" },
                { step: "03", icon: <ShieldAlert className="text-white animate-micro-shake" />, color: "bg-orange-600", title: "No-shows", desc: "Les oublis sans rappels ruinent votre rentabilité et votre planning.", offset: "rotate-[0.1deg] translate-y-4" },
                { step: "04", icon: <Star className="text-white animate-micro-fade" />, color: "bg-red-700", title: "Réputation", desc: "Vos avis Google stagnent faute de relance systématique après les soins.", offset: "rotate-[-0.2deg] translate-y-[-2px]" }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className={`pain-card group relative bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col ${item.offset} transition-all duration-700`}
                >
                  <div className={`icon-bg w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-red-100`}>
                    {React.cloneElement(item.icon as React.ReactElement<any>, { size: 28 })}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* SERVICES SECTION */}
        <Section id="services" className="bg-slate-50 text-slate-900 border-none">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="mb-24">
              <p className="text-blue-600 font-bold uppercase text-xs md:text-sm tracking-[0.3em] mb-4">NOTRE ÉCOSYSTÈME</p>
              <h2 className="text-4xl md:text-8xl font-black text-slate-950 tracking-tighter mb-12">Ce qu'on installe.</h2>
              <p className="text-slate-500 text-xl md:text-3xl max-w-4xl leading-relaxed">Une infrastructure technologique robuste conçue spécifiquement pour la croissance des cliniques dentaires au Maroc.</p>
            </div>
            <div className="grid lg:grid-cols-3 gap-10">
              {[
                { 
                  title: "Agent IA Intelligent", 
                  items: ["Réponse 24/7 sans interruption", "Qualification clinique sur-mesure", "Synchronisation agenda temps réel"],
                  desc: "Un agent conversationnel capable de dialoguer en Français et Darija, offrant une courtoisie humaine alliée à la précision d'une machine."
                },
                { 
                  title: "Protocole Anti-NoShow", 
                  items: ["Confirmations multicanales", "Relances stratégiques J-1 & H-4", "Instructions d'accès & itinéraire"],
                  desc: "Récupérez vos fauteuils vides. Notre système automatise le suivi patient pour garantir un taux de présence maximal à vos consultations."
                },
                { 
                  title: "Système d'Autorité", 
                  items: ["Collecte automatisée d'avis", "Filtre interne de satisfaction", "Optimisation visibilité Google Maps"],
                  desc: "Dominez votre zone géographique. Transformez chaque patient satisfait en ambassadeur digital pour booster votre réputation."
                }
              ].map((card, idx) => (
                <div key={idx} className="group bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-soft-xl hover:shadow-angled-premium hover:-translate-y-3 transition-all duration-500 ease-out">
                  <h3 className="text-3xl font-bold mb-6 text-slate-950 group-hover:text-blue-600 transition-colors">{card.title}</h3>
                  <p className="text-slate-500 mb-10 leading-relaxed">{card.desc}</p>
                  <ul className="space-y-5">
                    {card.items.map(f => (
                      <li key={f} className="flex items-center gap-4 text-slate-700 font-bold text-base md:text-lg">
                        <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 shadow-sm">
                          <CheckCircle2 size={18} className="text-blue-600" /> 
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* DEMO SECTION */}
        <Section id="demo">
          <AnimatedDemo />
        </Section>

        {/* WORKFLOW SECTION */}
        <Section id="workflow" className="bg-slate-50 text-slate-900 border-none">
          <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
            <div className="text-center mb-24">
              <p className="text-blue-600 font-bold uppercase text-xs md:text-sm tracking-[0.3em] mb-4">Mise en place en 7 jours</p>
              <h2 className="text-4xl md:text-8xl font-black text-slate-950 tracking-tighter mb-8 leading-none">Comment ça <span className="text-blue-600">marche ?</span></h2>
              <p className="text-slate-500 text-xl md:text-2xl max-w-3xl mx-auto">Un déploiement structuré pour une transition sans effort.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: "01", icon: <Search className="text-blue-600" />, title: "Audit rapide (15 min)", desc: "On comprend vos services, vos horaires et votre canal principal pour une stratégie laser." },
                { step: "02", icon: <Settings className="text-blue-600" />, title: "Installation (7 jours)", desc: "Configuration de ManyChat, Make et votre calendrier. Chaque message est optimisé pour convertir." },
                { step: "03", icon: <Rocket className="text-blue-600" />, title: "Lancement", desc: "On active le système d'IA. Notre équipe surveille chaque interaction pour garantir la perfection." },
                { step: "04", icon: <Activity className="text-blue-600" />, title: "Optimisation", desc: "On analyse les données pour améliorer vos taux de conversion et maximiser votre rentabilité." }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="group relative bg-white p-10 rounded-[3rem] shadow-[20px_20px_60px_#e2e8f0,-10px_-10px_60px_#ffffff] hover:shadow-[30px_35px_80px_rgba(0,0,0,0.12)] hover:-rotate-1 hover:-translate-y-2 transition-all duration-500 ease-out border border-white/50"
                >
                  <div className="absolute top-8 right-10 text-6xl font-black text-slate-100 group-hover:text-blue-50 transition-colors pointer-events-none">
                    {item.step}
                  </div>
                  <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mb-10 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    {React.cloneElement(item.icon as React.ReactElement<any>, { size: 32 })}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-950 mb-6 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* REVENUE CALCULATOR */}
        <Section id="loss-calculator">
          <RevenueCalculator />
        </Section>

        {/* GUARANTEE SECTION */}
        <Section id="garantie" className="bg-[#001a35] relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600 rounded-full animate-glow-pulse pointer-events-none"></div>

          <div ref={guaranteeRef} className="max-w-5xl mx-auto px-4 relative z-10">
            <div className={`transition-all duration-1000 transform ${guaranteeEntered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
              <div className="text-center mb-12">
                <p className="text-blue-400 font-bold uppercase text-xs md:text-sm tracking-[0.4em] mb-4">GARANTIE DE PERFORMANCE</p>
                <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-tight mb-8">Des rendez-vous garantis.<br className="hidden md:block" /> Ou nous travaillons gratuitement.</h2>
                <p className="text-white/60 text-lg md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed">Nous sommes tellement confiants dans notre système que nous prenons tout le risque. Si nous n'atteignons pas les objectifs de rendez-vous fixés ensemble, nous continuons à optimiser votre système gratuitement jusqu'à ce qu'ils soient atteints.</p>
              </div>

              <div className="glass-card rounded-[3rem] p-8 md:p-16 border border-white/10 shadow-soft-xl hover:shadow-angled-premium hover:-translate-y-2 transition-all duration-500 group">
                <div className="grid md:grid-cols-12 gap-12 items-center">
                  <div className="md:col-span-4 flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-500/20 blur-[40px] rounded-full animate-glow-pulse"></div>
                      <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white shadow-2xl relative z-10 group-hover:scale-110 transition-transform duration-700">
                        <Shield size={64} className="md:w-24 md:h-24 animate-micro-pulse" />
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-10">
                    {[
                      { title: "Objectif défini", desc: "Volume de rendez-vous mensuels validé avec vous avant signature." },
                      { title: "Transparence totale", desc: "Suivi en temps réel de chaque conversion et de l'origine des patients." },
                      { title: "Engagement de résultat", desc: "Work-for-free : si l'objectif n'est pas rempli, nos frais de gestion sautent." }
                    ].map((pt, idx) => (
                      <div key={idx} className="flex gap-6 items-start">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0 mt-1">
                          <CheckCircle2 size={20} />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white mb-2">{pt.title}</h4>
                          <p className="text-white/40 font-medium">{pt.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-16 pt-16 border-t border-white/5 flex flex-col items-center gap-8 text-center">
                  <StandardCTA className="px-14 py-6 rounded-full bg-white text-[#001a35] text-xl font-extrabold shadow-2xl">
                    Audit Gratuit
                  </StandardCTA>
                  <p className="text-white/20 text-sm font-bold tracking-widest uppercase italic">Sans engagement • Résultats mesurables</p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* FAQ SECTION */}
        <Section id="faq" className="bg-slate-50 border-none">
          <FAQ />
        </Section>

        {/* FINAL CONVERSION LOCK SECTION */}
        <Section id="booking" className="!justify-center overflow-hidden">
          <div className="relative py-20 md:py-40 max-w-5xl mx-auto px-4 text-center z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full animate-footer-glow pointer-events-none -z-10"></div>
            
            <h2 className="text-[50px] md:text-[140px] font-black mb-6 tracking-tighter leading-[0.8] text-gradient-light animate-reveal">
              C'est l'heure.
            </h2>
            <p className="text-white/40 text-lg md:text-2xl font-medium mb-16 max-w-2xl mx-auto animate-reveal delay-100">
              Transformez chaque demande patient en un rendez-vous ferme, <br className="hidden md:block" /> sans effort et en pilote automatique.
            </p>
            
            <div className="flex flex-col items-center gap-8 animate-reveal delay-200">
              <StandardCTA 
                className="w-full sm:w-auto px-16 py-8 rounded-full bg-white text-[#001a35] text-2xl md:text-3xl font-black shadow-[0_30px_60px_-15px_rgba(255,255,255,0.2)]"
                iconSize={32}
              >
                Audit gratuit
              </StandardCTA>
              
              <div className="flex flex-col items-center gap-2">
                <p className="text-white/60 text-sm font-bold uppercase tracking-[0.2em] italic">
                  Sans engagement • Résultats mesurables
                </p>
                <p className="text-white/20 text-[10px] uppercase font-black tracking-widest mt-2">
                  © 2024 DentifyAI Morocco. All Rights Reserved.
                </p>
              </div>
            </div>
          </div>
        </Section>
      </main>
      
      <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="fixed bottom-32 right-8 z-[1000] w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white shadow-premium hover:-translate-y-2 transition-transform active:scale-90">
        <ChevronUp size={28} />
      </button>
    </div>
  );
}
