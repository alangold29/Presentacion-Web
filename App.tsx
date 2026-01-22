
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionProps } from './types';
import { 
  ArrowDownIcon, 
  CheckCircleIcon, 
  XCircleIcon, 
  LayoutIcon, 
  ZapIcon, 
  CpuIcon, 
  BarChartIcon,
  ArrowRightIcon 
} from './components/Icons';

// --- Componentes Visuales ---

const BackgroundGrid = () => (
  <div className="absolute inset-0 z-0 opacity-[0.05]" style={{ 
    backgroundImage: `radial-gradient(circle at 1px 1px, #3b82f6 1px, transparent 0)`, 
    backgroundSize: '40px 40px' 
  }} />
);

const TransformationGraphic = () => (
  <div className="flex items-center gap-4 md:gap-12 py-4">
    <div className="flex flex-col items-center gap-2">
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl opacity-40">
        <span>📊</span>
      </div>
      <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500">Estado Actual</span>
    </div>
    <div className="text-blue-500 font-light text-xl">+</div>
    <div className="flex flex-col items-center gap-2">
      <motion.div 
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-3xl"
      >
        ⚙️
      </motion.div>
      <span className="text-[8px] font-bold uppercase tracking-widest text-blue-500">Sistema Digital</span>
    </div>
    <div className="text-blue-500 font-light text-xl">=</div>
    <div className="flex flex-col items-center gap-2">
      <motion.div 
        className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-blue-600 border border-blue-400 flex items-center justify-center text-3xl shadow-[0_0_40px_rgba(59,130,246,0.3)]"
      >
        📈
      </motion.div>
      <span className="text-[8px] font-bold uppercase tracking-widest text-blue-400">Escalabilidad</span>
    </div>
  </div>
);

const sectionVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } }
};

const childVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

// --- Secciones ---

const HeroSection: React.FC<SectionProps> = ({ isActive, onNext }) => (
  <motion.div variants={sectionVariants} initial="initial" animate={isActive ? "animate" : "initial"} className="flex flex-col items-center text-center max-w-4xl px-4">
    <motion.div variants={childVariants} className="px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6">
      Infraestructura Digital Estratégica
    </motion.div>
    <motion.h1 variants={childVariants} className="text-4xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
      Sistematizamos tu web <br/><span className="text-blue-600">como un activo de negocio.</span>
    </motion.h1>
    <motion.p variants={childVariants} className="text-base md:text-lg text-slate-400 mb-10 max-w-xl font-light">
      Transformamos activos digitales estáticos en infraestructuras que captan, filtran y convierten de forma predecible.
    </motion.p>
    <motion.button onClick={onNext} variants={childVariants} className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center gap-3">
      Ver propuesta estratégica <ArrowDownIcon />
    </motion.button>
  </motion.div>
);

const ProblemSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div variants={sectionVariants} initial="initial" animate={isActive ? "animate" : "initial"} className="flex flex-col items-start max-w-4xl px-4">
    <motion.span variants={childVariants} className="text-blue-500 font-bold uppercase text-[9px] tracking-[0.4em] mb-4">El Problema</motion.span>
    <motion.h2 variants={childVariants} className="text-3xl md:text-5xl font-black mb-10 leading-tight">
      Sin sistemas, tu negocio <span className="text-slate-600">depende de tu tiempo físico.</span>
    </motion.h2>
    <div className="grid md:grid-cols-3 gap-5 w-full">
      {[
        { title: "Baja Conversión", text: "Tu web actual es un folleto digital, no una herramienta de venta." },
        { title: "Tareas Manuales", text: "Pierdes horas en procesos que una máquina haría en segundos." },
        { title: "Incertidumbre", text: "No tienes datos claros para saber qué canal te genera más retorno." }
      ].map((item, i) => (
        <motion.div key={i} variants={childVariants} className="p-6 bg-slate-900/40 rounded-xl border border-slate-800">
          <h3 className="text-lg font-bold mb-2">{item.title}</h3>
          <p className="text-slate-500 text-xs leading-relaxed">{item.text}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const ShiftSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div variants={sectionVariants} initial="initial" animate={isActive ? "animate" : "initial"} className="flex flex-col items-center max-w-4xl px-4 text-center">
    <motion.h2 variants={childVariants} className="text-3xl md:text-5xl font-black mb-12 italic">La evolución operativa</motion.h2>
    <motion.div variants={childVariants} className="mb-12"><TransformationGraphic /></motion.div>
    <motion.p variants={childVariants} className="text-lg md:text-xl text-slate-400 max-w-2xl font-light">
      No instalamos herramientas; instalamos la capacidad de crecer sin aumentar proporcionalmente tu carga de trabajo.
    </motion.p>
  </motion.div>
);

const BuildSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div variants={sectionVariants} initial="initial" animate={isActive ? "animate" : "initial"} className="flex flex-col max-w-6xl px-4 w-full">
    <motion.h2 variants={childVariants} className="text-3xl md:text-4xl font-black mb-10 text-center uppercase tracking-widest">Proyectos que hacemos</motion.h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { 
          icon: <BarChartIcon />, 
          title: "Dashboards Personalizados", 
          desc: "Control total de tus métricas clave en tiempo real para decisiones basadas en datos." 
        },
        { 
          icon: <LayoutIcon />, 
          title: "Páginas Webs", 
          desc: "Activos digitales de alto impacto diseñados exclusivamente para la conversión." 
        },
        { 
          icon: <ZapIcon />, 
          title: "Automatizaciones", 
          desc: "Flujos de trabajo que conectan tus herramientas y eliminan la gestión manual." 
        },
        { 
          icon: <CpuIcon />, 
          title: "IA en Procesos", 
          desc: "Implementación de Inteligencia Artificial para optimizar la eficiencia en cada etapa." 
        }
      ].map((item, i) => (
        <motion.div key={i} variants={childVariants} className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-blue-500/30 transition-colors group">
          <div className="mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
          <h3 className="text-lg font-bold mb-2">{item.title}</h3>
          <p className="text-slate-500 text-[11px] leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const PackagesSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div variants={sectionVariants} initial="initial" animate={isActive ? "animate" : "initial"} className="flex flex-col max-w-5xl px-4 w-full">
    <motion.h2 variants={childVariants} className="text-3xl font-black mb-10 text-center">Modelos de Trabajo</motion.h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {[
        { title: "Website + Automatización básica", features: ["Diseño UX/UI", "Lead Magnet Connect", "Email Auto-reply"] },
        { title: "Website + Automatización Pro", features: ["Embudo Completo", "Gestión CRM", "Workflows de Venta"] },
        { title: "Sistema + Optimización mensual", features: ["IA Integrada", "Análisis de Datos", "Escalamiento Continuo"] }
      ].map((item, i) => (
        <motion.div key={i} variants={childVariants} className={`p-8 rounded-2xl border ${i === 1 ? 'bg-blue-600/5 border-blue-500/30' : 'bg-slate-900/40 border-slate-800'}`}>
          <h3 className="text-lg font-bold mb-6 min-h-[3rem]">{item.title}</h3>
          <ul className="space-y-3">
            {item.features.map((f, idx) => (
              <li key={idx} className="flex items-center gap-2 text-[10px] text-slate-300">
                <CheckCircleIcon /> {f}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const FitSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div variants={sectionVariants} initial="initial" animate={isActive ? "animate" : "initial"} className="grid md:grid-cols-2 gap-6 max-w-4xl px-4">
    <div className="bg-blue-600/5 p-10 rounded-2xl border border-blue-500/10">
      <motion.h3 variants={childVariants} className="text-2xl font-black mb-6">Ideal para:</motion.h3>
      <ul className="space-y-4">
        {["Negocios B2B/Servicios", "Empresas con procesos manuales", "Dueños enfocados en escalar"].map((text, i) => (
          <motion.li key={i} variants={childVariants} className="flex items-center gap-3 text-sm text-slate-300">
            <CheckCircleIcon /> {text}
          </motion.li>
        ))}
      </ul>
    </div>
    <div className="bg-slate-900/30 p-10 rounded-2xl border border-slate-800">
      <motion.h3 variants={childVariants} className="text-2xl font-black mb-6 text-slate-500">No es para ti si:</motion.h3>
      <ul className="space-y-4">
        {["Buscas solo un diseño estético", "No tienes infraestructura para leads", "No crees en la automatización"].map((text, i) => (
          <motion.li key={i} variants={childVariants} className="flex items-center gap-3 text-sm text-slate-600">
            <XCircleIcon /> {text}
          </motion.li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const CTASection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div variants={sectionVariants} initial="initial" animate={isActive ? "animate" : "initial"} className="flex flex-col items-center text-center max-w-4xl px-4">
    <motion.h2 variants={childVariants} className="text-4xl md:text-7xl font-black mb-10 leading-tight">
      Sistematiza tu <br/><span className="text-blue-600 italic">crecimiento.</span>
    </motion.h2>
    <motion.button variants={childVariants} className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl transition-all hover:-translate-y-1">
      Agendar auditoría estratégica
    </motion.button>
    <motion.p variants={childVariants} className="mt-16 text-slate-800 text-[8px] uppercase tracking-[0.5em] font-medium">Systemic Agency • Propuesta 2024</motion.p>
  </motion.div>
);

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionsCount = 7;

  const navigateTo = useCallback((index: number) => {
    if (isAnimating || index < 0 || index >= sectionsCount) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating, sectionsCount]);

  const handleNext = () => navigateTo(currentIndex + 1);
  const handlePrev = () => navigateTo(currentIndex - 1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowRight', ' '].includes(e.key)) { e.preventDefault(); handleNext(); }
      else if (['ArrowUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); handlePrev(); }
    };
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 20 || scrollTimeout.current) return;
      e.preventDefault();
      if (e.deltaY > 0) handleNext(); else handlePrev();
      scrollTimeout.current = setTimeout(() => { scrollTimeout.current = null; }, 1000);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => { window.removeEventListener('keydown', handleKeyDown); window.removeEventListener('wheel', handleWheel); };
  }, [currentIndex, handleNext, handlePrev]);

  const renderSection = (index: number) => {
    const props = { isActive: currentIndex === index, onNext: handleNext };
    switch (index) {
      case 0: return <HeroSection {...props} />;
      case 1: return <ProblemSection {...props} />;
      case 2: return <ShiftSection {...props} />;
      case 3: return <BuildSection {...props} />;
      case 4: return <PackagesSection {...props} />;
      case 5: return <FitSection {...props} />;
      case 6: return <CTASection {...props} />;
      default: return null;
    }
  };

  return (
    <div className="relative w-screen h-screen bg-[#020617] text-slate-100 overflow-hidden select-none font-['Inter']">
      <BackgroundGrid />
      <div className="absolute top-[-10%] left-[20%] w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full flex items-center justify-center p-8 overflow-hidden"
          >
            {renderSection(currentIndex)}
          </motion.section>
        </AnimatePresence>
      </div>
      <nav className="absolute right-10 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-6">
        {Array.from({ length: sectionsCount }).map((_, i) => (
          <button key={i} onClick={() => navigateTo(i)} className={`w-1 h-1 rounded-full transition-all ${currentIndex === i ? 'bg-blue-500 scale-[2.5]' : 'bg-slate-800'}`} />
        ))}
      </nav>
      <div className="absolute top-10 left-10 z-30 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-black text-white text-xs">S</div>
        <div className="flex flex-col">
          <span className="font-bold tracking-tight text-sm uppercase">Systemic</span>
          <span className="text-[6px] tracking-[0.4em] text-blue-500 font-black uppercase opacity-60">Digital Assets</span>
        </div>
      </div>
      <div className="absolute bottom-10 left-10 z-30 flex items-center gap-4 text-slate-700 font-mono text-[8px] tracking-[0.2em]">
        {currentIndex + 1} / {sectionsCount}
        <div className="w-20 h-[1px] bg-slate-900 overflow-hidden">
          <motion.div animate={{ width: `${((currentIndex + 1) / sectionsCount) * 100}%` }} className="h-full bg-blue-600/60" />
        </div>
      </div>
    </div>
  );
}
