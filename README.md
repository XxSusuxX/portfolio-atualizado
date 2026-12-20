# Portfólio — Gabriel Suenaga

Portfólio pessoal desenvolvido com **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP (ScrollTrigger)** e **Framer Motion**, com estética editorial escura e animação interativa em `<canvas>` de 252 frames sincronizada com a rolagem.

🌐 **Produção:** [gabriel-suenaga.vercel.app](https://gabriel-suenaga.vercel.app/)

---

## ✨ Destaques

- **Animação de Scroll em 252 Frames (`StatueSequenceCanvas`)**: pré-carregamento progressivo em 3 camadas com decodificação GPU (`img.decode()`), enquadramento responsivo para mobile e desktop, e sincronização contínua via `GSAP ScrollTrigger`.
- **Navegação & Progresso Contínuo (`EditorialHeader`)**: barra de progresso fixa no topo, indicador de capítulo ativo e drawer fullscreen acessível em mobile e desktop.
- **Seção de Projetos (`SelectedWorkShowcase`)**:
  - **PetNexus** — `SAAS • SOLUÇÃO COMPLETA PARA PET SHOPS`
  - **Granja Suenaga** — `Agrotech • Sistema sob medida`
  - **Douradina MultiServiços** — `Plataforma local • Douradina e região`
  - **RSAM B2B** — `B2B MARKETPLACE • EM DESENVOLVIMENTO`
  - **Projeto Base** — `ESTUDO DE CASO • JORNAL LOCAL • SÃO PAULO`
- **Serviços, Processo & Contato**: pacotes com valores e prazos transparentes, etapas do processo e formulário integrado com envio direto via WhatsApp ou e-mail.

---

## 🛠️ Stack

- **Framework:** Next.js 14 (`App Router`)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS
- **Animações:** GSAP (`ScrollTrigger`) & Framer Motion
- **Ícones:** Lucide React

---

## 📁 Estrutura Principal

```text
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── editorial/
│       ├── EditorialGridOverlay.tsx
│       ├── EditorialHeader.tsx
│       ├── EditorialPortfolio.tsx
│       ├── MouseSpotlight.tsx
│       ├── ScrollTypewriter.tsx
│       ├── SelectedWorkShowcase.tsx
│       └── StatueSequenceCanvas.tsx
├── data/
│   └── portfolioData.ts
└── public/
    ├── projects/
    └── statue/
```

---

## 🚀 Rodando Localmente

```bash
# Instalar dependências
npm install

# Ambiente de desenvolvimento
npm run dev

# Build de produção
npm run build
npm run start
```

---

## 📬 Contato

- **WhatsApp:** [(44) 99828-9752](https://wa.me/5544998289752)
- **E-mail:** gabriel.hneus@gmail.com
- **GitHub:** [github.com/xxsusuxx](https://github.com/xxsusuxx)
- **LinkedIn:** [linkedin.com/in/gabriel-suenaga](https://www.linkedin.com/in/gabriel-suenaga)
