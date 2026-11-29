"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Instagram, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion-ui";
import certificateData from "@/data/certificates.json";

type CertificateAsset = { id: string; src: string };
const certificateArchive = certificateData as CertificateAsset[];
const certificateById = new Map(certificateArchive.map((certificate) => [certificate.id, certificate]));

const featuredCourses = [
  { id: "25", title: "Next.js", detail: "Programming Hub · 2022" },
  { id: "11", title: "JavaScript", detail: "Programming Hub · 2022" },
  { id: "09", title: "HTML", detail: "Programming Hub · 2022" },
  { id: "06", title: "CSS", detail: "Programming Hub · 2022" },
  { id: "13", title: "Node.js", detail: "Programming Hub · 2022" },
  { id: "07", title: "Flutter", detail: "Programming Hub · 2022" },
  { id: "12", title: "Machine Learning", detail: "Programming Hub · 2022" },
  { id: "05", title: "Google Analytics para iniciantes", detail: "Google Analytics Academy" },
].flatMap((course) => {
  const asset = certificateById.get(course.id);
  return asset ? [{ ...course, src: asset.src }] : [];
});

const services = [
  {
    title: "Sites e interfaces web",
    description: "Páginas responsivas, com conteúdo organizado e caminhos claros para a ação principal.",
  },
  {
    title: "Sistemas e painéis",
    description: "Aplicações para acompanhar dados, pedidos ou rotinas de trabalho em uma interface própria.",
  },
  {
    title: "Aplicativos e automações",
    description: "Ferramentas internas e fluxos digitais para reduzir tarefas repetitivas e dar mais clareza ao processo.",
  },
];

const contacts = [
  { label: "E-mail", value: "dejesusdemouradeivid@gmail.com", href: "mailto:dejesusdemouradeivid@gmail.com", icon: Mail },
  { label: "WhatsApp", value: "+55 47 99616-2721", href: "https://wa.me/5547996162721", external: true, icon: MessageCircle },
  { label: "LinkedIn", value: "Deivid de Jesus de Moura", href: "https://www.linkedin.com/in/deivid-de-jesus-de-moura-26328a232/", external: true, icon: Linkedin },
  { label: "GitHub", value: "github.com/deividjmoura", href: "https://github.com/deividjmoura", external: true, icon: Github },
  { label: "Instagram", value: "@falantebaixinho", href: "https://www.instagram.com/falantebaixinho", external: true, icon: Instagram },
  { label: "Telegram", value: "@deividjmoura", href: "https://t.me/deividjmoura", external: true, icon: Send },
];

