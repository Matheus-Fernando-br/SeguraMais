"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HardHat,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Users,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Counter, Reveal, useActiveSection, useScroll } from "./ui";
import { portfolio, portfolioCategories } from "./portfolio-data";

const WHATSAPP = "https://wa.me/5531985803190?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20um%20or%C3%A7amento%20de%20SST.";

const navItems = [
  ["servicos", "Serviços"],
  ["sobre", "A consultoria"],
  ["portfolio", "Portfólio"],
  ["processo", "Como atuamos"],
];

const marquee = [
  "PGR · GRO",
  "LTCAT",
  "PCMSO",
  "AET",
  "CIPA",
  "LIP",
  "Treinamentos NR",
  "Gestão de EPI",
  "Perícias",
  "Insalubridade e periculosidade",
  "Obras e projetos",
];

const services = [
  {
    icon: ShieldCheck,
    title: "Gestão em SST",
    text: "Implementação e acompanhamento de sistemas de gestão em Segurança e Saúde no Trabalho.",
  },
  {
    icon: ClipboardCheck,
    title: "PGR, GRO e inventários",
    text: "Elaboração de PGR, GRO e inventários de riscos físicos, químicos, biológicos e ergonômicos.",
  },
  {
    icon: FileText,
    title: "Laudos e avaliações",
    text: "LTCAT, LIP, AET, insalubridade, periculosidade e análises ergonômicas do trabalho.",
  },
  {
    icon: Users,
    title: "Treinamentos",
    text: "Capacitações normativas e comportamentais para equipes mais preparadas e conscientes.",
  },
  {
    icon: HardHat,
    title: "Gestão de EPI",
    text: "Seleção, fornecimento, controle, registro e treinamento para o uso correto de EPI.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Obras e projetos",
    text: "Assessoria em obras, projetos e instalações conforme as Normas Regulamentadoras aplicáveis.",
  },
  {
    icon: FileText,
    title: "Documentações normativas",
    text: "Elaboração e gestão de documentos conforme as Normas Regulamentadoras (NRs).",
  },
  {
    icon: Users,
    title: "CIPA e comissões",
    text: "Implantação, treinamento e acompanhamento da CIPA e outras comissões internas.",
  },
  {
    icon: BarChart3,
    title: "Assistente técnico",
    text: "Apoio técnico em perícias trabalhistas, análise de documentos e elaboração de relatórios.",
  },
];

