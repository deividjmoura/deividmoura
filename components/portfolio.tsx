"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { MagneticLink, Reveal, ScrollProgress, ScrollTicker } from "@/components/motion-ui";
import { NameDecoder } from "@/components/name-decoder";

const BelowFoldSections = dynamic(() => import("@/components/below-fold"), {
  ssr: true,
});

const navItems = [
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Cursos", href: "#cursos" },
  { label: "Serviços", href: "#servicos" },
];

const entrance: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const entranceItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-bar content-wrap mx-auto" aria-label="Navegação principal">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Deivid Moura, início">
          <span className="brand-name">
            <strong>DEIVID MOURA</strong>
            <small>VIBE CODER · DESENVOLVEDOR WEB</small>
          </span>
        </a>

        <div className="desktop-nav">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
          <a className="nav-contact" href="#contato">Contato <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Fechar navegação" : "Abrir navegação"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <m.div
            id="mobile-navigation"
            className="mobile-nav content-wrap mx-auto"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: "easeOut" }}
          >
            {navItems.map((item) => (
              <a href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
            <a href="#contato" onClick={closeMenu}>Contato<ArrowUpRight size={15} aria-hidden="true" /></a>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function ProjectEntry({
  name,
  kind,
  status,
  href,
  children,
  visual,
}: {
  name: string;
  kind: string;
  status: string;
  href: string;
  children: React.ReactNode;
  visual: "qr" | "marcou";
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerX, { stiffness: 180, damping: 22, mass: 0.2 });
  const rotateY = useSpring(pointerY, { stiffness: 180, damping: 22, mass: 0.2 });

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    pointerX.set(-y * 3.2);
    pointerY.set(x * 3.2);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <m.article
      className={`project-entry project-entry-${visual}`}
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="project-visual">
        <div className={`project-cover project-cover-${visual}`}>
          <div className="cover-label">
            <span>{name.toUpperCase()}</span>
            <span>{visual === "qr" ? "PLATAFORMA WEB" : "EM DESENVOLVIMENTO"}</span>
          </div>
          <div className={`project-logo-stage project-logo-stage-${visual}`}>
            {visual === "qr" ? (
              <Image
                className="project-logo project-logo-qr"
                src="/images/qradmin-mark.png"
                alt="Logo do QR Admin"
                width={503}
                height={380}
                quality={85}
                sizes="(max-width: 700px) 60vw, (max-width: 1100px) 28vw, 300px"
              />
            ) : (
              <Image
                className="project-logo project-logo-marcou"
                src="/images/marcou-logo.png"
                alt="Logo do Marcou"
                width={729}
                height={360}
                quality={85}
                sizes="(max-width: 700px) 72vw, (max-width: 1100px) 36vw, 380px"
              />
            )}
          </div>
          <div className="cover-foot">
            <span>{visual === "qr" ? "qradmin.up.railway.app" : "marcoou.netlify.app"}</span>
            <span>DEIVID MOURA</span>
          </div>
        </div>
      </div>

      <div className="project-entry-info">
        <div className="project-overline">
          <span>{kind}</span>
          <span className="project-state">{status}</span>
        </div>
        <h3>{name}</h3>
        <p>{children}</p>
        <MagneticLink className="text-action" href={href} target="_blank" rel="noopener noreferrer">
          {visual === "qr" ? "Abrir projeto" : "Acompanhar projeto"}
          <ArrowUpRight size={16} aria-hidden="true" />
        </MagneticLink>
      </div>
    </m.article>
  );
}

function ProjectsSection() {
  return (
    <section id="projetos" className="projects-section content-section">
      <div className="content-wrap mx-auto">
        <Reveal className="section-headline" distance={22}>
          <div>
            <h2>Projetos selecionados</h2>
            <p className="section-deck">QR Admin e Marcou em destaque, com trabalhos anteriores para Havan e C&amp;C logo abaixo.</p>
          </div>
        </Reveal>

        <div className="featured-projects">
          <ProjectEntry
            name="QR Admin"
            kind="PRODUTO WEB"
            status="NO AR"
            href="http://qradmin.up.railway.app/"
            visual="qr"
          >
            Painel web para organizar e acompanhar QR Codes. Acesse a versão publicada para conhecer o produto.
          </ProjectEntry>
          <ProjectEntry
            name="Marcou"
            kind="PROJETO WEB"
            status="EM DESENVOLVIMENTO"
            href="https://marcoou.netlify.app/"
            visual="marcou"
          >
            Em desenvolvimento. A página está publicada enquanto o projeto evolui.
          </ProjectEntry>
        </div>

        <Reveal className="previous-work" distance={20} delay={0.08}>
          <div className="previous-heading">
            <p className="section-index">TRABALHOS ANTERIORES</p>
            <p>Projetos que já fazem parte do percurso.</p>
          </div>
          <div className="previous-list">
            <div className="previous-row">
              <span className="previous-logo previous-logo-havan"><Image src="/images/havan.svg" alt="Havan" width={28} height={28} /></span>
              <span className="previous-copy"><strong>Vendas Online · Havan</strong><small>Gestão de pedidos e relatórios PDF</small></span>
              <span className="previous-actions">
                <a className="previous-link" href="https://vendas-online.vercel.app/" target="_blank" rel="noopener noreferrer">Demo <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a className="previous-link" href="https://github.com/deividjmoura/vendasonline" target="_blank" rel="noopener noreferrer" aria-label="Código-fonte de Vendas Online no GitHub">Código <ArrowUpRight size={15} aria-hidden="true" /></a>
              </span>
            </div>
            <div className="previous-row">
              <span className="previous-logo previous-logo-copia"><Image src="/images/copiaecia.png" alt="Copia & CIA" width={32} height={32} /></span>
              <span className="previous-copy"><strong>C&amp;C App · Copia &amp; CIA</strong><small>Aplicativo interno de vendas para equipes externas</small></span>
              <span className="previous-actions">
                <a className="previous-link" href="https://www.appsheet.com/start/dee5c288-0412-4a8c-b922-e37f0be0cb65" target="_blank" rel="noopener noreferrer">App <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a className="previous-link" href="https://github.com/deividjmoura/copia-app" target="_blank" rel="noopener noreferrer" aria-label="Código-fonte do C&amp;C App no GitHub">Código <ArrowUpRight size={15} aria-hidden="true" /></a>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HeroSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: portraitProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(portraitProgress, [0, 1], [24, -24]);
  const portraitRotate = useTransform(portraitProgress, [0, 1], [1.2, -1.2]);

  return (
    <section id="home" className="hero-section">
      <div className="content-wrap mx-auto hero-layout">
        <m.div
          className="hero-copy"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={entrance}
        >
          <m.p className="availability-line" variants={entranceItem}>
            <span className="availability-label">DISPONIBILIDADE</span>
            <span className="availability-divider" aria-hidden="true" />
            <strong>Disponível para freelas</strong>
          </m.p>
          <m.p className="hero-greeting" variants={entranceItem}>Olá, eu sou</m.p>
          <m.h1 variants={entranceItem}>
            <NameDecoder text="Deivid Moura" durationMs={1900} glitchIntensity={0.14} />
          </m.h1>
          <m.p className="hero-role" variants={entranceItem}>
            Vibe Coder que transforma ideias em produtos digitais.
          </m.p>
          <m.p className="hero-description" variants={entranceItem}>
            Desenvolvedor web. Gosto de entender o problema, construir a solução e cuidar do que acontece em cada tela.
          </m.p>
          <m.div className="hero-actions" variants={entranceItem}>
            <MagneticLink className="button button-primary" href="#projetos">Ver projetos <ArrowUpRight size={16} aria-hidden="true" /></MagneticLink>
            <MagneticLink className="button button-secondary" href="#contato" strength={0.045}>Falar sobre um projeto</MagneticLink>
          </m.div>
        </m.div>

        <m.div
          className="hero-portrait-wrap"
          ref={portraitRef}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <m.div
            className="portrait-parallax"
            style={reduceMotion ? undefined : { y: portraitY, rotateZ: portraitRotate }}
          >
            <div className="portrait-stage">
              <Image
                src="/images/deivid-moura-portrait-v2.webp"
                alt="Deivid Moura"
                width={1122}
                height={1402}
                priority
                quality={85}
                sizes="(max-width: 760px) 82vw, (max-width: 1100px) 42vw, 470px"
                className="portrait-image"
              />
            </div>
            <p className="portrait-caption"><span>DEIVID MOURA</span><span>DESENVOLVEDOR WEB</span></p>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <LazyMotion features={domAnimation}>
      <ScrollProgress />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Navigation />
      <main id="conteudo">
        <HeroSection />
        <ScrollTicker />
        <ProjectsSection />
        <BelowFoldSections />
      </main>
      <footer className="site-footer">
        <div className="content-wrap mx-auto footer-inner">
          <div className="footer-legal">
            <p className="footer-legal-name">© 2026 DEIVID DE JESUS DE MOURA</p>
            <p className="footer-legal-details">
              Microempreendedor Individual (MEI) <span aria-hidden="true">·</span> CNPJ 69.987.201/0001-20
            </p>
          </div>
        </div>
      </footer>
    </LazyMotion>
  );
}
