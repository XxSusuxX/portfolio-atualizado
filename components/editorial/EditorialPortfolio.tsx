'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  Github,
  Layers,
  Linkedin,
  Mail,
  MessageCircle,
  Quote,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  PROFILE_DATA,
  SERVICE_PACKAGES,
  TESTIMONIALS_DATA,
} from '@/data/portfolioData';
import { StatueSequenceCanvas } from './StatueSequenceCanvas';
import { EditorialGridOverlay } from './EditorialGridOverlay';
import { EditorialHeader } from './EditorialHeader';
import { MouseSpotlight } from './MouseSpotlight';
import { SelectedWorkShowcase } from './SelectedWorkShowcase';
import { ScrollTypewriter } from './ScrollTypewriter';

const PILLARS = [
  {
    code: '01',
    title: 'Douradina, PR',
    description: 'Consistência e execução longe dos grandes centros.',
    icon: Compass,
    accent: 'text-amber-300 border-amber-300/30',
  },
  {
    code: '02',
    title: 'Front-end & Sistemas com IA',
    description: 'Sites rápidos, sistemas sob medida e automações no WhatsApp.',
    icon: Layers,
    accent: 'text-cyan-300 border-cyan-300/30',
  },
  {
    code: '03',
    title: 'Foco em Resultado',
    description: 'Engenharia orientada ao problema real de cada negócio.',
    icon: Target,
    accent: 'text-emerald-300 border-emerald-300/30',
  },
];

const PAIN_POINTS = [
  {
    code: '01',
    text: 'Seu site atual é lento ou parece desatualizado e não passa confiança.',
  },
  {
    code: '02',
    text: 'Você perde vendas para concorrentes porque não tem uma presença online profissional.',
  },
  {
    code: '03',
    text: 'Não aparece no Google nem recebe contatos diretamente pelo site.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Briefing & Estratégia',
    description: 'Entendemos seu objetivo e seu público-alvo.',
    deliverable: 'Entregável: resumo do escopo aprovado.',
    deadline: 'Prazo: 1 dia',
  },
  {
    step: '02',
    title: 'Design & Desenvolvimento',
    description: 'Criamos um layout moderno, responsivo e exclusivo para o seu negócio.',
    deliverable: 'Acompanhamento direto durante a construção.',
    deadline: 'Incluso: 2 revisões',
  },
  {
    step: '03',
    title: 'Lançamento & Otimização',
    description: 'Publicamos seu site otimizado para o Google e rápido no celular.',
    deliverable: 'Entrega pronta para receber contatos.',
    deadline: 'Suporte pós-lançamento: 30 dias inclusos',
  },
];


const PROCESS_WINDOW_TITLES = [
  'briefing — escopo aprovado',
  'construção — design & código',
  'no ar — lançamento',
];

const ProcessSlideContent: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    return (
      <>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300 mb-4">O que o seu negócio precisa?</p>
        <div className="space-y-3">
          {['Objetivo e público definidos', 'Escopo e preço fechados no briefing', 'Prazo combinado antes de começar'].map((line, i) => (
            <div key={line} className="flex items-center gap-3 rounded-sm border border-white/10 bg-white/[0.04] px-4 py-3" style={{ transitionDelay: `${i * 90}ms` }}>
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-sans text-sm text-offwhite/90 font-light">{line}</span>
            </div>
          ))}
        </div>
        <p className="mt-5 font-mono text-xs text-amber-300/90">Entregável: resumo do escopo aprovado • Prazo: 1 dia</p>
      </>
    );
  }
  if (index === 1) {
    return (
      <>
        <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
          <div className="h-3 w-2/3 rounded bg-amber-300/70 mb-3" />
          <div className="h-2 w-full rounded bg-white/20 mb-2" />
          <div className="h-2 w-5/6 rounded bg-white/15 mb-4" />
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="h-14 rounded-sm bg-cyan-300/15 border border-cyan-300/25" />
            <div className="h-14 rounded-sm bg-emerald-400/15 border border-emerald-400/25" />
            <div className="h-14 rounded-sm bg-amber-300/15 border border-amber-300/25" />
          </div>
          <div className="h-9 w-40 rounded-sm bg-amber-300 flex items-center justify-center font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-obsidian">Botão WhatsApp</div>
        </div>
        <p className="mt-4 font-mono text-xs text-amber-300/90">Acompanhamento direto • 2 revisões inclusas</p>
      </>
    );
  }
  return (
    <>
      <div className="flex items-center gap-3 mb-5">
        <span className="relative flex h-3 w-3">
          <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
        </span>
        <p className="font-sans text-base text-offwhite font-light">Seu site está <span className="text-emerald-300 font-medium">no ar</span>, rápido no celular e pronto pro Google.</p>
      </div>
      <div className="space-y-3">
        {['Publicado e otimizado para buscas', 'Pronto para receber contatos no WhatsApp', 'Suporte pós-lançamento: 30 dias inclusos'].map((line) => (
          <div key={line} className="flex items-center gap-3 rounded-sm border border-emerald-400/20 bg-emerald-400/[0.05] px-4 py-3">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-sans text-sm text-offwhite/90 font-light">{line}</span>
          </div>
        ))}
      </div>
    </>
  );
};