function AboutSection() {
  return (
    <section id="sobre" className="content-section about-section">
      <Reveal className="content-wrap section-layout">
        <div className="section-main">
          <h2>Minha relação com tecnologia começou cedo.</h2>
          <div className="about-columns">
            <div className="about-copy">
              <p>
                Desde criança mexo com tecnologia. Comecei criando blogs e pequenos sites por diversão; hoje trabalho como desenvolvedor freelancer, transformando ideias em ferramentas e experiências web.
              </p>
              <p>
                Gosto de entender o problema antes de escolher a solução — e de cuidar tanto do fluxo quanto da interface que a pessoa vai usar.
              </p>
            </div>
            <div className="stack-block">
              <h3>Stack principal</h3>
              <p>React <span>·</span> Next.js <span>·</span> TypeScript <span>·</span> Tailwind CSS <span>·</span> Node.js <span>·</span> AppSheet</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function CoursesSection() {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const track = carouselRef.current;
    if (!track) return;

    const updateControls = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      setCanScrollBack(track.scrollLeft > 2);
      setCanScrollForward(maxScroll - track.scrollLeft > 2);
    };

    updateControls();
    track.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    return () => {
      track.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
    };
  }, []);

  const scrollCertificates = (direction: -1 | 1) => {
    const track = carouselRef.current;
    const firstSlide = track?.querySelector<HTMLElement>(".certificate-slide");
    if (!track || !firstSlide) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).gap) || 16;
    track.scrollBy({
      left: direction * (firstSlide.offsetWidth + gap),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="cursos" className="content-section courses-section">
      <Reveal className="content-wrap section-layout">
        <div className="section-main">
          <div className="courses-heading">
            <div>
              <h2>Cursos e certificados</h2>
              <p className="section-deck">
                O acervo tem {certificateArchive.length} certificados. Estes cursos aparecem entre os estudos ligados ao meu trabalho; cada imagem abre o documento.
              </p>
            </div>
            <span className="certificate-total"><strong>{certificateArchive.length}</strong><small>arquivos<br />no acervo</small></span>
          </div>

          <div className="course-carousel" role="region" aria-roledescription="carrossel" aria-label="Certificados em destaque">
            <div className="course-carousel-toolbar">
              <p className="course-carousel-label">DESTAQUES <span>/</span> {String(featuredCourses.length).padStart(2, "0")} CERTIFICADOS</p>
              <div className="course-carousel-controls" aria-label="Controles do carrossel">
                <button
                  type="button"
                  className="carousel-control"
                  aria-label="Ver certificados anteriores"
                  aria-controls="featured-certificates-carousel"
                  disabled={!canScrollBack}
                  onClick={() => scrollCertificates(-1)}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="carousel-control"
                  aria-label="Ver próximos certificados"
                  aria-controls="featured-certificates-carousel"
                  disabled={!canScrollForward}
                  onClick={() => scrollCertificates(1)}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="certificate-carousel-track" id="featured-certificates-carousel" ref={carouselRef} tabIndex={0} aria-label="Lista rolável de certificados">
              {featuredCourses.map((course, index) => (
                <article
                  className="certificate-slide"
                  key={course.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} de ${featuredCourses.length}: ${course.title}`}
                >
                  <a
                    className="certificate-card"
                    href={course.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir certificado de ${course.title} em nova guia`}
                  >
                    <span className="certificate-slide-image">
                      <Image
                        src={course.src}
                        alt=""
                        width={420}
                        height={280}
                        quality={75}
                        sizes="(max-width: 700px) 78vw, (max-width: 1100px) 34vw, 310px"
                      />
                    </span>
                    <span className="certificate-slide-copy">
                      <span className="course-number">{course.id}</span>
                      <span className="course-copy">
                        <strong>{course.title}</strong>
                        <small>{course.detail}</small>
                      </span>
                      <ArrowUpRight className="course-open" size={16} aria-hidden="true" />
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="archive-toggle"
            aria-expanded={archiveOpen}
            onClick={() => setArchiveOpen((open) => !open)}
          >
            <span>{archiveOpen ? "Fechar arquivo completo" : `Ver os ${certificateArchive.length} certificados`}</span>
            <span className="archive-toggle-side">{archiveOpen ? "RECOLHER" : "ABRIR ARQUIVO"}<span aria-hidden="true">{archiveOpen ? "−" : "+"}</span></span>
          </button>

          {archiveOpen && (
            <div className="certificate-archive" aria-label="Arquivo completo de certificados">
              {certificateArchive.map(({ id, src }) => (
                <a
                  className="archive-item"
                  href={src}
                  key={id}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir certificado do arquivo ${id} em nova guia`}
                >
                  <span className="archive-thumbnail">
                    <Image src={src} alt={`Certificado original ${id}`} fill sizes="(max-width: 600px) 44vw, (max-width: 1000px) 22vw, 150px" />
                  </span>
                  <span className="archive-number">ARQUIVO {id}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="servicos" className="content-section services-section">
      <Reveal className="content-wrap section-layout">
        <div className="section-main">
          <h2>Como posso ajudar</h2>
          <ul className="service-list">
            {services.map((service) => (
              <li className="service-row" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contato" className="content-section contact-section">
      <Reveal className="content-wrap section-layout">
        <div className="section-main">
          <h2>Vamos construir<br />algo juntos?</h2>
          <p className="contact-intro">Se você tem uma ideia ou precisa de uma solução web, me conte um pouco sobre ela.</p>
          <div className="contact-list" role="group" aria-label="Canais de contato">
            {contacts.map(({ label, value, href, external, icon: Icon }) => (
              <a
                className="contact-icon"
                href={href}
                key={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={`${label}: ${value}`}
              >
                <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function BelowFoldSections() {
  return (
    <>
      <AboutSection />
      <CoursesSection />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
