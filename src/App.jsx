import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Menu, X, Activity, Bot, Zap, Clock, MousePointer2, Cpu, MapPin, Search, Compass, Workflow, Rocket, Database, Filter, Globe } from 'lucide-react';

export const LangContext = React.createContext({ lang: 'es', setLang: () => { } });

gsap.registerPlugin(ScrollTrigger);

// --- COMPONENT: Booking Modal ---
const BookingModal = ({ isOpen, onClose }) => {
    // Cuando está abierto el modal, deshabilitamos el scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm transition-all duration-300">
            {/* Click outside to close */}
            <div className="absolute inset-0" onClick={onClose}></div>

            <div className="relative bg-[#f8f9fa] w-[95vw] max-w-6xl h-[95vh] rounded-[2rem] shadow-2xl flex flex-col animate-in fade-in zoom-in duration-300 overflow-hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-[200] w-10 h-10 bg-black/10 hover:bg-black/20 text-black rounded-full flex items-center justify-center transition-colors"
                    aria-label="Cerrar modal"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>

                <div className="flex-1 w-full h-full relative" style={{ overflow: 'hidden' }}>
                    <iframe
                        src="https://api.leadconnectorhq.com/widget/booking/l0dip48Z2i5VOuPpeyCd"
                        style={{ width: '100%', border: 'none', height: '100%' }}
                        scrolling="yes"
                        id="l0dip48Z2i5VOuPpeyCd_1771872102505"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

// --- COMPONENT: Navbar ---
const Navbar = ({ onOpenBooking }) => {
    const { lang } = React.useContext(LangContext);
    const navRef = useRef(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                start: 'top -50',
                end: 99999,
                toggleClass: { className: 'scrolled-nav', targets: navRef.current },
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <nav
            ref={navRef}
            className="group fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-5 md:px-8 py-3 md:py-4 w-[95%] sm:w-[90%] max-w-5xl rounded-[2rem] transition-all duration-500 text-white
      [&.scrolled-nav]:bg-white/95 [&.scrolled-nav]:backdrop-blur-xl [&.scrolled-nav]:text-primary [&.scrolled-nav]:shadow-lg [&.scrolled-nav]:border [&.scrolled-nav]:border-primary/10"
        >
            <a href="#" className="flex items-center">
                <img src="https://assets.cdn.filesafe.space/RRlRcGMeHTw0ZfClSZyy/media/656e2b3076c265279757d6df.png" alt="Profit Technology" className="h-8 md:h-10 object-contain drop-shadow-md group-[.scrolled-nav]:hidden block" />
                <img src="https://assets.cdn.filesafe.space/RRlRcGMeHTw0ZfClSZyy/media/656e2b3076c265226d57d6de.png" alt="Profit Technology" className="h-8 md:h-10 object-contain group-[.scrolled-nav]:block hidden" />
            </a>
            <div className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-widest">
                <a href="#features" className="hover:-translate-y-[1px] transition-transform">{lang === 'es' ? 'Sistemas' : 'Systems'}</a>
                <a href="#protocol" className="hover:-translate-y-[1px] transition-transform">{lang === 'es' ? 'Protocolo' : 'Protocol'}</a>
                <a href="#stats" className="hover:-translate-y-[1px] transition-transform">{lang === 'es' ? 'Resultados' : 'Results'}</a>
            </div>
            <button onClick={onOpenBooking} className="relative overflow-hidden group/btn bg-primary text-white px-6 py-3 rounded-full font-bold text-sm tracking-wide transition-transform hover:scale-[1.03] active:scale-95 duration-300 ease-out hidden md:block border border-white/10 shadow-md">
                <span className="relative z-10 flex items-center gap-2">{lang === 'es' ? 'Agenda tu llamada GRATIS' : 'Book a FREE Call'} <ArrowRight size={16} /></span>
                <div className="absolute inset-0 bg-dark translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0"></div>
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden relative z-50">
                {isMobileMenuOpen ? <X size={24} className="text-primary" /> : <Menu size={24} />}
            </button>

            {/* Mobile Menu Dropdown */}
            <div className={`absolute top-full left-0 w-full mt-4 bg-white text-primary rounded-[2rem] shadow-xl border border-primary/10 flex flex-col items-center py-8 gap-6 transition-all duration-300 md:hidden overflow-hidden origin-top ${isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
                <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest font-bold hover:text-accent transition-colors">{lang === 'es' ? 'Sistemas' : 'Systems'}</a>
                <a href="#protocol" onClick={() => setIsMobileMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest font-bold hover:text-accent transition-colors">{lang === 'es' ? 'Protocolo' : 'Protocol'}</a>
                <a href="#stats" onClick={() => setIsMobileMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest font-bold hover:text-accent transition-colors">{lang === 'es' ? 'Resultados' : 'Results'}</a>
                <button
                    onClick={() => {
                        setIsMobileMenuOpen(false);
                        onOpenBooking();
                    }}
                    className="mt-4 relative overflow-hidden group/btn bg-primary text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-transform hover:scale-[1.03] active:scale-95 duration-300 shadow-md"
                >
                    <span className="relative z-10 flex items-center gap-2">{lang === 'es' ? 'Agenda tu llamada GRATIS' : 'Book a FREE Call'} <ArrowRight size={16} /></span>
                    <div className="absolute inset-0 bg-dark translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 z-0"></div>
                </button>
            </div>
        </nav>
    );
};

// --- COMPONENT: Hero ---
const Hero = ({ onOpenBooking }) => {
    const { lang, setLang } = React.useContext(LangContext);
    const heroRef = useRef(null);
    const vantaRef = useRef(null);
    const [vantaEffect, setVantaEffect] = useState(null);

    useEffect(() => {
        if (!vantaEffect && window.VANTA) {
            setVantaEffect(window.VANTA.GLOBE({
                el: vantaRef.current,
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.00,
                minWidth: 200.00,
                scale: 1.00,
                scaleMobile: 1.00,
                color: 0x1fb1e2, // accent (cyan)
                color2: 0x93c5fd, // secondary accent
                size: 1.20,
                backgroundColor: 0x051a2b // background / primary solid
            }));
        }
        return () => {
            if (vantaEffect) vantaEffect.destroy();
        };
    }, [vantaEffect]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            tl.fromTo('.hero-text',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.2 }
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="relative h-[100dvh] w-full flex items-end pb-20 sm:pb-24 px-4 sm:px-6 md:px-16 overflow-hidden bg-[#0A1128]">
            <div ref={vantaRef} className="absolute inset-0 z-0"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#051a2b] via-transparent to-transparent z-0 pointer-events-none"></div>

            <div className="relative z-10 max-w-4xl text-white">
                <div className="flex flex-col gap-1 md:gap-2 mb-6 pointer-events-none w-full max-w-[100vw]">
                    <span className="hero-text font-sans font-medium text-2xl sm:text-3xl md:text-5xl tracking-tight text-white/90 mb-2">
                        <strong className="text-accent2 font-bold">P</strong>rofit <strong className="text-accent2 font-bold">T</strong>echnology
                    </span>
                    <span className="hero-text font-sans font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight text-white mb-2">
                        {lang === 'es' ? 'potencia tu ' : 'boost your '} <span className="text-accent2">{lang === 'es' ? 'Presencia' : 'Digital'}</span>
                    </span>
                    <span className="hero-text font-sans font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight text-accent2">
                        {lang === 'es' ? 'Digital.' : 'Presence.'}
                    </span>
                </div>
                <p className="hero-text font-sans text-white/80 max-w-2xl text-lg md:text-xl leading-relaxed mb-6">
                    {lang === 'es' ? 'Automatización de tareas repetitivas y tu marketing para conseguir más clientes sin esfuerzo.' : 'Repetitive task automation and your marketing to effortlessly get more clients.'}
                </p>
                <div className="flex flex-wrap items-center gap-4 hero-text mb-10">
                    <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className="font-mono text-xs text-white/50 uppercase tracking-widest inline-flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:bg-white/10 hover:text-white transition-all cursor-pointer group/lang">
                        <Globe size={14} className={lang === 'en' ? 'text-blue-400' : 'text-accent'} />
                        {lang === 'es' ? 'English Version' : 'Versión en Español'}
                    </button>
                </div>
                <button onClick={onOpenBooking} className="hero-text relative overflow-hidden group/btn bg-primary text-white border border-white/20 px-8 py-4 rounded-full font-bold text-base tracking-wide transition-transform hover:scale-[1.03] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] inline-flex shadow-[0_0_20px_rgba(9,47,77,0.7)]">
                    <span className="relative z-10 flex items-center gap-2">{lang === 'es' ? 'Agenda tu llamada GRATIS' : 'Book your FREE call'} <ArrowRight size={18} /></span>
                    <div className="absolute inset-0 bg-dark translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0"></div>
                </button>
            </div>
        </section>
    );
};

// --- COMPONENT: Diagnostic Shuffler (Feature 1) ---
const DiagnosticShuffler = () => {
    const { lang } = React.useContext(LangContext);
    const cardsEs = ["A.I. Califica Lead", "Cita Agendada", "Respuesta Automática"];
    const cardsEn = ["A.I. Qualifies Lead", "Booking Appointment", "Instant Reply Sent"];
    const cards = lang === 'es' ? cardsEs : cardsEn;
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % cards.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [cards.length]);

    return (
        <div className="h-48 relative flex items-center justify-center w-full">
            {cards.map((txt, i) => {
                let offset = (i - index + cards.length) % cards.length;
                if (offset === cards.length - 1) offset = -1; // for smooth exit top

                return (
                    <div
                        key={i}
                        className="absolute w-[80%] bg-primary text-white p-4 rounded-xl border border-white/10 shadow-xl flex items-center gap-4 transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                        style={{
                            transform: `translateY(${offset * 15}px) scale(${1 - Math.abs(offset) * 0.05})`,
                            opacity: offset < 0 || offset > 1 ? 0 : 1 - offset * 0.4,
                            zIndex: 10 - Math.abs(offset)
                        }}
                    >
                        <div className="bg-accent/20 p-2 rounded-lg text-accent"><Bot size={20} /></div>
                        <span className="font-mono text-sm">{txt}</span>
                    </div>
                );
            })}
        </div>
    );
};

// --- COMPONENT: Data Sync Visual (Feature 2) ---
const DataSyncVisual = () => {
    const containerRef = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1 });
            // Nodes pulsing and sending data
            tl.to('.data-node', { scale: 1.2, opacity: 1, duration: 0.5, stagger: 0.2, yoyo: true, repeat: 1 })
                .to('.data-stream', { strokeDashoffset: -50, duration: 1, ease: 'linear' }, 0)
                .to('.server-pulse', { opacity: 0.8, scale: 1.1, duration: 0.3, yoyo: true, repeat: 3 }, "-=0.5");
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="h-48 bg-primary rounded-xl p-6 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#1fb1e2 1px, transparent 1px), linear-gradient(90deg, #1fb1e2 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                <div className="flex gap-6 sm:gap-10 items-center">
                    <div className="space-y-4">
                        <div className="data-node opacity-40 w-4 h-4 rounded-full bg-accent flex items-center justify-center shadow-[0_0_10px_rgba(31,177,226,0.5)]"></div>
                        <div className="data-node opacity-40 w-4 h-4 rounded-full bg-accent/70 flex items-center justify-center"></div>
                        <div className="data-node opacity-40 w-4 h-4 rounded-full bg-accent/40 flex items-center justify-center"></div>
                    </div>

                    <div className="relative w-20 sm:w-24 h-16 flex items-center justify-center overflow-hidden text-accent/50 drop-shadow-[0_0_5px_rgba(31,177,226,0.3)]">
                        {/* Connecting lines */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
                            <line x1="0" y1="10" x2="100" y2="25" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="data-stream" />
                            <line x1="0" y1="25" x2="100" y2="25" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="data-stream" />
                            <line x1="0" y1="40" x2="100" y2="25" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="data-stream" />
                        </svg>
                    </div>

                    <div className="relative w-12 h-16 bg-white/5 rounded flex flex-col gap-1 items-center justify-center border border-accent/30 shadow-[0_0_15px_rgba(31,177,226,0.1)]">
                        <div className="w-8 h-1.5 bg-white/20 rounded-full"></div>
                        <div className="w-8 h-1.5 bg-accent rounded-full server-pulse opacity-20"></div>
                        <div className="w-8 h-1.5 bg-white/20 rounded-full"></div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-4 left-4 flex gap-3 text-accent2 opacity-60 font-mono text-[10px] tracking-widest">
                <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div> META CAPI</span>
                <span>SYNC: 100%</span>
            </div>
        </div>
    );
};

// --- COMPONENT: Cursor Protocol Scheduler (Feature 3) ---
const CursorScheduler = () => {
    const { lang } = React.useContext(LangContext);
    const containerRef = useRef(null);
    const cursorRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

            tl.set(cursorRef.current, { x: 0, y: 150, opacity: 0 })
                .to(cursorRef.current, { opacity: 1, duration: 0.5 })
                .to(cursorRef.current, { x: 140, y: 70, duration: 1, ease: "power2.inOut" })
                .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
                .to('.day-cell', { backgroundColor: '#2fd9b4', color: '#092f4d', duration: 0.2 }, "-=0.1")
                .to(cursorRef.current, { x: 220, y: 120, duration: 0.8, ease: "power2.inOut", delay: 0.2 })
                .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
                .to('.save-btn', { backgroundColor: '#1fb1e2', duration: 0.2 }, "-=0.1")
                .to(cursorRef.current, { opacity: 0, duration: 0.5, delay: 0.5 })
                .set('.day-cell', { backgroundColor: 'transparent', color: '#ffffff' })
                .set('.save-btn', { backgroundColor: '#ffffff20' });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    const days = lang === 'es' ? ['D', 'L', 'M', 'M', 'J', 'V', 'S'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    return (
        <div ref={containerRef} className="h-48 bg-primary rounded-xl p-6 relative overflow-hidden">
            <div className="font-mono text-xs text-white/50 mb-4 uppercase">{lang === 'es' ? 'Horario Semanal' : 'Weekly Schedule'}</div>
            <div className="grid grid-cols-7 gap-2 mb-6">
                {days.map((d, i) => (
                    <div key={i} className={`h-8 rounded flex items-center justify-center font-mono text-xs border border-white/10 text-white ${i === 3 ? 'day-cell' : ''}`}>
                        {d}
                    </div>
                ))}
            </div>
            <div className="w-full h-8 rounded bg-white/10 flex items-center justify-center font-mono text-xs text-white save-btn transition-colors">
                {lang === 'es' ? 'Guardar Cita' : 'Save Appointment'}
            </div>
            <div ref={cursorRef} className="absolute top-0 left-0 z-10 pointer-events-none text-white drop-shadow-md">
                <MousePointer2 fill="white" size={24} />
            </div>
        </div>
    );
};

// --- COMPONENT: Features Section ---
const TaskVisual = () => {
    const containerRef = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1 });
            // tasks slide up
            tl.set('.task-item', { opacity: 0, x: -20 })
                .to('.task-item', { opacity: 1, x: 0, duration: 0.3, stagger: 0.2 })
                .to('.task-check', { opacity: 1, scale: 1.2, duration: 0.2, stagger: 0.2 }, "-=0.4")
                .to('.task-check', { backgroundColor: '#1fb1e2', color: '#092f4d', duration: 0.1, stagger: 0.2 }, "-=0.4")
                .to('.task-item', { y: -50, opacity: 0, duration: 0.4, stagger: 0.1, delay: 0.5 });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="h-48 bg-primary rounded-xl p-6 relative overflow-hidden flex flex-col justify-center gap-3">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent/20"></div>
            <div className="relative z-10 w-full flex flex-col gap-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="task-item w-full h-10 flex items-center gap-3 bg-white/10 rounded-lg px-3 border border-white/20 opacity-0 relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent/50"></div>
                        <div className="task-check w-5 h-5 rounded border border-accent flex items-center justify-center opacity-0 transition-colors">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <div className="flex flex-col gap-1 w-full">
                            <div className="h-1.5 bg-white/30 rounded w-1/2"></div>
                            <div className="h-1 bg-white/10 rounded w-1/4"></div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="absolute -bottom-4 -right-4 text-accent/10 pointer-events-none">
                <Cpu size={120} strokeWidth={1} />
            </div>
        </div>
    );
};

const GmbVisual = () => {
    const containerRef = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
            // setup
            tl.set('.typing-text', { width: 0 })
                .set('.map-pin-anim', { y: -50, opacity: 0 })
                .set('.star-anim', { opacity: 0, scale: 0 })
                .set('.search-pulse', { opacity: 0, scale: 0.8 });

            // Type text
            tl.to('.typing-text', { width: '100%', duration: 1, ease: 'steps(12)' })
                // Show search pulse
                .to('.search-pulse', { opacity: 0.5, scale: 1.5, duration: 0.3, yoyo: true, repeat: 1 })
                // Pin drops
                .to('.map-pin-anim', { y: 0, opacity: 1, duration: 0.5, ease: 'bounce.out' })
                // Stars jump
                .to('.star-anim', { opacity: 1, scale: 1, duration: 0.3, stagger: 0.1, ease: 'back.out(2)' })
                // Wait and fade out
                .to(['.typing-text', '.map-pin-anim', '.star-anim'], { opacity: 0, duration: 0.5, delay: 1.5 });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="h-48 bg-primary rounded-xl p-6 relative overflow-hidden flex flex-col items-center justify-center">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, #1fb1e2 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>

            {/* Search Bar */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[80%] bg-white/10 backdrop-blur-md rounded-full border border-white/20 p-2 flex items-center gap-2">
                <Search size={14} className="text-white/50 shrink-0" />
                <div className="relative h-2 w-32 overflow-hidden">
                    <div className="h-full bg-white/40 rounded typing-text w-0"></div>
                </div>
                <div className="search-pulse absolute top-1/2 -translate-y-1/2 -right-1 w-6 h-6 rounded-full bg-accent/30 pointer-events-none opacity-0"></div>
            </div>

            {/* Map Pin Area */}
            <div className="mt-8 relative z-10 w-20 h-20 bg-white/5 rounded-full flex items-center justify-center border border-accent/20 shadow-[0_0_30px_rgba(31,177,226,0.1)]">
                <div className="map-pin-anim">
                    <MapPin size={36} className="text-accent drop-shadow-lg" fill="currentColor" fillOpacity="0.2" />
                </div>
            </div>

            {/* 5 Stars */}
            <div className="absolute bottom-6 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="star-anim text-[#FBBF24] w-4 h-4 drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                ))}
            </div>
        </div>
    );
};

const FunnelVisual = () => {
    const containerRef = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1 });
            // Particles falling into a funnel
            tl.fromTo('.funnel-pt', { y: -20, opacity: 0, scale: 0.5 }, { y: 20, opacity: 1, scale: 1, duration: 0.5, stagger: 0.2 })
                .to('.funnel-pt', { y: 60, opacity: 0, scale: 0.2, duration: 0.5, stagger: 0.2 }, "-=0.2")
                .fromTo('.funnel-result', { scale: 0, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, "-=0.2")
                .to('.funnel-result', { scale: 1, duration: 0.2 })
                .to('.funnel-result', { y: 20, opacity: 0, duration: 0.5, delay: 0.5 });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="h-48 bg-primary rounded-xl p-6 relative overflow-hidden flex flex-col items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary to-accent/10"></div>

            <div className="relative z-10 flex flex-col items-center w-full h-full justify-center mt-4">
                {/* Funnel SVG or Shape */}
                <div className="w-32 h-12 border-t-2 border-l-2 border-r-2 border-accent/40 rounded-t-xl relative overflow-hidden flex justify-center">
                    <div className="absolute top-0 w-full h-full bg-gradient-to-b from-accent/10 to-transparent"></div>
                    <div className="flex gap-4 pt-2">
                        <div className="funnel-pt w-3 h-3 rounded-full bg-white/50"></div>
                        <div className="funnel-pt w-3 h-3 rounded-full bg-white/70"></div>
                        <div className="funnel-pt w-3 h-3 rounded-full bg-white/40"></div>
                    </div>
                </div>
                <div className="w-8 h-8 border-l-2 border-r-2 border-accent/40 relative">
                    <div className="absolute inset-0 bg-accent/20"></div>
                </div>
                <div className="w-8 h-2 border-b-2 border-accent/40 rounded-b-md"></div>

                {/* Result */}
                <div className="funnel-result mt-2 w-8 h-8 rounded-full bg-accent text-primary flex items-center justify-center shadow-[0_0_15px_rgba(31,177,226,0.5)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
            </div>
            <div className="absolute top-4 left-4 text-white/5 pointer-events-none">
                <Filter size={80} strokeWidth={1} />
            </div>
        </div>
    );
};

const Features = () => {
    const { lang } = React.useContext(LangContext);

    return (
        <section id="features" className="py-24 md:py-32 px-4 sm:px-6 md:px-16 bg-background text-primary">
            <div className="max-w-6xl mx-auto">
                <div className="mb-20 max-w-2xl text-center md:text-left mx-auto md:ml-0">
                    <h2 className="font-sans font-bold text-4xl mb-4 tracking-tight">{lang === 'es' ? 'Capacidades básicas' : 'Core capabilities'}</h2>
                    <p className="font-mono text-primary/70">{lang === 'es' ? 'Sistemas inteligentes diseñados para la velocidad y el control.' : 'Intelligent systems designed for speed and control.'}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <DiagnosticShuffler />
                        <div className="mt-8 text-center md:text-left">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center justify-center md:justify-start gap-2">
                                <Clock size={20} className="text-accent" /> {lang === 'es' ? 'Atención 24/7 AI' : '24/7 AI Support'}
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                {lang === 'es'
                                    ? 'Tus asistentes con IA califican leads y programan citas en tiempo real, asegurando que ninguna oportunidad se pierda por falta de respuesta inmediata.'
                                    : 'Your AI assistants qualify leads and book appointments in real time, ensuring no opportunity is lost due to lack of immediate response.'}
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <DataSyncVisual />
                        <div className="mt-8 text-center md:text-left">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center justify-center md:justify-start gap-2">
                                <Database size={20} className="text-accent" /> {lang === 'es' ? 'Inteligencia de Datos' : 'Data Intelligence'}
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                {lang === 'es'
                                    ? 'Evolucionamos tus campañas de Meta con CAPI: Sincronización de eventos en tiempo real para atraer leads calificados al menor costo, basándonos en data real, no en estimaciones.'
                                    : 'We evolve your Meta campaigns with CAPI: Real-time event synchronization to attract qualified leads at the lowest cost, based on real data, not estimates.'}
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <CursorScheduler />
                        <div className="mt-8 text-center md:text-left">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center justify-center md:justify-start gap-2">
                                <Activity size={20} className="text-accent" /> {lang === 'es' ? 'Automatización Total' : 'Total Automation'}
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                {lang === 'es'
                                    ? 'Elimina el error humano. Automatizamos el seguimiento, correos y recordatorios para maximizar la asistencia y reducir cancelaciones.'
                                    : 'Eliminate human error. We automate follow-ups, emails, and reminders to maximize attendance and reduce cancellations.'}
                            </p>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <TaskVisual />
                        <div className="mt-8 text-center md:text-left">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center justify-center md:justify-start gap-2">
                                <Cpu size={20} className="text-accent" /> {lang === 'es' ? 'Automatización de Flujos' : 'Flow Automation'}
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                {lang === 'es'
                                    ? 'Libere a su equipo del trabajo monótono. Automatice sus seguimientos, correos electrónicos y entrada de datos para aumentar la productividad.'
                                    : 'Free your team from monotonous work. Automate your follow-ups, emails, and data entry to boost productivity.'}
                            </p>
                        </div>
                    </div>

                    {/* Card 5 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <GmbVisual />
                        <div className="mt-8 text-center md:text-left">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center justify-center md:justify-start gap-2">
                                <MapPin size={20} className="text-accent" /> {lang === 'es' ? 'Google My Business' : 'Optimized Google My Business'}
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                {lang === 'es'
                                    ? 'Si tu negocio no está en Google, no existe. Optimizamos tu perfil para dominar las búsquedas locales y atraer tráfico orgánico de alta intención.'
                                    : 'If your business isn\'t on Google, it doesn\'t exist. We optimize your profile to dominate local searches and attract high-intent organic traffic.'}
                            </p>
                        </div>
                    </div>

                    {/* Card 6 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <FunnelVisual />
                        <div className="mt-8 text-center md:text-left">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center justify-center md:justify-start gap-2">
                                <Workflow size={20} className="text-accent" /> {lang === 'es' ? 'Arquitectura de Conversión' : 'Conversion Architecture'}
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                {lang === 'es'
                                    ? 'Diseñamos Funnels y Webs Inteligentes de alta conversión. Creamos estructuras estratégicas que guían al usuario hacia la compra, filtrando automáticamente a los buscadores de precio para entregarte leads listos para el cierre.'
                                    : 'We design high-converting smart Funnels and Websites. We create strategic structures that guide the user towards purchase, automatically filtering out price-shoppers to deliver leads ready to close.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- COMPONENT: Philosophy ---
const Philosophy = () => {
    const { lang } = React.useContext(LangContext);
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.phil-line-1', {
                scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
                y: 30, opacity: 0, duration: 1, ease: "power3.out"
            });
            gsap.from('.phil-line-2', {
                scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
                y: 40, opacity: 0, duration: 1.2, ease: "power3.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative py-32 md:py-40 px-4 sm:px-6 md:px-16 bg-primary text-white overflow-hidden flex items-center justify-center min-h-[60vh] md:min-h-[70vh]">
            <div className="absolute inset-0 z-0 opacity-10">
                <img
                    src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80"
                    alt="Digital code"
                    className="w-full h-full object-cover mix-blend-screen"
                />
                <div className="absolute inset-0 bg-primary/80"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">
                <p className="phil-line-1 font-mono text-accent2 opacity-80 text-sm md:text-base uppercase tracking-widest">
                    {lang === 'es' ? 'La mayoría se enfoca en métricas vanidosas y trabajo manual.' : 'Most focus on vanity metrics and manual work.'}
                </p>
                <h2 className="phil-line-2 text-4xl md:text-7xl leading-tight flex flex-col gap-4">
                    <span className="font-sans font-light">{lang === 'es' ? 'Nosotros nos enfocamos en: ' : 'We focus on: '}</span>
                    <span className="font-sans font-bold text-accent uppercase tracking-tight">{lang === 'es' ? 'Automatización Eficiente.' : 'Efficient Automation.'}</span>
                </h2>
            </div>
        </section>
    );
};

// --- COMPONENT: Protocol (Stacking Cards) ---
const ProtocolCard = ({ step, title, desc, icon, zIndex }) => {
    const { lang } = React.useContext(LangContext);
    return (
        <div className={`protocol-card sticky top-0 h-[100dvh] w-full flex items-center justify-center`} style={{ zIndex }}>
            <div className="absolute inset-0 bg-background"></div>
            <div className="relative z-10 w-[90%] max-w-5xl bg-primary text-white p-12 md:p-20 rounded-[3rem] shadow-2xl flex flex-col md:flex-row gap-12 items-center overflow-hidden">
                {/* Subtle background decoration */}
                <div className="absolute -right-20 -top-20 opacity-5">
                    {icon}
                </div>

                <div className="flex-1 space-y-6 text-center md:text-left">
                    <div className="font-mono text-accent bg-accent/10 px-4 py-2 rounded-full inline-block text-sm">
                        {lang === 'es' ? 'FASE' : 'PHASE'} // {step}
                    </div>
                    <h2 className="font-sans font-bold text-4xl md:text-5xl">{title}</h2>
                    <p className="font-mono text-lg text-white/70 leading-relaxed max-w-xl">
                        {desc}
                    </p>
                </div>
                <div className="w-full md:w-1/3 flex justify-center text-accent2 opacity-80">
                    {icon}
                </div>
            </div>
        </div>
    );
};

const Protocol = () => {
    const { lang } = React.useContext(LangContext);
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.protocol-card');

            cards.forEach((card, i) => {
                if (i === cards.length - 1) return; // Skip last card

                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    endTrigger: cards[i + 1],
                    end: "top top",
                    pin: true,
                    pinSpacing: false
                });

                // Animate out previous card
                gsap.to(card.querySelector('.relative.z-10'), {
                    scale: 0.9,
                    filter: "blur(10px)",
                    opacity: 0.5,
                    ease: "none",
                    scrollTrigger: {
                        trigger: cards[i + 1],
                        start: "top bottom",
                        end: "top top",
                        scrub: true,
                    }
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="protocol" ref={containerRef} className="relative bg-background pt-24 md:pt-40">
            <ProtocolCard
                zIndex={1}
                step="01"
                title={lang === 'es' ? "Descubrimiento y arquitectura" : "Discovery & Architecture"}
                desc={lang === 'es'
                    ? <>Auditamos tu infraestructura e implementamos <strong>sincronización de datos en tiempo real</strong>. Conectamos cada señal de conversión para que el algoritmo encuentre a tu <strong>cliente ideal</strong> sin fugas de información.</>
                    : <>We audit your infrastructure and implement real-time <strong>data synchronization</strong>. We connect every conversion signal so the algorithm finds your <strong>ideal client</strong> without information leaks.</>}
                icon={<Compass size={200} strokeWidth={1.5} />}
            />
            <ProtocolCard
                zIndex={2}
                step="02"
                title={lang === 'es' ? "Sistemas y embudos" : "Systems & Funnels"}
                desc={lang === 'es'
                    ? <>Construimos <strong>ecosistemas web inteligentes</strong> y pipelines de CRM. Diseñamos <strong>filtros estratégicos</strong> que educan al prospecto y automatizan el seguimiento, transformando clics en <strong>leads calificados</strong>.</>
                    : <>We build <strong>intelligent web ecosystems</strong> and CRM pipelines. We design <strong>strategic filters</strong> that educate the prospect and automate follow-up, transforming clicks into <strong>qualified leads</strong>.</>}
                icon={<Workflow size={200} strokeWidth={1.5} />}
            />
            <ProtocolCard
                zIndex={3}
                step="03"
                title={lang === 'es' ? "Lanzamiento y optimización" : "Launch & Optimization"}
                desc={lang === 'es'
                    ? <>Activamos el sistema completo con <strong>atención 24/7 vía IA</strong>. Optimizamos cada conversión mediante <strong>telemetría en tiempo real</strong>, reduciendo costos y maximizando el <strong>retorno de tu inversión</strong>.</>
                    : <>We activate the complete system with <strong>24/7 AI support</strong>. We optimize each conversion through <strong>real-time telemetry</strong>, reducing costs and maximizing your <strong>return on investment</strong>.</>}
                icon={<Rocket size={200} strokeWidth={1.5} />}
            />
            <div className="h-[50vh]"></div> {/* Spacer for scrolling unpin */}
        </section>
    );
};

// --- COMPONENT: Stat Counter ---
const StatCounter = ({ value, label }) => {
    const numRef = useRef(null);

    useEffect(() => {
        let targetNum = parseInt(value);
        if (isNaN(targetNum)) return;

        let suffix = value.replace(targetNum.toString(), '');

        const ctx = gsap.context(() => {
            const obj = { val: 0 };
            gsap.to(obj, {
                val: targetNum,
                duration: 2.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: numRef.current,
                    start: "top 85%"
                },
                onUpdate: () => {
                    if (numRef.current) {
                        numRef.current.innerText = Math.floor(obj.val) + suffix;
                    }
                }
            });
        }, numRef);
        return () => ctx.revert();
    }, [value]);

    return (
        <div className="stat-item flex flex-col items-center text-center md:items-start md:text-left border-white/20 md:border-l md:pl-6">
            <div ref={numRef} className="text-6xl md:text-7xl font-sans font-bold text-white mb-3 tracking-tighter">
                0{value.replace(/[0-9]/g, '')}
            </div>
            <div className="text-xs uppercase tracking-widest text-white/50">{label}</div>
        </div>
    );
};

// --- COMPONENT: Stats / CTA ---
const Stats = ({ onOpenBooking }) => {
    const { lang } = React.useContext(LangContext);
    const statsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animación para el texto de la izquierda
            gsap.from('.stat-text-anim', {
                scrollTrigger: {
                    trigger: statsRef.current,
                    start: 'top 80%',
                },
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out',
            });

            // Animación para los números de la derecha
            gsap.from('.stat-item', {
                scrollTrigger: {
                    trigger: statsRef.current,
                    start: 'top 80%',
                },
                x: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
            });

        }, statsRef);
        return () => ctx.revert();
    }, []);

    const statsList = lang === 'es' ? [
        { v: "100%", l: "Trazabilidad con Meta Conversions API" },
        { v: "40%", l: "Reducción promedio en Costo por Adquisición" },
        { v: "3x", l: "Retorno de Inversión (ROAS) Validado" },
        { v: "24/7", l: "Sincronización Algorítmica Ininterrumpida" }
    ] : [
        { v: "100%", l: "Traceability with Meta Conversions API" },
        { v: "40%", l: "Reduction in Average Cost Per Acquisition" },
        { v: "3x", l: "Validated Return on Ad Spend (ROAS)" },
        { v: "24/7", l: "Uninterrupted Algorithmic Synchronization" }
    ];

    return (
        <section id="stats" className="py-24 md:py-32 px-4 sm:px-6 md:px-16 bg-[#081B2D] text-white overflow-hidden">
            <div ref={statsRef} className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-32">
                {/* Lado Izquierdo: Copy */}
                <div className="lg:w-5/12 text-center lg:text-left">
                    <div className="stat-text-anim font-mono text-accent2 text-xs uppercase tracking-widest mb-6 font-semibold">
                        {lang === 'es' ? 'Orientado a Resultados' : 'Driven by Results'}
                    </div>
                    <h2 className="stat-text-anim font-sans font-bold text-4xl md:text-5xl leading-tight mb-8">
                        {lang === 'es' ? (
                            <>Transformamos datos<br />invisibles en<br />clientes reales.</>
                        ) : (
                            <>We transform<br />invisible data into<br />real clients.</>
                        )}
                    </h2>
                    <p className="stat-text-anim font-sans text-white/70 text-lg leading-relaxed">
                        {lang === 'es'
                            ? 'Implementamos un sistema de sincronización de eventos en tiempo real que alimenta tus campañas con data exacta. Optimizamos el aprendizaje del algoritmo para que el sistema de Profit Technology encuentre clientes de alto valor, ignorando a los buscadores de ofertas y reduciendo tu costo por adquisición.'
                            : 'We implement a real-time event synchronization system that feeds your campaigns exact data. We optimize the algorithm\'s learning so Profit Technology\'s system finds high-value clients, ignoring bargain hunters and reducing your cost per acquisition.'}
                    </p>
                </div>

                {/* Lado Derecho: Grid de Stats */}
                <div className="lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 w-full mt-12 lg:mt-0">
                    {statsList.map((stat, i) => (
                        <StatCounter key={i} value={stat.v} label={stat.l} />
                    ))}
                </div>
            </div>

            <div className="max-w-6xl mx-auto">
                <div className="bg-primary text-white rounded-[3rem] p-12 md:p-24 flex flex-col items-center text-center shadow-2xl relative overflow-hidden border border-white/5">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-20 blur-[120px] rounded-full pointer-events-none"></div>
                    <h3 className="font-sans text-4xl md:text-6xl font-bold mb-6 relative z-10 w-full">
                        {lang === 'es' ? '¿Estás listo para orquestar tu' : 'Are you ready to orchestrate your'}<br />
                        <span className="font-sans font-bold text-accent2 uppercase tracking-tight mt-1 inline-block">{lang === 'es' ? 'motor de ingresos?' : 'revenue engine?'}</span>
                    </h3>
                    <p className="font-mono text-white/70 max-w-xl mb-12 relative z-10 text-sm md:text-base px-4">
                        {lang === 'es' ? 'Escale eficientemente sin cuellos de botella operativos. Deje de perder clientes potenciales por procesos manuales.' : 'Scale efficiently without operational bottlenecks. Stop losing leads to manual processes.'}
                    </p>
                    <button onClick={onOpenBooking} className="relative z-10 overflow-hidden group/btn bg-accent text-primary border border-accent px-10 py-5 rounded-full font-bold text-lg tracking-wide transition-transform hover:scale-[1.03] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] shadow-[0_0_30px_rgba(31,177,226,0.6)]">
                        <span className="relative z-10 flex items-center gap-3">{lang === 'es' ? 'Agenda tu llamada GRATIS' : 'Book your FREE call'} <ArrowRight size={20} /></span>
                        <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0"></div>
                    </button>
                </div>
            </div>
        </section>
    );
};

// --- COMPONENT: Footer ---
const Footer = ({ onOpenBooking }) => {
    const { lang } = React.useContext(LangContext);
    return (
        <footer className="bg-[#f8f9fa] text-primary pt-24 pb-12 px-5 sm:px-8 md:px-16 relative">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
                {/* Column 1: Connect */}
                <div className="flex flex-col gap-6 items-center md:items-start text-center md:text-left">
                    <span className="font-mono text-xs uppercase tracking-widest text-primary/40 font-bold mb-2">{lang === 'es' ? 'CONECTAR' : 'CONNECT'}</span>
                    <button onClick={onOpenBooking} className="text-xl md:text-2xl text-center md:text-left hover:text-accent font-medium transition-colors font-sans w-fit">{lang === 'es' ? 'Agenda tu llamada GRATIS' : 'Book your FREE call'}</button>
                    <a href="https://www.profit-technology.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-xl md:text-2xl hover:text-accent font-medium transition-colors font-sans w-fit">{lang === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}</a>
                    <a href="https://www.profit-technology.com/terms-and-conditions" target="_blank" rel="noopener noreferrer" className="text-xl md:text-2xl hover:text-accent font-medium transition-colors font-sans w-fit">{lang === 'es' ? 'Términos de Servicio' : 'Terms of Service'}</a>
                </div>

                {/* Column 2: Contact */}
                <div className="flex flex-col gap-6 items-center md:items-start text-center md:text-left">
                    <span className="font-mono text-xs uppercase tracking-widest text-primary/40 font-bold mb-2">{lang === 'es' ? 'CONTACTO' : 'CONTACT'}</span>

                    <div className="flex flex-col gap-3">
                        <span className="font-mono text-xs uppercase tracking-widest text-primary/40">{lang === 'es' ? 'NÚMERO DE TELÉFONO' : 'PHONE NUMBER'}</span>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-dark text-white flex items-center justify-center shrink-0">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            </div>
                            <a href="tel:+18135354335" className="text-2xl md:text-3xl font-bold font-sans hover:text-accent transition-colors">(813) 535-4335</a>
                        </div>
                    </div>

                    <div className="mt-4">
                        <a href="mailto:contact@profit-technology.com" className="text-xl md:text-[22px] font-bold font-sans hover:text-accent transition-colors break-all">contact@profit-technology.com</a>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto border-t border-primary/10 pt-8 flex flex-col items-center justify-center font-mono text-xs text-primary/50 gap-2">
                <div className="text-center">
                    &copy; {new Date().getFullYear()} Profit Technology. {lang === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#051A2B] animate-pulse"></div>
                    By Profit Technology.
                </div>
            </div>
        </footer>
    );
};

// --- MAIN APP ---
function App() {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [lang, setLang] = useState('es');

    return (
        <LangContext.Provider value={{ lang, setLang }}>
            <div className="bg-background text-primary selection:bg-accent selection:text-primary relative font-sans">
                <Navbar onOpenBooking={() => setIsBookingModalOpen(true)} />
                <Hero onOpenBooking={() => setIsBookingModalOpen(true)} />
                <Features />
                <Philosophy />
                <Protocol />
                <Stats onOpenBooking={() => setIsBookingModalOpen(true)} />
                <Footer onOpenBooking={() => setIsBookingModalOpen(true)} />

                <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
            </div>
        </LangContext.Provider>
    );
}

// Temporary icon component fallback mapped to Target if custom SVG needed
const Target = ({ size, strokeWidth }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;

export default App;
