
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionProps, Direction } from './types';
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

// --- Componentes Visuales de Apoyo ---

const BackgroundGrid = () => (
  <div className="absolute inset-0 z-0 opacity-[0.05]" style={{ 
    backgroundImage: `radial-gradient(circle at 1px 1px, #3b82f6 1px, transparent 0)`, 
    backgroundSize: '40px 40px' 
  }} />
);

const GlowingOrb = ({ color = "blue" }: { color?: string }) => (
  <motion.div 
    animate={{ 
      scale: [1, 1.1, 1],
      opacity: [0.1, 0.15, 0.1],
    }}
    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    className={`absolute w-[600px] h-[600px] rounded-full blur-[140px] ${color === 'blue' ? 'bg-blue-600/20' : 'bg-slate-700/20'}`}
  />
);

const TransformationGraphic = () => (
  <div className="flex items-center gap-4 md:gap-12 py-6">
    <div className="flex flex-col items-center gap-3">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-3xl opacity-40">
        <span className="grayscale">📊</span>
      </div>
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">Estado Actual</span>
    </div>
    
    <div className="text-blue-500 font-light text-xl">+</div>
    
    <div className="flex flex-col items-center gap-3">
      <motion.div 
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(59,130,246,0.1)]"
      >
        ⚙️
      </motion.div>
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-500">Sistema Digital</span>
    </div>
    
    <div className="text-blue-500 font-light text-xl">=</div>
    
    <div className="flex flex-col items-center gap-3">
      <motion.div 
        className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-blue-600 border border-blue-400 flex items-center justify-center text-4xl shadow-[0_0_50px_rgba(59,130,246,0.3)]"
      >
        📈
      </motion.div>
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-400">Operación Escalable</span>
    </div>
  </div>
);

// --- Configuración de Animaciones ---
const sectionVariants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.1 } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.3 } }
};

const childVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

// --- Componentes de Sección ---

const HeroSection: React.FC<SectionProps> = ({ isActive, onNext }) => (
  <motion.div 
    variants={sectionVariants} 
    initial="initial" 
    animate={isActive ? "animate" : "initial"} 
    className="flex flex-col items-center text-center max-w-5xl px-4"
  >
    <motion.div variants={childVariants} className="px-5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] mb-8">
      Consultoría de Sistemas Digitales
    </motion.div>
    <motion.h1 variants={childVariants} className="text-4xl md:text-7xl font-black tracking-tight mb-8 leading-tight">
      Sistematizamos tu web <br/><span className="text-blue-600">como un activo operativo.</span>
    </motion.h1>
    <motion.p variants={childVariants} className="text-base md:text-lg text-slate-400 mb-12 max-w-2xl font-light leading-relaxed">
      No construimos páginas estáticas. Implementamos infraestructuras digitales que convierten visitas en clientes y procesos manuales en flujos automáticos de alto rendimiento.
    </motion.p>
    <motion.button 
      variants={childVariants}
      onClick={onNext}
      className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-full font-bold text-lg transition-all flex items-center gap-3 group shadow-[0_20px_40px_rgba(37,99,235,0.2)]"
    >
      Ver propuesta estratégica
      <ArrowDownIcon />
    </motion.button>
  </motion.div>
);

const ProblemSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div 
    variants={sectionVariants} 
    initial="initial" 
    animate={isActive ? "animate" : "initial"} 
    className="flex flex-col items-start max-w-4xl px-4"
  >
    <motion.span variants={childVariants} className="text-blue-500 font-bold uppercase text-[10px] tracking-[0.4em] mb-6">El coste de oportunidad</motion.span>
    <motion.h2 variants={childVariants} className="text-3xl md:text-5xl font-black mb-12 leading-tight">
      Un negocio sin sistemas es un negocio que <span className="text-slate-600">no puede escalar.</span>
    </motion.h2>
    <div className="grid md:grid-cols-3 gap-6 w-full">
      {[
        { title: "Baja Conversión", text: "Tu tráfico se pierde en una web que no sabe vender." },
        { title: "Gestión Manual", text: "Pierdes horas en tareas que una máquina haría mejor." },
        { title: "Crecimiento Lento", text: "Tu estructura actual frena tus ambiciones de expansión." }
      ].map((item, i) => (
        <motion.div key={i} variants={childVariants} className="p-8 bg-slate-900/50 rounded-2xl border border-slate-800">
          <h3 className="text-xl font-bold mb-3">{item.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const ShiftSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div 
    variants={sectionVariants} 
    initial="initial" 
    animate={isActive ? "animate" : "initial"} 
    className="flex flex-col items-center max-w-4xl px-4 w-full text-center"
  >
    <motion.h2 variants={childVariants} className="text-3xl md:text-5xl font-black mb-12">
      La infraestructura del éxito
    </motion.h2>
    
    <motion.div variants={childVariants} className="mb-12">
      <TransformationGraphic />
    </motion.div>

    <motion.p variants={childVariants} className="text-lg md:text-xl text-slate-400 max-w-2xl font-light leading-relaxed">
      Nuestra labor es transformar tu operación actual en un negocio capaz de crecer de forma predecible mediante la automatización.
    </motion.p>
  </motion.div>
);

const SolutionSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div 
    variants={sectionVariants} 
    initial="initial" 
    animate={isActive ? "animate" : "initial"} 
    className="grid md:grid-cols-2 gap-12 max-w-5xl px-4 items-center"
  >
    <div className="text-left">
      <motion.span variants={childVariants} className="text-blue-500 font-bold uppercase text-[10px] tracking-[0.4em] mb-6 block">La Propuesta</motion.span>
      <motion.h2 variants={childVariants} className="text-4xl md:text-6xl font-black mb-8 leading-tight">
        Resultados <br/><span className="text-blue-600 italic">predecibles.</span>
      </motion.h2>
      <motion.p variants={childVariants} className="text-slate-400 text-lg font-light leading-relaxed">
        Eliminamos la fricción técnica para que puedas enfocarte exclusivamente en la estrategia y el cierre de ventas.
      </motion.p>
    </div>
    <div className="space-y-4">
      {[
        { title: "Generación de Demanda", desc: "Sistemas web que filtran y atraen clientes cualificados." },
        { title: "Automatización Operativa", desc: "Integración de flujos para reducir el trabajo manual drásticamente." },
        { title: "Crecimiento Sostenible", desc: "Estructuras preparadas para soportar el aumento de volumen." }
      ].map((item, i) => (
        <motion.div key={i} variants={childVariants} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
          <h4 className="text-lg font-bold mb-1 text-blue-400 flex items-center gap-2">
             <ArrowRightIcon /> {item.title}
          </h4>
          <p className="text-slate-400 text-sm font-light">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const BuildSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div 
    variants={sectionVariants} 
    initial="initial" 
    animate={isActive ? "animate" : "initial"} 
    className="flex flex-col max-w-6xl px-4 w-full"
  >
    <motion.h2 variants={childVariants} className="text-3xl md:text-4xl font-black mb-12 text-center uppercase tracking-widest">Proyectos que hacemos</motion.h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { 
          icon: <BarChartIcon />, 
          title: "Dashboards Personalizados", 
          desc: "Visualización de KPIs en tiempo real para una toma de decisiones informada." 
        },
        { 
          icon: <LayoutIcon />, 
          title: "Páginas Webs", 
          desc: "Activos digitales diseñados con un enfoque total en la conversión de usuarios." 
        },
        { 
          icon: <ZapIcon />, 
          title: "Automatizaciones", 
          desc: "Conexión de herramientas y flujos para eliminar tareas manuales repetitivas." 
        },
        { 
          icon: <CpuIcon />, 
          title: "Implementación de IA", 
          desc: "Integración de inteligencia artificial para optimizar procesos y atención al cliente." 
        }
      ].map((item, i) => (
        <motion.div key={i} variants={childVariants} className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:border-blue-500/30 transition-colors group">
          <div className="mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
          <h3 className="text-xl font-bold mb-3">{item.title}</h3>
          <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const PackagesSection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div 
    variants={sectionVariants} 
    initial="initial" 
    animate={isActive ? "animate" : "initial"} 
    className="flex flex-col max-w-6xl px-4 w-full"
  >
    <motion.h2 variants={childVariants} className="text-3xl md:text-4xl font-black mb-12 text-center">Modelos de Implementación</motion.h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { 
          title: "Website + Automatización básica", 
          desc: "Ideal para captación de leads.", 
          features: ["Diseño Pro", "CRM Connect", "Auto-responder"]
        },
        { 
          title: "Website + Automatización", 
          desc: "Ecosistema completo de ventas.", 
          features: ["Embudo de Ventas", "Workflows", "Notificaciones"]
        },
        { 
          title: "Sistema completo + Optimización", 
          desc: "Máximo rendimiento y escala.", 
          features: ["Escalabilidad IA", "A/B Testing", "Mantenimiento Pro"]
        }
      ].map((item, i) => (
        <motion.div 
          key={i} 
          variants={childVariants} 
          className={`p-10 rounded-3xl border ${i === 1 ? 'bg-blue-600/5 border-blue-500/40' : 'bg-slate-900/40 border-slate-800'}`}
        >
          <h3 className="text-xl font-bold mb-4">{item.title}</h3>
          <p className="text-slate-500 text-sm mb-8">{item.desc}</p>
          <ul className="space-y-4">
            {item.features.map((f, idx) => (
              <li key={idx} className="flex items-center gap-3 text-xs font-medium text-slate-300">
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
  <motion.div 
    variants={sectionVariants} 
    initial="initial" 
    animate={isActive ? "animate" : "initial"} 
    className="grid md:grid-cols-2 gap-8 max-w-5xl px-4"
  >
    <div className="bg-blue-600/5 p-12 rounded-3xl border border-blue-500/10">
      <motion.h3 variants={childVariants} className="text-3xl font-black mb-10">Es para ti si:</motion.h3>
      <ul className="space-y-6">
        {["Negocios que buscan eficiencia", "Empresas con ambición de escala", "Dueños enfocados en el largo plazo"].map((text, i) => (
          <motion.li key={i} variants={childVariants} className="flex items-start gap-4 text-lg font-light text-slate-300">
            <CheckCircleIcon /> {text}
          </motion.li>
        ))}
      </ul>
    </div>
    <div className="bg-slate-900/50 p-12 rounded-3xl border border-slate-800">
      <motion.h3 variants={childVariants} className="text-3xl font-black mb-10 text-slate-500">No es para ti si:</motion.h3>
      <ul className="space-y-6">
        {["Buscas solo un 'diseño bonito'", "No valoras la automatización", "Tu modelo no busca el crecimiento"].map((text, i) => (
          <motion.li key={i} variants={childVariants} className="flex items-start gap-4 text-lg font-light text-slate-500">
            <XCircleIcon /> {text}
          </motion.li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const CTASection: React.FC<SectionProps> = ({ isActive }) => (
  <motion.div 
    variants={sectionVariants} 
    initial="initial" 
    animate={isActive ? "animate" : "initial"} 
    className="flex flex-col items-center text-center max-w-5xl px-4"
  >
    <motion.h2 variants={childVariants} className="text-5xl md:text-8xl font-black mb-12 leading-tight">
      Sistematiza tu <br/><span className="text-blue-600 italic">crecimiento.</span>
    </motion.h2>
    
    <div className="flex flex-col sm:flex-row gap-6 mb-16">
      <motion.button 
        variants={childVariants} 
        whileHover={{ y: -5 }}
        className="bg-blue-600 hover:bg-blue-500 text-white px-12 py-6 rounded-full font-bold text-xl transition-all shadow-[0_20px_40px_rgba(37,99,235,0.2)]"
      >
        Agendar llamada estratégica
      </motion.button>
    </div>

    <div className="flex gap-12 opacity-30 uppercase font-black text-[9px] tracking-[0.5em]">
      <span>Eficiencia</span>
      <span>Escalabilidad</span>
      <span>Control</span>
    </div>
    <motion.p variants={childVariants} className="mt-20 text-slate-700 text-[8px] uppercase tracking-[0.6em] font-medium">Systemic Agency • Propuesta Comercial 2024</motion.p>
  </motion.div>
);

// --- Controlador Principal ---

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sectionsCount = 8;

  const navigateTo = useCallback((index: number) => {
    if (isAnimating) return;
    if (index < 0 || index >= sectionsCount) return;

    setIsAnimating(true);
    setCurrentIndex(index);

    setTimeout(() => {
      setIsAnimating(false);
    }, 800);
  }, [isAnimating, sectionsCount]);

  const handleNext = () => navigateTo(currentIndex + 1);
  const handlePrev = () => navigateTo(currentIndex - 1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 15) return;
      e.preventDefault();
      if (scrollTimeout.current) return;

      if (e.deltaY > 0) handleNext();
      else handlePrev();

      scrollTimeout.current = setTimeout(() => {
        scrollTimeout.current = null;
      }, 1000);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [currentIndex, handleNext, handlePrev]);

  const renderSection = (index: number) => {
    const props = { isActive: currentIndex === index, onNext: handleNext };
    switch (index) {
      case 0: return <HeroSection {...props} />;
      case 1: return <ProblemSection {...props} />;
      case 2: return <ShiftSection {...props} />;
      case 3: return <SolutionSection {...props} />;
      case 4: return <BuildSection {...props} />;
      case 5: return <PackagesSection {...props} />;
      case 6: return <FitSection {...props} />;
      case 7: return <CTASection {...props} />;
      default: return null;
    }
  };

  return (
    <div className="relative w-screen h-screen bg-[#020617] text-slate-50 overflow-hidden select-none">
      <BackgroundGrid />
      <GlowingOrb color="blue" />
      <div className="absolute top-[10%] right-[10%] opacity-50"><GlowingOrb color="blue" /></div>
      <div className="absolute inset-0 z-[1] opacity-[0.02] pointer-events-none" style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }} />

      <div className="relative z-10 w-full h-full flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full flex items-center justify-center p-6 md:p-12 overflow-hidden"
          >
            {renderSection(currentIndex)}
          </motion.section>
        </AnimatePresence>
      </div>

      <nav className="absolute right-12 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-8 items-center">
        {Array.from({ length: sectionsCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => navigateTo(i)}
            className="group relative"
            aria-label={`Ver diapositiva ${i + 1}`}
          >
            <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
              currentIndex === i ? 'bg-blue-500 scale-[3] shadow-[0_0_20px_rgba(59,130,246,0.6)]' : 'bg-slate-800'
            }`} />
          </button>
        ))}
      </nav>

      <div className="absolute top-10 left-12 z-30 flex items-center gap-4">
        <div className="w-9 h-9 bg-blue-600 rounded-md flex items-center justify-center font-black text-white text-lg">S</div>
        <div className="flex flex-col">
          <span className="font-black tracking-tighter text-lg leading-none uppercase">Systemic</span>
          <span className="text-[7px] tracking-[0.4em] text-blue-500/80 font-black uppercase mt-1">Digital Infrastructure</span>
        </div>
      </div>

      <div className="absolute bottom-10 left-12 z-30 flex items-center gap-6">
         <div className="text-slate-700 font-mono text-[9px] tracking-[0.2em] font-bold">
            0{currentIndex + 1} / 0{sectionsCount}
         </div>
         <div className="w-32 h-[1px] bg-slate-900 overflow-hidden">
            <motion.div 
              initial={false}
              animate={{ width: `${((currentIndex + 1) / sectionsCount) * 100}%` }}
              className="h-full bg-blue-600"
            />
         </div>
      </div>
    </div>
  );
}