// Card mobile único por etapa (<lg): junta slide + texto sem duplicar
// entregável/prazo. Desktop usa ProcessSlideContent no painel sticky.
const ProcessMobileCard: React.FC<{ index: number }> = ({ index }) => {
  const item = PROCESS_STEPS[index];
  return (
    <article className="editorial-reveal relative overflow-hidden rounded-md border border-cyan-300/25 bg-[#0a0f18] shadow-2xl shadow-black/60">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-cyan-300">
          Etapa {item.step}
        </span>
        <span className="hidden min-[420px]:block font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
          {PROCESS_WINDOW_TITLES[index]}
        </span>
        <span className="font-mono text-[11px] text-muted">{index + 1}/3</span>
      </div>

      <div className="px-5 py-5">
        <h3 className="font-serif text-2xl leading-tight text-offwhite font-normal mb-2">
          {item.title}
        </h3>
        <p className="font-sans text-sm leading-relaxed text-offwhite/80 font-light mb-4">
          {item.description}
        </p>

        {index === 0 && (
          <ul className="space-y-2">
            {['Objetivo e público definidos', 'Escopo e preço fechados no briefing', 'Prazo combinado antes de começar'].map((line) => (
              <li key={line} className="flex items-center gap-2.5 font-sans text-sm text-offwhite/90 font-light">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                {line}
              </li>
            ))}
          </ul>
        )}

        {index === 1 && (
          <div className="rounded-sm border border-white/10 bg-white/[0.03] p-3.5" aria-hidden="true">
            <div className="h-2.5 w-2/3 rounded bg-amber-300/70 mb-2.5" />
            <div className="h-1.5 w-full rounded bg-white/20 mb-1.5" />
            <div className="h-1.5 w-5/6 rounded bg-white/15 mb-3" />
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="h-10 rounded-sm bg-cyan-300/15 border border-cyan-300/25" />
              <div className="h-10 rounded-sm bg-emerald-400/15 border border-emerald-400/25" />
              <div className="h-10 rounded-sm bg-amber-300/15 border border-amber-300/25" />
            </div>
            <div className="h-8 w-36 rounded-sm bg-amber-300 flex items-center justify-center font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-obsidian">
              Botão WhatsApp
            </div>
          </div>
        )}

        {index === 2 && (
          <ul className="space-y-2">
            {['Publicado e otimizado para buscas', 'Pronto para receber contatos no WhatsApp'].map((line) => (
              <li key={line} className="flex items-center gap-2.5 font-sans text-sm text-offwhite/90 font-light">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                {line}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="border-t border-white/10 bg-[#0d1420] px-5 py-4">
        <p className="font-sans text-sm text-offwhite/85">{item.deliverable}</p>
        <p className="mt-1 font-mono text-xs text-amber-300/90">{item.deadline}</p>
        <div className="mt-3.5 flex items-center gap-2" aria-hidden="true">
          {PROCESS_STEPS.map((s, i) => (
            <span key={s.step} className={`h-1 flex-1 rounded-full ${i <= index ? 'bg-cyan-300' : 'bg-white/15'}`} />
          ))}
        </div>
      </div>
    </article>
  );
};

const VALUE_INCLUDES = [
  {
    icon: Zap,
    title: 'Velocidade',
    description: 'Carregamento rápido em celulares e computadores.',
  },
  {
    icon: Smartphone,
    title: '100% Responsivo',
    description: 'Estrutura adaptada para qualquer tamanho de tela.',
  },
  {
    icon: Search,
    title: 'SEO Estruturado',
    description: 'Base técnica pronta para ser encontrada no Google.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança & Suporte',
    description: 'Certificado SSL e suporte pós-lançamento incluso.',
  },
];

const SHOW_TESTIMONIALS = false;

const SECTION_IDS = [
  'inicio',
  'construcao',
  'projetos',
  'servicos',
  'processo',
  'contato',
];

export const EditorialPortfolio: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [activeSection, setActiveSection] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Formulário de contato: e-mail automático via FormSubmit (sem abrir o app de e-mail)
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadMessage, setLeadMessage] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      if (!containerRef.current) return;

      // 1. MASTER SCROLLTRIGGER (scrub: 0.8) — sincroniza os 252 frames com o scroll total
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });

      // 2. PARALLAX CAMADA 1: BACKGROUND PROFUNDO
      gsap.to('.parallax-bg-layer', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      // 3. PARALLAX CAMADA 2: MIDGROUND / ESTÁTUA
      gsap.to('.parallax-mid-layer', {
        yPercent: -4,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      // 4. HERO DEPTH LAYER
      gsap.to('.hero-depth-layer', {
        yPercent: -16,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section-trigger',
          start: 'top+=320 top',
          end: 'bottom 35%',
          scrub: 0.6,
        },
      });

      // Revelação suave única (nunca reverte para opacity: 0 ao rolar ou recarregar)
      const sections = gsap.utils.toArray<HTMLElement>('.editorial-reveal');
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 28, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      const workCards = gsap.utils.toArray<HTMLElement>('.work-card');
      workCards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 24, opacity: 0.78 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            delay: (idx % 2) * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    }, containerRef);

    // Sincroniza seção ativa na navbar via IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SECTION_IDS.indexOf(entry.target.id);
            if (idx !== -1) setActiveSection(idx);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stepIndex ?? 0);
            setActiveStep(idx);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0.1 }
    );
    stepRefs.current.forEach((el) => { if (el) stepObserver.observe(el); });

    const rafRefresh = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafRefresh);
      observer.disconnect();
      stepObserver.disconnect();
      ctx.revert();
    };
  }, []);

  const handleNavigateSection = (index: number) => {
    const id = SECTION_IDS[index] ?? 'inicio';
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSendEmailForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (emailStatus === 'sending') return;
    setEmailStatus('sending');
    const nome = leadName.trim();
    const email = leadEmail.trim();
    const mensagem = leadMessage.trim();
    try {
      // 1) Rota própria: com RESEND_API_KEY envia o e-mail personalizado.
      // Sem chave (ou se o Resend falhar), ela responde { fallback: true }.
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ nome, email, mensagem }),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data && data.success === true) {
        setEmailStatus('sent');
        setLeadMessage('');
        return;
      }
      if (!data || data.fallback !== true) {
        throw new Error('Falha no envio');
      }
      // 2) Fallback: navegador direto ao FormSubmit (caminho que já entregava).
      const dataHora = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        dateStyle: 'full',
        timeStyle: 'short',
      }).format(new Date());
      const fallbackResponse = await fetch('https://formsubmit.co/ajax/gabriel.hneus@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          nome,
          email_de_contato: email,
          mensagem,
          origem: 'Formulário de contato do portfólio (gabriel-suenaga.vercel.app)',
          data_e_hora: dataHora,
          _subject: 'Mensagem do Portfolio',
          _replyto: email,
          _template: 'box',
          _captcha: 'false',
        }),
      });
      const fallbackData = await fallbackResponse.json().catch(() => null);
      if (!fallbackResponse.ok || (fallbackData && fallbackData.success === false)) {
        throw new Error('Falha no envio');
      }
      setEmailStatus('sent');
      setLeadMessage('');
    } catch {
      setEmailStatus('error');
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-obsidian text-offwhite overflow-x-clip"
    >
      {/* CAMADA 1 — BACKGROUND PROFUNDO */}
      <div className="parallax-bg-layer fixed inset-0 z-0 pointer-events-none overflow-hidden will-change-transform">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#070a12] to-[#04060b]" />

        <div
          className="absolute -top-[20%] -left-[10%] w-[80vw] h-[80vh] rounded-full blur-[140px] opacity-30 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 175, 55, 0.10) 0%, rgba(212, 175, 55, 0.02) 50%, transparent 80%)',
          }}
        />

        <div
          className="absolute top-[35%] -right-[15%] w-[75vw] h-[75vh] rounded-full blur-[150px] opacity-25 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 245, 212, 0.06) 0%, rgba(0, 245, 212, 0.01) 55%, transparent 80%)',
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="hidden md:flex absolute inset-x-0 top-[22%] justify-center select-none pointer-events-none">
          <span className="font-serif text-[13vw] leading-none tracking-[0.18em] uppercase text-white/[0.035] whitespace-nowrap">
            SUENAGA
          </span>
        </div>

        <div className="hidden sm:block absolute bottom-7 left-10 font-mono text-[10px] tracking-[0.28em] uppercase text-white/[0.08] select-none">
          DOURADINA, PR // LAT 23° 22&apos; S // LON 53° 17&apos; W
        </div>
      </div>

      {/* CAMADA 2 — ESTÁTUA O PENSADOR (252 FRAMES INTACTOS) */}
      <div className="parallax-mid-layer fixed inset-0 z-10 pointer-events-none overflow-hidden will-change-transform">
        <StatueSequenceCanvas progressRef={progressRef} />
      </div>

      <MouseSpotlight />
      <EditorialGridOverlay />

      <EditorialHeader
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />

      {/* CAMADA 3 — CONTEÚDO PRINCIPAL */}
      <main className="relative z-20 w-full px-4 sm:px-12 lg:px-20">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-16 sm:gap-28 lg:gap-32">
          {/* =========================================================
              HERO
              ========================================================= */}
          <section
            id="inicio"
            className="hero-section-trigger relative min-h-[100svh] flex flex-col justify-end pb-8 sm:pb-20 pt-24 sm:pt-28"
          >
            <div className="hero-depth-layer max-w-3xl will-change-transform relative">
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.16em] uppercase text-amber-300/95 block mb-2.5 sm:mb-3">
                GABRIEL SUENAGA • DESENVOLVEDOR FRONT-END &amp; SISTEMAS COM IA
              </span>

              <ScrollTypewriter
                as="h1"
                text="Construindo ideias que escalam."
                isHero
                cursorColor="gold"
                className="font-serif text-[clamp(2rem,5.5vw,4.75rem)] leading-[1.12] sm:leading-[1.06] tracking-[-0.02em] text-offwhite font-normal mb-4 sm:mb-5"
              />

              <p className="font-sans text-sm sm:text-lg leading-relaxed text-offwhite/85 font-light max-w-2xl border-l-2 border-amber-300/50 pl-3.5 sm:pl-4 mb-6 sm:mb-8">
                Crio sites, sistemas e automações com IA que trazem clientes para pequenos negócios
                — rápidos no celular, fáceis de usar e prontos para vender.
              </p>

              {/* 2 CTAs do Hero */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <a
                  href={PROFILE_DATA.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-sm bg-amber-300 hover:bg-amber-200 active:scale-[0.985] text-obsidian font-mono text-xs font-semibold tracking-[0.12em] uppercase transition-all w-full sm:w-auto min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Falar no WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href="#projetos"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigateSection(2);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-white/25 hover:border-amber-300/60 active:scale-[0.985] bg-black/40 text-offwhite font-mono text-xs tracking-[0.12em] uppercase transition-all w-full sm:w-auto min-h-[44px]"
                >
                  <span>Ver projetos</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Interactive Animated Scroll Cue (Encourages Scrolling on Mobile & Desktop) */}
            <button
              type="button"
              onClick={() => handleNavigateSection(1)}
              aria-label="Rolar para a seção A Construção"
              className="group mt-7 sm:mt-12 inline-flex items-center gap-3 self-start py-2 pr-3 focus:outline-none active:scale-[0.98] transition-transform"
            >
              <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-amber-300/50 bg-black/40 p-1">
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, 11, 0], opacity: [0.45, 1, 0.45] }}
                  transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-1.5 w-1.5 rounded-full bg-amber-300"
                />
              </span>
              <span className="flex flex-col items-start text-left">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-offwhite/90 group-hover:text-amber-300 transition-colors">
                  <span>Role para explorar</span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex text-amber-300"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </motion.span>
                </span>
                <span className="sm:hidden font-sans text-[11px] text-amber-300/80 font-light">
                  Deslize para acompanhar a animação
                </span>
              </span>
            </button>
          </section>

          {/* =========================================================
              01 // CONSTRUÇÃO — SOBRE & HISTÓRIA REAL
              ========================================================= */}
          <section
            id="construcao"
            className="relative py-16 sm:py-24 scroll-mt-20"
          >
            <div className="editorial-reveal max-w-5xl w-full space-y-8">
              <div>
                <span className="font-mono text-xs tracking-[0.18em] uppercase text-cyan-300/90 block mb-2">
                  01 // CONSTRUÇÃO
                </span>
                <ScrollTypewriter
                  as="h2"
                  text="A Construção."
                  cursorColor="mint"
                  className="font-serif text-[clamp(1.9rem,4.4vw,3.5rem)] leading-[1.12] text-offwhite font-normal"
                />
              </div>

              {/* Bloco de História */}
              <div className="p-6 sm:p-8 rounded-md border border-white/10 bg-black/50 backdrop-blur-[2px] grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 items-center">
                {/* Foto do Gabriel, maior e centralizada */}
                <figure className="mx-auto w-60 sm:w-72 md:w-full max-w-[300px] text-center">
                  <img
                    src="/gabriel-suenaga.svg"
                    alt="Gabriel Suenaga"
                    width={800}
                    height={800}
                    loading="lazy"
                    className="w-full aspect-square object-cover object-center rounded-md border border-amber-300/25 shadow-2xl shadow-black/60"
                  />
                  <figcaption className="mt-3 font-mono text-[11px] tracking-[0.18em] uppercase text-offwhite/70">
                    Gabriel Suenaga • Douradina, PR
                  </figcaption>
                </figure>
                {/* Texto Exato da História */}
                <div className="space-y-4">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-amber-300/90 block">
                    {PROFILE_DATA.role}
                  </span>
                  <p className="font-sans text-sm sm:text-base leading-relaxed text-offwhite/90 font-light">
                    {PROFILE_DATA.aboutHistory}
                  </p>
                </div>
              </div>

              {/* 3 Pilares */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.code}
                      className="p-5 rounded-md border border-white/10 bg-black/45 backdrop-blur-[2px] hover:border-white/25 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs tracking-[0.16em] text-muted">
                          [{pillar.code}]
                        </span>
                        <div
                          className={`w-8 h-8 rounded-full border flex items-center justify-center ${pillar.accent}`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl text-offwhite font-normal mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm leading-relaxed text-offwhite/75 font-light">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =========================================================
              02 // PROJETOS
              ========================================================= */}
          <section
            id="projetos"
            className="relative py-16 sm:py-24 scroll-mt-20"
          >
            <div className="editorial-reveal mb-8 max-w-2xl">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-amber-300/90 block mb-2">
                02 // PROJETOS
              </span>

              <ScrollTypewriter
                as="h2"
                text="Do código ao produto."
                cursorColor="gold"
                className="font-serif text-[clamp(1.9rem,4.4vw,3.5rem)] leading-[1.12] text-offwhite font-normal mb-3"
              />

              <p className="font-sans text-sm sm:text-base text-offwhite/80 font-light">
                Sistemas, sites e plataformas criadas para resolver problemas reais de negócio.
              </p>
            </div>

            <SelectedWorkShowcase />
          </section>

          {/* =========================================================
              03 // DIAGNÓSTICO & SERVIÇOS CONTRATÁVEIS
              ========================================================= */}
          <section
            id="servicos"
            className="relative py-16 sm:py-24 scroll-mt-20 space-y-16"
          >
            {/* Diagnóstico Digital */}
            <div className="editorial-reveal max-w-5xl w-full">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-red-400/90 block mb-2">
                03 // DIAGNÓSTICO &amp; SERVIÇOS
              </span>

              <ScrollTypewriter
                as="h2"
                text="Seu negócio precisa de um site se..."
                cursorColor="gold"
                className="font-serif text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.12] text-offwhite mb-8 font-normal"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                {PAIN_POINTS.map((pain) => (
                  <div
                    key={pain.code}
                    className="p-5 sm:p-6 rounded-md border border-red-500/20 bg-black/50 backdrop-blur-[2px] hover:border-red-400/40 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <XCircle className="w-5 h-5 text-red-400/90" aria-hidden="true" />
                      <span className="font-mono text-xs tracking-[0.16em] text-muted">
                        [{pain.code}]
                      </span>
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-offwhite/85 font-light">
                      {pain.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Serviços e Preços (sempre visível) */}
            <div className="editorial-reveal max-w-5xl w-full">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-3 border-b border-white/10">
                <div>
                  <span className="font-mono text-xs tracking-[0.16em] uppercase text-amber-300/90 block mb-1">
                    SERVIÇOS E PACOTES
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-offwhite font-normal">
                    Como posso ajudar o seu negócio
                  </h3>
                </div>
                <span className="font-mono text-xs text-muted">
                  Desenvolvedor Front-end &amp; Sistemas com IA
                </span>
              </div>

              <div className="mb-2 flex flex-wrap items-center gap-3 rounded-md border border-amber-300/40 bg-amber-300/[0.08] px-4 py-3">
                <span className="rounded-full bg-amber-300 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-obsidian">
                  50% OFF
                </span>
                <p className="font-sans text-sm text-amber-100">
                  Promoção de Natal válida até <strong>31 de janeiro</strong> — metade do preço nos três pacotes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch pt-4">
                {SERVICE_PACKAGES.map((pkg) => {
                  const isPremium = pkg.id === 'sistema-sob-medida';
                  const isMid = pkg.highlight && !isPremium;
                  return (
                  <div
                    key={pkg.id}
                    className={`relative p-6 rounded-md border flex flex-col justify-between gap-6 backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 ${
                      isPremium
                        ? 'border-amber-300/70 bg-gradient-to-b from-amber-300/[0.14] via-white/[0.06] to-black/40 shadow-[0_0_45px_rgba(252,211,77,0.18)] md:-translate-y-3 md:hover:-translate-y-4'
                        : isMid
                        ? 'border-white/25 bg-white/[0.05] hover:border-amber-300/50'
                        : 'border-white/15 bg-white/[0.035] hover:border-white/35'
                    }`}
                  >
                    {isPremium && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-300 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-obsidian shadow-lg shadow-amber-300/30">
                        Mais completo • Recomendado
                      </span>
                    )}
                    {isMid && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-black/80 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-offwhite/90">
                        Para empresas
                      </span>
                    )}
                    <div className="space-y-4">
                      <div>
                        <h4 className={`font-serif font-normal ${isPremium ? 'text-2xl text-white' : 'text-xl text-offwhite'}`}>
                          {pkg.name}
                        </h4>
                        <p className="mt-2 flex flex-wrap items-center gap-2">
                          {pkg.originalPrice && (
                            <span className="font-mono text-sm text-muted line-through decoration-red-400/80">
                              {pkg.originalPrice}
                            </span>
                          )}
                          <span className="rounded-full bg-amber-300 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-obsidian">
                            50% OFF
                          </span>
                        </p>
                        <p className={`font-mono mt-1 font-semibold ${isPremium ? 'text-xl text-amber-200' : 'text-base text-amber-300'}`}>
                          {pkg.price}
                        </p>
                        <p className="font-mono text-xs text-muted mt-0.5">
                          {pkg.deadline}
                        </p>
                      </div>

                      <p className={`font-sans text-sm font-light leading-relaxed ${isPremium ? 'text-offwhite/95' : 'text-offwhite/80'}`}>
                        {pkg.description}
                      </p>

                      <ul className={`space-y-2 pt-2 border-t ${isPremium ? 'border-amber-300/25' : 'border-white/10'}`}>
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-2 font-sans text-xs sm:text-sm font-light ${isPremium ? 'text-offwhite/95' : 'text-offwhite/80'}`}
                          >
                            <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPremium ? 'text-amber-300' : 'text-emerald-400'}`} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2">
                      {pkg.paymentUrl && (
                        <a
                          href={pkg.paymentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex flex-col items-center justify-center gap-0.5 px-4 py-3 rounded-sm font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors bg-amber-300 hover:bg-amber-200 text-obsidian ${
                            isPremium ? 'shadow-lg shadow-amber-300/30' : 'shadow-md shadow-amber-300/15'
                          }`}
                        >
                          <span>Pagar a entrada e começar</span>
                          {pkg.entryPrice && (
                            <span className="text-[10px] font-semibold normal-case tracking-normal opacity-80">
                              Entrada de {pkg.entryPrice} via Mercado Pago
                            </span>
                          )}
                        </a>
                      )}
                      <a
                        href={pkg.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                          isMid
                            ? 'border border-amber-300/50 hover:bg-amber-300/10 bg-white/[0.04] text-offwhite'
                            : 'border border-white/25 hover:border-amber-300/60 bg-white/[0.04] text-offwhite'
                        }`}
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Solicitar orçamento</span>
                      </a>
                    </div>
                  </div>
                  );
                })}
              </div>

              <p className="mt-4 font-sans text-xs sm:text-sm text-muted">
                Valores &quot;a partir de&quot;, com escopo fechado em briefing. Pagamento em 2x: 50%
                para começar e 50% na entrega, via Pix. Manutenção e suporte contínuo opcionais a
                partir de R$ 99/mês. Valores e prazos finais dependem do escopo — peça um orçamento
                sem compromisso.
              </p>
            </div>
          </section>

          {/* =========================================================
              04 // PROCESSO & PROVA SOCIAL
              ========================================================= */}
          <section
            id="processo"
            className="relative py-16 sm:py-24 scroll-mt-20 space-y-16"
          >
            <div className="editorial-reveal max-w-5xl w-full">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-cyan-300/90 block mb-2">
                04 // PROCESSO &amp; TRANSPARÊNCIA
              </span>

              <ScrollTypewriter
                as="h2"
                text="Como funciona o processo."
                cursorColor="mint"
                className="font-serif text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.12] text-offwhite mb-8 font-normal"
              />

              {/* Processo mobile (<lg): um card compacto por etapa, sem
                  duplicar slide e texto. Sem sticky, fluxo normal. */}
              <div className="relative isolate lg:hidden mb-12 rounded-md border border-white/10 bg-[#05070c] p-4 sm:p-6 shadow-2xl shadow-black/50">
                <div className="flex flex-col gap-5">
                  {PROCESS_STEPS.map((item, i) => (
                    <ProcessMobileCard key={item.step} index={i} />
                  ))}
                </div>
              </div>

              {/* Processo desktop (lg+): texto à esquerda, interface sticky à direita trocando com a rolagem */}
              <div className="relative isolate hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-14 mb-12 items-start rounded-md border border-white/10 bg-[#05070c] p-4 sm:p-6 lg:p-8 shadow-2xl shadow-black/50">
                {/* Interface fixa (sticky) */}
                <div className="lg:order-2 sticky top-[4.5rem] lg:top-28 self-start w-full z-30 bg-[#05070c] pb-3 lg:pb-0 shadow-[0_18px_30px_rgba(0,0,0,0.85)] lg:shadow-none">
                    <div className="relative rounded-md border border-cyan-300/25 bg-[#0a0f18] overflow-hidden shadow-2xl shadow-black/60">
                      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        <span key={activeStep} className="ml-3 font-mono text-[11px] tracking-[0.14em] uppercase text-muted transition-opacity duration-300 motion-reduce:transition-none">
                          {activeStep === 0 && 'briefing — escopo aprovado'}
                          {activeStep === 1 && 'construção — design & código'}
                          {activeStep === 2 && 'no ar — lançamento'}
                        </span>
                      </div>
                      <div className="relative h-[376px] sm:h-[340px] overflow-hidden">
                        {/* Estado 1: Briefing */}
                        <div className={`absolute inset-0 p-5 pb-10 sm:p-6 transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-none ${activeStep === 0 ? 'opacity-100 translate-y-0 visible delay-150' : 'opacity-0 translate-y-3 invisible pointer-events-none'}`}>
                          <ProcessSlideContent index={0} />
                        </div>
                        {/* Estado 2: Construção */}
                        <div className={`absolute inset-0 p-5 pb-10 sm:p-6 transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-none ${activeStep === 1 ? 'opacity-100 translate-y-0 visible delay-150' : 'opacity-0 translate-y-3 invisible pointer-events-none'}`}>
                          <ProcessSlideContent index={1} />
                        </div>
                        {/* Estado 3: Lançamento */}
                        <div className={`absolute inset-0 p-5 pb-10 sm:p-6 transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-none ${activeStep === 2 ? 'opacity-100 translate-y-0 visible delay-150' : 'opacity-0 translate-y-3 invisible pointer-events-none'}`}>
                          <ProcessSlideContent index={2} />
                        </div>
                      </div>
                      <div className="relative z-10 flex items-center gap-2 border-t border-white/10 bg-[#0a0f18] px-4 py-3.5">
                        {PROCESS_STEPS.map((s, i) => (
                          <span key={s.step} className={`h-1 flex-1 rounded-full transition-all duration-700 ease-out motion-reduce:transition-none ${i <= activeStep ? 'bg-cyan-300' : 'bg-white/15'}`} />
                        ))}
                        <span className="ml-2 font-mono text-[11px] text-muted">{activeStep + 1}/3</span>
                      </div>
                    </div>
                </div>

                {/* Textos que rolam à esquerda */}
                <div className="lg:order-1 flex flex-col gap-4 lg:gap-6">
                  {PROCESS_STEPS.map((item, i) => (
                    <div
                      key={item.step}
                      ref={(el) => { stepRefs.current[i] = el; }}
                      data-step-index={i}
                      className={`flex min-h-[68vh] sm:min-h-[56vh] lg:min-h-[72vh] flex-col justify-end pb-10 lg:justify-center lg:pb-8 rounded-md border px-5 pt-8 sm:px-7 transition-[opacity,transform,border-color,background-color] duration-700 ease-out motion-reduce:transition-none ${activeStep === i ? 'opacity-100 translate-y-0 border-cyan-300/35 bg-[#0d1420]' : 'opacity-50 translate-y-2 border-white/[0.06] bg-[#070b12]'}`}
                    >
                      <span className="font-mono text-xs tracking-[0.18em] text-cyan-300 block mb-3">
                        ETAPA {item.step}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-offwhite font-normal mb-3">
                        {item.title}
                      </h3>
                      <p className="font-sans text-sm sm:text-base leading-relaxed text-offwhite/80 font-light max-w-md">
                        {item.description}
                      </p>
                      <div className="mt-5 space-y-1">
                        <p className="font-sans text-sm text-offwhite/75">{item.deliverable}</p>
                        <p className="font-mono text-xs text-amber-300/90">{item.deadline}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diferenciais */}
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/10">
                <span className="font-mono text-xs tracking-[0.16em] uppercase text-amber-300 font-medium">
                  Diferenciais • O que está incluso
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {VALUE_INCLUDES.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.title}
                      className="p-5 rounded-md border border-white/10 bg-black/45 backdrop-blur-[2px]"
                    >
                      <Icon className="w-5 h-5 text-amber-300 mb-3" aria-hidden="true" />
                      <h4 className="font-serif text-base sm:text-lg text-offwhite font-normal mb-1.5">
                        {feat.title}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm leading-relaxed text-offwhite/75 font-light">
                        {feat.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Prova Social — O que dizem (oculta até existirem depoimentos reais) */}
            {SHOW_TESTIMONIALS && (
              <div className="editorial-reveal max-w-5xl w-full">
                <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-white/10">
                  <h3 className="font-serif text-2xl sm:text-3xl text-offwhite font-normal">
                    O que dizem
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    Depoimentos reais
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {TESTIMONIALS_DATA.map((item) => (
                    <div
                      key={item.id}
                      className="p-6 rounded-md border border-dashed border-white/20 bg-black/45 backdrop-blur-[2px] flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <Quote className="w-5 h-5 text-amber-300/70" aria-hidden="true" />
                        <p className="font-sans text-sm leading-relaxed text-offwhite/75 italic">
                          {item.quote}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-white/10">
                        <p className="font-mono text-xs text-amber-300/90">
                          {item.author}
                        </p>
                        <p className="font-sans text-xs text-muted mt-0.5">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* =========================================================
              05 // CONTATO & RODAPÉ (Sempre alcançável)
              ========================================================= */}
          <section
            id="contato"
            className="relative pt-16 pb-12 sm:pt-24 sm:pb-16 scroll-mt-20 space-y-12"
          >
            <div className="editorial-reveal max-w-5xl w-full border border-amber-300/30 bg-black/65 backdrop-blur-md rounded-md p-6 sm:p-10">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-amber-300/95 block mb-3">
                05 // CONTATO &amp; ORÇAMENTO
              </span>

              <ScrollTypewriter
                as="h2"
                text="Quer um site ou sistema sob medida para o seu negócio?"
                cursorColor="gold"
                className="font-serif text-[clamp(1.85rem,4vw,3.15rem)] leading-[1.12] text-offwhite mb-4 font-normal"
              />

              <p className="font-sans text-sm sm:text-base leading-relaxed text-offwhite/85 font-light mb-8 max-w-2xl">
                Envie sua mensagem por e-mail no formulário abaixo — ela cai direto na minha
                caixa de entrada, sem abrir nenhum aplicativo. Se preferir conversar agora, o
                WhatsApp continua logo depois do formulário.
              </p>

              {/* Primeira ação do contato: formulário de e-mail (envio automático) */}
              <form onSubmit={handleSendEmailForm} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                    >
                      Nome
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Seu nome"
                      className="w-full px-3.5 py-2.5 rounded-sm bg-obsidian/90 border border-white/15 focus:border-amber-300 focus:outline-none text-base sm:text-sm text-offwhite placeholder:text-muted/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                    >
                      Seu e-mail
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="voce@empresa.com.br"
                      className="w-full px-3.5 py-2.5 rounded-sm bg-obsidian/90 border border-white/15 focus:border-amber-300 focus:outline-none text-base sm:text-sm text-offwhite placeholder:text-muted/60"
                    />
                  </div>

                </div>

                <div>
                  <label
                    htmlFor="lead-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="lead-message"
                    rows={4}
                    required
                    value={leadMessage}
                    onChange={(e) => setLeadMessage(e.target.value)}
                    placeholder="Conte brevemente o que seu negócio precisa..."
                    className="w-full px-3.5 py-2.5 rounded-sm bg-obsidian/90 border border-white/15 focus:border-amber-300 focus:outline-none text-base sm:text-sm text-offwhite placeholder:text-muted/60"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={emailStatus === 'sending'}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-sm bg-amber-300 hover:bg-amber-200 disabled:opacity-60 disabled:cursor-wait text-obsidian font-mono text-xs font-semibold tracking-[0.12em] uppercase transition-colors w-full sm:w-auto min-h-[44px]"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{emailStatus === 'sending' ? 'Enviando...' : 'Enviar e-mail'}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>

                {emailStatus === 'sent' && (
                  <p role="status" className="font-sans text-sm text-emerald-300">
                    Mensagem enviada! Recebi seu e-mail e respondo em breve.
                  </p>
                )}
                {emailStatus === 'error' && (
                  <p role="alert" className="font-sans text-sm text-red-300">
                    Não consegui enviar agora. Tente de novo em instantes ou fale comigo pelo
                    WhatsApp logo abaixo.
                  </p>
                )}
              </form>

              {/* Opção seguinte: WhatsApp */}
              <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <p className="font-sans text-sm text-offwhite/80 font-light">
                  Prefere conversar agora?
                </p>
                <a
                  href={PROFILE_DATA.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-sm border border-white/20 hover:border-amber-300/60 text-offwhite font-mono text-xs tracking-[0.12em] uppercase transition-colors w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Falar no WhatsApp agora</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Rodapé — sem opacity-0 para estar sempre alcançável e visível */}
            <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-serif text-xl sm:text-2xl text-offwhite tracking-wider block">
                  GABRIEL SUENAGA
                </span>
                <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                  {PROFILE_DATA.role}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-xs tracking-[0.14em] uppercase text-muted">
                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub de Gabriel Suenaga"
                  className="inline-flex items-center gap-2 py-2 hover:text-offwhite transition-colors"
                >
                  <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE_DATA.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn de Gabriel Suenaga"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a66c2]/70 bg-[#0a66c2]/15 px-4 py-2 text-[13px] font-bold text-sky-200 shadow-[0_0_18px_rgba(10,102,194,0.25)] transition-colors hover:border-amber-300/70 hover:bg-[#0a66c2]/25 hover:text-white"
                >
                  <Linkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(
                    'Contato — Portfólio Gabriel Suenaga'
                  )}`}
                  aria-label="Enviar e-mail para Gabriel Suenaga"
                  className="inline-flex items-center gap-2 py-2 hover:text-offwhite transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </footer>
          </section>
        </div>
      </main>
    </div>
  );
};
