'use client';

import React from 'react';
import { ArrowUpRight, ExternalLink, Github, Instagram, MessageCircle, Code2 } from 'lucide-react';
import { PROFILE_DATA } from '@/data/portfolioData';

export interface ProjectCardData {
  id: string;
  title: string;
  tag: string;
  tagHighlight?: boolean;
  description: string;
  highlights?: string[];
  tags: string[];
  image: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  fallbackImage?: string;
  secondaryImage?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  secondaryKind?: 'instagram';
  demoUrl?: string;
  demoLabel?: string;
  demoAriaLabel?: string;
  repoUrl?: string;
  whatsappText: string;
  whatsappLabel: string;
}

const FEATURED_PROJECTS: ProjectCardData[] = [
  {
    id: 'petnexus',
    title: 'PetNexus',
    tag: 'SAAS • SOLUÇÃO COMPLETA PARA PET SHOPS',
    description:
      'Produto SaaS que eu construí do zero para pet shops pararem de perder cliente por desorganização: agenda visual, operação ao vivo, PDV e prontuário para a equipe, e um portal onde o tutor acompanha banho, consulta e vacinas em tempo real. Inclui página de vendas separada, com planos, checkout Pix/cartão e implantação assistida.',
    highlights: [
      'Portal do tutor + gestão do pet shop no mesmo sistema',
      'Página de vendas com planos e pagamento online',
      'Next.js, TypeScript, Supabase e Stripe',
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Stripe'],
    image: '/projects/petnexus.png',
    imageAlt: 'PetNexus — solução completa para pet shops',
    secondaryImage: '/projects/petnexusoferta.png',
    secondaryLabel: 'Página de vendas',
    secondaryUrl: 'https://petnexusoferta.vercel.app/#planos',
    demoUrl: 'https://petnexus.vercel.app/',
    demoLabel: 'Ver demo',
    whatsappText:
      'Olá, Gabriel! Vi o PetNexus no seu portfólio e quero um assim para meu negócio.',
    whatsappLabel: 'Quero um assim para meu negócio',
  },
  {
    id: 'brasa-burger',
    title: 'Brasa Burger',
    tag: 'DELIVERY • CARDÁPIO ONLINE COM PIXEL DA META, CASHBACK E COZINHA KDS',
    description:
      'Hamburgueria que recebe pedido por foto de cardápio no WhatsApp perde venda na demora, no erro e sem saber de onde veio o cliente. Criei um sistema completo de delivery: cardápio com cashback e oferta do dia, rastreamento de anúncios com Pixel da Meta mostrando de qual campanha veio cada pedido, cozinha KDS, entregadores, estoque com custo e margem, caixa do turno e relatórios por canal e origem.',
    highlights: [
      'Pixel da Meta: funil completo e origem de cada pedido',
      'Cashback, recuperação de carrinho e venda sugestiva',
      'KDS, PDV, entregadores, CMV e caixa do turno',
      'Projeto demonstrativo — empresa fictícia, dados de exemplo',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Brasa Burger — sistema de cardápio online para delivery',
    demoUrl: 'https://brasa-burger-demo-seven.vercel.app/',
    demoLabel: 'Ver demo',
    whatsappText:
      'Olá, Gabriel! Vi o sistema Brasa Burger no seu portfólio e quero um assim para meu negócio.',
    whatsappLabel: 'Quero um assim para meu negócio',
  },
  {
    id: 'vitta-odontologia',
    title: 'Vitta Odontologia',
    tag: 'CLÍNICA • SISTEMA DE AGENDAMENTO E GESTÃO ODONTOLÓGICA',
    description:
      'Clínica que agenda só por ligação e caderno perde paciente fora do horário comercial. Criei o site institucional com agendamento online em horários reais da agenda — e, por trás, o sistema da clínica: agenda por profissional e consultório, ficha do paciente, odontograma clicável ligado ao orçamento parcelado, financeiro e lembretes de retorno.',
    highlights: [
      'Agendamento online sem conflito de horário',
      'Odontograma de 32 dentes ligado ao plano de tratamento',
      'Projeto demonstrativo — empresa fictícia, dados de exemplo',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1629909614456-6b1c5c94cecc?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Vitta Odontologia — sistema de agendamento e gestão para clínica',
    demoUrl: 'https://vitta-odontologia-demo-ecru.vercel.app/',
    demoLabel: 'Ver demo',
    whatsappText:
      'Olá, Gabriel! Vi o sistema Vitta Odontologia no seu portfólio e quero um assim para meu negócio.',
    whatsappLabel: 'Quero um assim para meu negócio',
  },
  {
    id: 'navory',
    title: 'Navory',
    tag: 'BARBEARIA & SALÃO • SISTEMA DE AGENDAMENTO ONLINE',
    description:
      'Barbearia e salão que agenda só pelo WhatsApp e pelo caderno perde cliente fora do horário e vive com a agenda bagunçada. Em parceria de venda e implementação do Navory, eu configuro agenda, serviços e profissionais, treino a equipe e deixo o negócio recebendo agendamento online pela página própria, com confirmação e lembretes automáticos no WhatsApp.',
    highlights: [
      'Agendamento online com página própria do negócio',
      'Confirmação e lembretes automáticos no WhatsApp',
      'Clientes, serviços e financeiro em um só sistema',
      'Implementação e treinamento feitos por mim, teste grátis de 7 dias',
    ],
    tags: ['Agendamento online', 'WhatsApp', 'Financeiro'],
    image:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Navory — sistema de agendamento online para barbearia e salão',
    secondaryLabel: '@navorybarber',
    secondaryUrl: 'https://www.instagram.com/navorybarber/',
    secondaryKind: 'instagram',
    demoUrl: 'https://navory.cloud/',
    demoLabel: 'Conhecer o Navory',
    demoAriaLabel: 'Conhecer o Navory, sistema de agendamento para barbearia e salão',
    whatsappText:
      'Olá, Gabriel! Tenho uma barbearia/salão, vi o Navory no seu portfólio e quero conhecer com a sua implementação.',
    whatsappLabel: 'Quero um assim para meu negócio',
  },
];

const buildWhatsAppLink = (message: string) =>
  `${PROFILE_DATA.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;

export const SelectedWorkShowcase: React.FC = () => {
  return (
    <div id="projetos-grid" className="w-full space-y-6">
      {/* Compact Header Row */}
      <div className="work-header-row flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.18em] uppercase text-offwhite font-medium">
            Projetos em Destaque
          </span>
          <span className="hidden sm:block w-12 h-[1px] bg-white/20" />
        </div>

        <a
          href={PROFILE_DATA.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] uppercase text-muted hover:text-amber-200 transition-colors w-fit"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Responsive Project Cards Grid (1 col mobile -> 2 cols desktop for better reading & CTAs) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {FEATURED_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="work-card group relative min-w-0 flex flex-col justify-between border border-white/10 hover:border-amber-300/50 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)] focus-within:border-amber-300/70 focus-within:ring-2 focus-within:ring-amber-300/60 transition-all duration-300 rounded-md overflow-hidden bg-black/50 backdrop-blur-[2px] cursor-pointer"
          >
            {/* Top Real Project Thumbnail */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-obsidian">
              <img
                src={project.image}
                alt={project.imageAlt || `Preview do projeto ${project.title}`}
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (project.fallbackImage && !target.dataset.fallbackApplied) {
                    target.dataset.fallbackApplied = 'true';
                    target.src = project.fallbackImage;
                  }
                }}
                className={
                  project.imageFit === 'contain'
                    ? 'aspect-video w-full object-contain object-center'
                    : 'aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                }
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15 opacity-55 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

              {project.tagHighlight && (
                <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-sm border border-amber-300/40 bg-black/80 backdrop-blur-md font-mono text-[10px] tracking-[0.14em] uppercase text-amber-300">
                  Em desenvolvimento
                </div>
              )}

              {/* Integrated Sales Page Secondary Preview for PetNexus */}
              {project.secondaryImage &&
                (project.secondaryUrl ? (
                  <a
                    href={project.secondaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} — ${project.secondaryLabel || 'Página de vendas'}`}
                    className="absolute bottom-3 right-3 z-20 flex items-center gap-2 px-2 py-1 rounded-sm bg-black/80 hover:bg-black/95 border border-white/15 hover:border-amber-300/50 backdrop-blur-md transition-colors"
                  >
                    <img
                      src={project.secondaryImage}
                      alt={`${project.title} — ${project.secondaryLabel || 'Página de vendas'}`}
                      loading="lazy"
                      className="w-8 h-5 object-cover rounded-[2px] border border-white/10"
                    />
                    <span className="font-mono text-[10px] tracking-wider text-offwhite/90">
                      {project.secondaryLabel}
                    </span>
                  </a>
                ) : (
                  <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 px-2 py-1 rounded-sm bg-black/80 border border-white/15 backdrop-blur-md">
                    <img
                      src={project.secondaryImage}
                      alt={`${project.title} - ${project.secondaryLabel}`}
                      loading="lazy"
                      className="w-8 h-5 object-cover rounded-[2px] border border-white/10"
                    />
                    <span className="font-mono text-[10px] tracking-wider text-offwhite/90">
                      {project.secondaryLabel}
                    </span>
                  </div>
                ))}
            </div>

            {/* Card Content */}
            <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 gap-4">
              <div>
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-amber-300/90 block mb-1.5">
                  {project.tag}
                </span>

                <h3 className="font-serif text-xl sm:text-2xl text-offwhite font-normal tracking-tight">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={project.demoAriaLabel || `Ver demo de ${project.title}`}
                      className="after:absolute after:inset-0 after:z-[1] focus:outline-none group-hover:text-amber-100 transition-colors"
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                <p className="mt-2.5 font-sans text-sm text-offwhite/80 leading-relaxed font-light">
                  {project.description}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-sans text-xs text-offwhite/75 leading-relaxed font-light"
                      >
                        <span
                          className="mt-1.5 h-1 w-1 rounded-full bg-amber-300/80 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Tech Stack Tags */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-sm bg-white/[0.04] border border-white/10 font-mono text-[11px] text-offwhite/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5 pointer-events-none">
                <div className="flex flex-wrap items-center gap-2">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-10 pointer-events-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-white/15 hover:border-white/35 active:scale-[0.98] bg-white/[0.03] font-mono text-[11px] text-offwhite transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{project.demoLabel || 'Ver demo'}</span>
                    </a>
                  )}
                  {project.secondaryUrl &&
                    (project.secondaryKind === 'instagram' ? (
                      <a
                        href={project.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Instagram de ${project.title}: ${project.secondaryLabel || ''}`}
                        className="group/instagram relative z-10 pointer-events-auto inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full border border-white/15 hover:border-pink-400/60 active:scale-[0.98] bg-white/[0.03] hover:bg-gradient-to-r hover:from-amber-500/15 hover:via-pink-500/15 hover:to-purple-500/15 hover:shadow-[0_0_18px_rgba(236,72,153,0.25)] font-mono text-[11px] text-offwhite transition-all"
                      >
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 text-white shadow-sm transition-transform duration-300 group-hover/instagram:scale-110 group-hover/instagram:-rotate-6">
                          <Instagram className="w-3.5 h-3.5" strokeWidth={2.2} />
                        </span>
                        <span>{project.secondaryLabel}</span>
                      </a>
                    ) : (
                      <a
                        href={project.secondaryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="relative z-10 pointer-events-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-white/15 hover:border-white/35 active:scale-[0.98] bg-white/[0.03] font-mono text-[11px] text-offwhite transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{project.secondaryLabel || 'Página de vendas'}</span>
                      </a>
                    ))}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-10 pointer-events-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-white/15 hover:border-white/35 active:scale-[0.98] bg-white/[0.03] font-mono text-[11px] text-offwhite/85 transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Repositório</span>
                    </a>
                  )}
                </div>

                <a
                  href={buildWhatsAppLink(project.whatsappText)}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 pointer-events-auto inline-flex items-center justify-center gap-2 px-3.5 py-2.5 sm:py-2 rounded-sm bg-amber-300 hover:bg-amber-200 active:scale-[0.985] text-obsidian font-mono text-[11px] font-semibold transition-all w-full sm:w-auto"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{project.whatsappLabel}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Estudo de Caso Curto — Projeto Base */}
      <div className="p-5 rounded-md border border-white/10 bg-black/45 backdrop-blur-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-300/90">
            <Code2 className="w-3.5 h-3.5" />
            <span>ESTUDO DE CASO • JORNAL LOCAL • SÃO PAULO</span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl text-offwhite font-normal">
            Projeto Base
          </h3>
          <p className="font-sans text-xs sm:text-sm text-offwhite/75 leading-relaxed font-light max-w-2xl">
            Jornal local de São Paulo em WordPress com Elementor. Eu manipulava e organizava os
            dados de mídia e o conteúdo editorial — matérias, imagens e páginas — mantendo o site
            atualizado, responsivo e fácil de ler no celular.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {['WordPress', 'Elementor', 'Conteúdo Editorial', 'Mídia'].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-sm bg-white/[0.04] border border-white/10 font-mono text-[11px] text-offwhite/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
