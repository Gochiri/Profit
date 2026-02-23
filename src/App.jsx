import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Menu, Activity, Bot, Zap, Clock, MousePointer2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- COMPONENT: Navbar ---
const Navbar = () => {
    const navRef = useRef(null);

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
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-8 py-4 w-[90%] max-w-5xl rounded-[2rem] transition-all duration-500 text-white
      [&.scrolled-nav]:bg-background/80 [&.scrolled-nav]:backdrop-blur-xl [&.scrolled-nav]:text-primary [&.scrolled-nav]:shadow-lg [&.scrolled-nav]:border [&.scrolled-nav]:border-primary/10"
        >
            <div className="font-sans font-bold tracking-tight text-xl">Profit Technology.</div>
            <div className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-widest">
                <a href="#features" className="hover:-translate-y-[1px] transition-transform">Sistemas</a>
                <a href="#protocol" className="hover:-translate-y-[1px] transition-transform">Protocolo</a>
                <a href="#stats" className="hover:-translate-y-[1px] transition-transform">Resultados</a>
            </div>
            <button className="relative overflow-hidden group bg-accent text-primary px-6 py-3 rounded-full font-bold text-sm tracking-wide transition-transform hover:scale-[1.03] active:scale-95 duration-300 ease-out hidden md:block">
                <span className="relative z-10 flex items-center gap-2">Agendar Llamada <ArrowRight size={16} /></span>
                <div className="absolute inset-0 bg-accent2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0"></div>
            </button>
            <button className="md:hidden">
                <Menu size={24} />
            </button>
        </nav>
    );
};

// --- COMPONENT: Hero ---
const Hero = () => {
    const heroRef = useRef(null);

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
        <section ref={heroRef} className="relative h-[100dvh] w-full flex items-end pb-24 px-8 md:px-16 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80"
                    alt="Abstract tech gradient"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/20"></div>
            </div>

            <div className="relative z-10 max-w-4xl text-white">
                <h1 className="leading-[1.1] mb-6 flex flex-col">
                    <span className="hero-text font-sans font-bold text-4xl md:text-6xl tracking-tight text-accent2">El motor de ingresos</span>
                    <span className="hero-text drama-text text-6xl md:text-8xl mt-2 text-white">Definitivo.</span>
                </h1>
                <p className="hero-text font-mono text-white/70 max-w-xl text-sm md:text-base leading-relaxed mb-10">
                    Potencia tu Presencia Digital. Automatización de tareas repetitivas y marketing inteligente para conseguir más clientes sin esfuerzo. Disponible en inglés y español.
                </p>
                <button className="hero-text relative overflow-hidden group bg-accent text-primary px-8 py-4 rounded-full font-bold text-base tracking-wide transition-transform hover:scale-[1.03] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] inline-flex">
                    <span className="relative z-10 flex items-center gap-2">Reserva una llamada GRATIS <ArrowRight size={18} /></span>
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0"></div>
                </button>
            </div>
        </section>
    );
};