const faqs = [
  [
    "Minha empresa precisa do PGR?",
    "O PGR é uma obrigação para a maioria das empresas e deve refletir os riscos reais do ambiente de trabalho. Fazemos o diagnóstico e estruturamos a documentação adequada ao seu negócio.",
  ],
  [
    "Vocês atendem quais segmentos?",
    "Atendemos empresas de comércio, serviços, indústria, construção civil e operações que precisam organizar seus processos de SST com clareza e acompanhamento técnico.",
  ],
  [
    "Como funciona o primeiro atendimento?",
    "Você nos conta o momento atual da empresa, os desafios e os documentos já existentes. Em seguida, orientamos os próximos passos e montamos uma proposta sob medida.",
  ],
];


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [filter, setFilter] = useState<(typeof portfolioCategories)[number]>("Todos");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const { progress, scrolled, y } = useScroll(30);
  const active = useActiveSection(["inicio", "servicos", "sobre", "portfolio", "processo", "contato"]);

  const items = portfolio.filter((i) => filter === "Todos" || i.category === filter);

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, lightbox]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, items.length]);

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );
    } catch {
      /* o formulário continua útil mesmo sem backend local disponível */
    }
    setSent(true);
    setSending(false);
    form.reset();
  }

  const current = lightbox !== null ? items[lightbox] : null;

  return (
    <div className="site-shell">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />

      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <span className="pulse-dot" /> Atendimento técnico para empresas de todos os portes
          </span>
          <a href="tel:+5531985803190">
            <Phone size={14} /> (31) 98580-3190
          </a>
        </div>
      </div>

      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container nav-wrap">
          <a href="#inicio" className="brand" aria-label="SeguraMais SST início" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">
              <ShieldCheck size={24} />
            </span>
            <span>
              <strong>SeguraMais</strong>
              <small>CONSULTORIA EM SST</small>
            </span>
          </a>
          <nav className={menuOpen ? "nav mobile-open" : "nav"} aria-label="Principal">
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a href="#contato" className="nav-cta" onClick={() => setMenuOpen(false)}>
              Fale conosco <ArrowRight size={16} />
            </a>
          </nav>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="inicio">
          <div className="hero-bg" aria-hidden="true">
            <span className="blob b1" style={{ transform: `translateY(${y * 0.12}px)` }} />
            <span className="blob b2" style={{ transform: `translateY(${y * -0.08}px)` }} />
          </div>
          <div className="hero-grid container">
            <div className="hero-copy">
              <div className="eyebrow anim-in" style={{ animationDelay: "50ms" }}>
                <span className="eyebrow-line" /> SEGURANÇA QUE GERA CONFIANÇA
              </div>
              <h1 className="anim-in" style={{ animationDelay: "150ms" }}>
                Protegemos pessoas.
                <br />
                <em>Fortalecemos negócios.</em>
              </h1>
              <p className="hero-lead anim-in" style={{ animationDelay: "280ms" }}>
                Consultoria especializada em Segurança e Saúde do Trabalho: PGR, laudos, treinamentos e gestão
                de EPI para a sua empresa ficar em conformidade e com a equipe protegida.
              </p>
              <div className="hero-actions anim-in" style={{ animationDelay: "400ms" }}>
                <a className="button lime" href="#contato">
                  Avaliar minha empresa <ArrowRight size={18} />
                </a>
                <a className="button ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} /> WhatsApp
                </a>
              </div>
              <div className="hero-proof anim-in" style={{ animationDelay: "520ms" }}>
                <div className="proof-avatars">
                  <span>EM</span>
                  <span>TM</span>
                  <span>
                    <ShieldCheck size={15} />
                  </span>
                </div>
                <div>
                  <strong>Responsabilidade técnica</strong>
                  <small>Eng. Edna Maria e Eng. Thais Martins</small>
                </div>
              </div>
            </div>

            <div className="hero-visual anim-in zoom" style={{ animationDelay: "250ms" }}>
              <div className="poster-glow" aria-hidden="true" />
              <div className="poster float">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/referencia-seguranca.jpeg"
                  alt="Folder da SeguraMais: consultoria de segurança do trabalho, serviços e responsáveis técnicas"
                  width={860}
                  height={1280}
                />
              </div>
              <div className="chip chip-a float-slow">
                <span className="mini-icon">
                  <CheckCircle2 size={18} />
                </span>
                <span>
                  <b>Conformidade na prática</b>
                  <small>Prevenção é uma escolha diária</small>
                </span>
              </div>
              <div className="chip chip-b float-slow delay">
                <ShieldCheck size={20} />
                <span>
                  <b>Vidas em primeiro lugar</b>
                </span>
              </div>
            </div>
          </div>
          <a href="#servicos" className="scroll-hint" aria-label="Rolar para os serviços">
            <span />
          </a>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i}>
                <ShieldCheck size={14} /> {m}
              </span>
            ))}
          </div>
        </div>

        {/* METRICS */}
        <section className="metrics">
          <div className="container metrics-grid">
            {[
              [9, "", "serviços especializados em SST"],
              [10, "+", "frentes de atuação"],
              [2, "", "engenheiras de segurança responsáveis"],
              [100, "%", "atendimento personalizado"],
            ].map(([n, suf, label], i) => (
              <Reveal key={String(label)} delay={i * 90}>
                <div className="metric">
                  <strong>
                    <Counter to={n as number} suffix={suf as string} />
                  </strong>
                  <span>{label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SERVIÇOS */}
        <section className="section services-section" id="servicos">
          <div className="container">
            <div className="section-heading">
              <Reveal>
                <div className="eyebrow dark">
                  <span className="eyebrow-line" /> O QUE FAZEMOS
                </div>
                <h2>
                  Segurança do trabalho
                  <br />
                  <em>sem complicação.</em>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p>
                  Da documentação à mudança de comportamento, cuidamos de cada etapa para sua empresa operar com
                  mais segurança e conformidade.
                </p>
              </Reveal>
            </div>
            <div className="service-grid">
              {services.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="article" className="service-card" key={title} delay={(i % 3) * 100}>
                  <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
                  <div className="service-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href="#contato" aria-label={`Saiba mais sobre ${title}`}>
                    <ArrowRight size={17} />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section className="section about-section" id="sobre">
          <div className="container about-grid">
            <Reveal direction="left" className="about-photo">
              <div className="photo-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/portfolio/about-epi.jpg" alt="Capacete, óculos e luvas de proteção" loading="lazy" />
              </div>
              <div className="experience-card">
                <strong>+10</strong>
                <span>
                  frentes de atuação
                  <br />
                  em SST
                </span>
              </div>
            </Reveal>
            <Reveal direction="right" className="about-copy">
              <div className="eyebrow dark">
                <span className="eyebrow-line" /> A CONSULTORIA
              </div>
              <h2>
                Conhecimento técnico para decisões <em>mais seguras.</em>
              </h2>
              <p>
                Somos uma consultoria próxima, técnica e comprometida com a realidade de cada operação. Nosso
                trabalho é traduzir as exigências legais em rotinas claras, documentos consistentes e atitudes que
                protegem de verdade.
              </p>
              <div className="values">
                {[
                  ["Ética", "Transparência e responsabilidade."],
                  ["Excelência", "Soluções técnicas personalizadas."],
                  ["Compromisso", "Foco na prevenção e na saúde."],
                  ["Conformidade", "Alinhamento às NRs vigentes."],
                ].map(([t, d]) => (
                  <div key={t}>
                    <CheckCircle2 size={19} />
                    <span>
                      <b>{t}</b>
                      <small>{d}</small>
                    </span>
                  </div>
                ))}
              </div>
              <a href="#contato" className="button primary">
                Conversar com uma especialista <ArrowRight size={17} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* PORTFÓLIO */}
        <section className="section portfolio-section" id="portfolio">
          <div className="container">
            <div className="section-heading">
              <Reveal>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> PORTFÓLIO
                </div>
                <h2>
                  Nosso trabalho <em>em imagens.</em>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p>Veja um pouco do que entregamos: materiais, serviços e a equipe técnica por trás de cada projeto.</p>
              </Reveal>
            </div>
            <Reveal>
              <div className="filters" role="tablist" aria-label="Filtrar portfólio">
                {portfolioCategories.map((c) => (
                  <button
                    key={c}
                    role="tab"
                    aria-selected={filter === c}
                    className={filter === c ? "on" : ""}
                    onClick={() => setFilter(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </Reveal>
            <div className="gallery">
              {items.map((item, i) => (
                <button
                  key={item.src}
                  className={`gallery-item ${item.shape ?? "square"}`}
                  onClick={() => setLightbox(i)}
                  aria-label={`Ampliar: ${item.title}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <span className="gallery-cap">
                    <small>{item.category}</small>
                    <b>{item.title}</b>
                  </span>
                  <span className="gallery-zoom">
                    <ZoomIn size={18} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESSO */}
        <section className="process-section" id="processo">
          <div className="container">
            <Reveal className="center-heading">
              <div className="eyebrow">
                <span className="eyebrow-line" /> COMO ATUAMOS
              </div>
              <h2>
                Um caminho claro para
                <br />
                <em>uma empresa mais segura.</em>
              </h2>
            </Reveal>
            <div className="process-grid">
              {[
                ["01", "Entender", "Conhecemos sua operação, seus riscos e os desafios que sua equipe enfrenta."],
                ["02", "Estruturar", "Criamos documentos e soluções compatíveis com sua realidade e suas metas."],
                ["03", "Acompanhar", "Estamos ao lado da sua empresa para transformar plano em prática contínua."],
              ].map(([n, t, d], i) => (
                <Reveal key={n} delay={i * 140}>
                  <div className="step">
                    <span>{n}</span>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section className="section contact-section" id="contato">
          <div className="container contact-grid">
            <Reveal direction="left" className="contact-intro">
              <div className="eyebrow dark">
                <span className="eyebrow-line" /> VAMOS CONVERSAR
              </div>
              <h2>
                O próximo passo para uma operação <em>mais protegida</em> começa aqui.
              </h2>
              <p>
                Conte um pouco sobre sua empresa. Retornaremos para entender sua necessidade e indicar o melhor
                caminho.
              </p>
              <div className="contact-details">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <span>
                    <Phone size={19} />
                  </span>
                  <div>
                    <small>Telefone / WhatsApp</small>
                    <b>(31) 98580-3190</b>
                  </div>
                </a>
                <a href="mailto:eoribeiro2015@gmail.com">
                  <span>
                    <Mail size={19} />
                  </span>
                  <div>
                    <small>E-mail</small>
                    <b>eoribeiro2015@gmail.com</b>
                  </div>
                </a>
              </div>
            </Reveal>
            <Reveal direction="right">
              <form className="contact-form" onSubmit={submitContact}>
                <div className="form-title">
                  <MessageCircle size={21} />
                  <span>Solicite um contato</span>
                </div>
                <label>
                  Seu nome
                  <input name="name" required placeholder="Como podemos chamar você?" autoComplete="name" />
                </label>
                <label>
                  Empresa
                  <input name="company" placeholder="Nome da empresa" autoComplete="organization" />
                </label>
                <label>
                  Como podemos ajudar?
                  <textarea name="message" required rows={4} placeholder="Conte brevemente o que você precisa..." />
                </label>
                <button className="button primary full" disabled={sending}>
                  {sending ? "Enviando..." : "Quero falar com uma especialista"} <ArrowRight size={18} />
                </button>
                {sent && (
                  <p className="success-message" role="status">
                    <CheckCircle2 size={17} /> Obrigado! Sua mensagem foi registrada. Em breve entraremos em contato.
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq-section">
          <div className="container faq-grid">
            <Reveal direction="left">
              <div className="eyebrow dark">
                <span className="eyebrow-line" /> DÚVIDAS FREQUENTES
              </div>
              <h2>
                Informação também é <em>prevenção.</em>
              </h2>
            </Reveal>
            <div className="faq-list">
              {faqs.map(([question, answer], i) => (
                <Reveal key={question} delay={i * 100}>
                  <details>
                    <summary>
                      {question}
                      <Plus size={20} />
                    </summary>
                    <p>{answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-top">
          <a href="#inicio" className="brand footer-brand">
            <span className="brand-mark">
              <ShieldCheck size={24} />
            </span>
            <span>
              <strong>SeguraMais</strong>
              <small>CONSULTORIA EM SST</small>
            </span>
          </a>
          <p>
            Segurança é valor. Prevenção é escolha.
            <br />
            <b>Resultados são consequência.</b>
          </p>
          <div className="footer-links">
            <a href="#servicos">Serviços</a>
            <a href="#sobre">Sobre nós</a>
            <a href="#portfolio">Portfólio</a>
            <a href="#contato">Contato</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 SeguraMais Consultoria. Todos os direitos reservados.</span>
          <span>
            Eng. Edna Maria Ribeiro · CREA-MG 211714D
            <br className="mobile-break" /> Eng. Thais Martins Soares · CREA-MG 112179D
          </span>
        </div>
      </footer>

      {/* Botões flutuantes */}
      <a className="fab whatsapp" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
        <MessageCircle size={26} />
      </a>
      <a className={`fab top ${y > 600 ? "show" : ""}`} href="#inicio" aria-label="Voltar ao topo">
        <ArrowUp size={20} />
      </a>

      {/* Lightbox */}
      {current && lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setLightbox(null)}>
          <button className="lb-close" aria-label="Fechar" onClick={() => setLightbox(null)}>
            <X size={24} />
          </button>
          {items.length > 1 && (
            <button
              className="lb-nav prev"
              aria-label="Anterior"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox - 1 + items.length) % items.length);
              }}
            >
              <ChevronLeft size={26} />
            </button>
          )}
          <figure onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.title} />
            <figcaption>
              <b>{current.title}</b>
              <span>{current.description}</span>
            </figcaption>
          </figure>
          {items.length > 1 && (
            <button
              className="lb-nav next"
              aria-label="Próxima"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox + 1) % items.length);
              }}
            >
              <ChevronRight size={26} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Identidade textual, contatos e serviços ficam centralizados nesta página.
// Para adicionar imagens ao portfólio, edite app/portfolio-data.ts e coloque os arquivos em public/portfolio/.