// --- COMPONENT: Diagnostic Shuffler (Feature 1) ---
const DiagnosticShuffler = () => {
    const cards = ["A.I. Qualifies Lead", "Booking Appointment", "Instant Reply Sent"];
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

// --- COMPONENT: Telemetry Typewriter (Feature 2) ---
const TelemetryTypewriter = () => {
    const fullText = ">> Escaneando mercado...\n>> Optimizando metacampañas...\n>> Lead premium capturado.";
    const [text, setText] = useState("");

    useEffect(() => {
        let current = "";
        let i = 0;
        const interval = setInterval(() => {
            current += fullText[i];
            setText(current);
            i++;
            if (i >= fullText.length) {
                clearInterval(interval);
                setTimeout(() => { setText(""); }, 4000); // reset after a while
            }
        }, 50);
        return () => clearInterval(interval);
    }, [text === ""]); // basic loop

    return (
        <div className="h-48 bg-primary rounded-xl p-6 relative overflow-hidden flex flex-col">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-accent animate-ping"></div>
                <span className="font-mono text-xs text-accent uppercase tracking-widest">Live Feed</span>
            </div>
            <pre className="font-mono text-sm text-accent2 whitespace-pre-wrap leading-relaxed">
                {text}<span className="inline-block w-2 flex-shrink-0 h-4 bg-accent ml-1 animate-pulse"></span>
            </pre>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent pointer-events-none"></div>
        </div>
    );
};

// --- COMPONENT: Cursor Protocol Scheduler (Feature 3) ---
const CursorScheduler = () => {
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

    const days = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

    return (
        <div ref={containerRef} className="h-48 bg-primary rounded-xl p-6 relative overflow-hidden">
            <div className="font-mono text-xs text-white/50 mb-4 uppercase">Horario Semanal</div>
            <div className="grid grid-cols-7 gap-2 mb-6">
                {days.map((d, i) => (
                    <div key={i} className={`h-8 rounded flex items-center justify-center font-mono text-xs border border-white/10 text-white ${i === 3 ? 'day-cell' : ''}`}>
                        {d}
                    </div>
                ))}
            </div>
            <div className="w-full h-8 rounded bg-white/10 flex items-center justify-center font-mono text-xs text-white save-btn transition-colors">
                Guardar Cita
            </div>
            <div ref={cursorRef} className="absolute top-0 left-0 z-10 pointer-events-none text-white drop-shadow-md">
                <MousePointer2 fill="white" size={24} />
            </div>
        </div>
    );
};

// --- COMPONENT: Features Section ---
const Features = () => {
    return (
        <section id="features" className="py-32 px-8 md:px-16 bg-background text-primary">
            <div className="max-w-6xl mx-auto">
                <div className="mb-20 max-w-2xl">
                    <h2 className="font-sans font-bold text-4xl mb-4 tracking-tight">Capacidades básicas</h2>
                    <p className="font-mono text-primary/70">Sistemas inteligentes diseñados para la velocidad y el control.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <DiagnosticShuffler />
                        <div className="mt-8">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center gap-2">
                                <Clock size={20} className="text-accent" /> Atención 24/7 AI
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                Nuestros asistentes con IA responden 24/7 por WhatsApp e IG. Califican leads y programan citas directo en tu calendario.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <TelemetryTypewriter />
                        <div className="mt-8">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center gap-2">
                                <Zap size={20} className="text-accent" /> Generación Masiva
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                Atraemos leads de alta calidad al menor costo posible mediante metacampañas optimizadas. No solo compradores de precio.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-primary/5 border border-primary/5 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
                        <CursorScheduler />
                        <div className="mt-8">
                            <h3 className="font-sans font-bold text-xl mb-3 flex items-center gap-2">
                                <Activity size={20} className="text-accent" /> Automatización Total
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed">
                                Libera a tu equipo. Automatice el seguimiento, emails y recordatorios para evitar cancelaciones de última hora.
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
        <section ref={sectionRef} className="relative py-40 px-8 md:px-16 bg-primary text-white overflow-hidden flex items-center justify-center min-h-[70vh]">
            <div className="absolute inset-0 z-0 opacity-20">
                <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80"
                    alt="Server rack"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/60"></div>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
                <p className="phil-line-1 font-mono text-accent2 opacity-80 text-sm md:text-base uppercase tracking-widest">
                    La mayoría se enfoca en métricas vanidosas y trabajo manual.
                </p>
                <h2 className="phil-line-2 text-4xl md:text-7xl leading-tight">
                    <span className="font-sans font-light">Nosotros nos enfocamos en: </span><br />
                    <span className="drama-text text-accent">Automatización Eficiente.</span>
                </h2>
            </div>
        </section>
    );
};

// --- COMPONENT: Protocol (Stacking Cards) ---
const ProtocolCard = ({ step, title, desc, icon, zIndex }) => {
    return (
        <div className={`protocol-card sticky top-0 h-[100dvh] w-full flex items-center justify-center`} style={{ zIndex }}>
            <div className="absolute inset-0 bg-background"></div>
            <div className="relative z-10 w-[90%] max-w-5xl bg-primary text-white p-12 md:p-20 rounded-[3rem] shadow-2xl flex flex-col md:flex-row gap-12 items-center overflow-hidden">
                {/* Subtle background decoration */}
                <div className="absolute -right-20 -top-20 opacity-5">
                    {icon}
                </div>

                <div className="flex-1 space-y-6">
                    <div className="font-mono text-accent bg-accent/10 px-4 py-2 rounded-full inline-block text-sm">
                        FASE // {step}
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
        <section id="protocol" ref={containerRef} className="relative bg-background">
            <ProtocolCard
                zIndex={1}
                step="01"
                title="Descubrimiento y arquitectura"
                desc="Auditamos su pila tecnológica actual, mapeamos su ciclo de ventas específico y diseñamos un plan automatizado para garantizar que ningún cliente potencial se pierda."
                icon={<Activity size={200} strokeWidth={1} />}
            />
            <ProtocolCard
                zIndex={2}
                step="02"
                title="Sistemas y embudos"
                desc="Nuestro equipo técnico desarrolla los pipelines de CRM, las páginas de destino personalizadas y configura el ciclo de seguimiento en todo el sistema."
                icon={<Zap size={200} strokeWidth={1} />}
            />
            <ProtocolCard
                zIndex={3}
                step="03"
                title="Lanzamiento y optimización"
                desc="Implementamos el sistema, activamos seguimientos de IA y WhatsApp y optimizamos continuamente las conversiones en función de la telemetría en vivo y en tiempo real."
                icon={<Target size={200} strokeWidth={1} />}
            />
            <div className="h-[50vh]"></div> {/* Spacer for scrolling unpin */}
        </section>
    );
};

// --- COMPONENT: Stats / CTA ---
const Stats = () => {
    return (
        <section id="stats" className="py-32 px-8 md:px-16 bg-background text-primary">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="font-sans font-bold text-4xl md:text-6xl tracking-tight mb-8">
                    Orientado a <span className="drama-text text-accent">Resultados.</span>
                </h2>
                <p className="font-mono max-w-2xl mx-auto mb-20 text-primary/70">
                    Los datos no mienten. La automatización transforma las empresas. Nuestros clientes dejan que el sistema se encargue mientras ellos cierran tratos.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
                    {[{ v: "Seg.", l: "Respuesta casi inmediata" }, { v: "24/7", l: "Cobertura de seguimiento" }, { v: "+45%", l: "Aumento tasa de cierre" }, { v: "100+", l: "Horas/mes ahorradas" }].map((stat, i) => (
                        <div key={i} className="flex flex-col items-center p-6 border-l border-primary/10">
                            <div className="text-4xl md:text-5xl font-mono font-bold text-accent mb-2">{stat.v}</div>
                            <div className="text-sm uppercase tracking-widest text-primary/60">{stat.l}</div>
                        </div>
                    ))}
                </div>

                <div className="bg-primary text-white rounded-[3rem] p-12 md:p-24 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-20 blur-[120px] rounded-full"></div>
                    <h3 className="font-sans text-4xl md:text-6xl font-bold mb-6 relative z-10 w-full">
                        ¿Estás listo para orquestar tu<br />
                        <span className="drama-text text-accent2">motor de ingresos?</span>
                    </h3>
                    <p className="font-mono text-white/70 max-w-xl mb-12 relative z-10">
                        Escale eficientemente sin cuellos de botella operativos. Deje de perder clientes potenciales por procesos manuales.
                    </p>
                    <button className="relative z-10 overflow-hidden group bg-accent text-primary px-10 py-5 rounded-full font-bold text-lg tracking-wide transition-transform hover:scale-[1.03] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
                        <span className="relative z-10 flex items-center gap-3">Reserva tu llamada <ArrowRight size={20} /></span>
                        <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0"></div>
                    </button>
                </div>
            </div>
        </section>
    );
};

// --- COMPONENT: Footer ---
const Footer = () => {
    return (
        <footer className="bg-[#051A2B] text-white pt-20 pb-10 px-8 md:px-16 rounded-t-[4rem] relative">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <div className="font-sans font-bold text-2xl tracking-tight text-white">Profit Technology.</div>
                    <p className="font-mono text-white/50 text-sm max-w-sm">
                        Definiendo el futuro de los servicios para el hogar a través de sistemas inteligentes y marketing de precisión.
                    </p>
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest bg-white/5 inline-flex px-4 py-2 rounded-full border border-white/10">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                        System Operational
                    </div>
                </div>
                <div className="flex flex-col gap-4">
                    <span className="font-mono uppercase tracking-widest text-white/40 text-xs mb-2">Compañía</span>
                    <a href="#" className="hover:text-accent transition-colors">Sistemas</a>
                    <a href="#" className="hover:text-accent transition-colors">Protocolo</a>
                    <a href="#" className="hover:text-accent transition-colors">Resultados</a>
                </div>
                <div className="flex flex-col gap-4">
                    <span className="font-mono uppercase tracking-widest text-white/40 text-xs mb-2">Legal</span>
                    <a href="#" className="hover:text-accent transition-colors">Privacidad</a>
                    <a href="#" className="hover:text-accent transition-colors">Términos</a>
                </div>
            </div>
            <div className="max-w-6xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center font-mono text-xs text-white/40">
                <div>&copy; {new Date().getFullYear()} Profit Technology. Todos los derechos reservados.</div>
                <div className="mt-4 md:mt-0">Construido con precisión.</div>
            </div>
        </footer>
    );
};

// --- MAIN APP ---
function App() {
    return (
        <div className="bg-background text-primary selection:bg-accent selection:text-primary">
            <Navbar />
            <Hero />
            <Features />
            <Philosophy />
            <Protocol />
            <Stats />
            <Footer />
        </div>
    );
}

// Temporary icon component fallback mapped to Target if custom SVG needed
const Target = ({ size, strokeWidth }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;

export default App;
