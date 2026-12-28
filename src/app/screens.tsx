import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, FileText } from 'lucide-react';
import {
  PROFILE,
  IMAGES,
  PROJECTS,
  SKILL_GROUPS,
  STATS,
  LANGUAGES,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
} from './data';
import { Collage, ScreenTitle, Shatter, Burst, useKeys, openLink, type Go, type ScreenId } from './ui-kit';

type Props = { go: Go };
const wrap = (i: number, n: number) => (i + n) % n;

/* ═══ ACCUEIL ═══════════════════════════════════════════════ */
const MENU: { id: ScreenId; label: string }[] = [
  { id: 'projets', label: 'PROJETS' },
  { id: 'competences', label: 'COMPÉTENCES' },
  { id: 'parcours', label: 'PARCOURS' },
  { id: 'apropos', label: 'À PROPOS' },
  { id: 'contact', label: 'CONTACT' },
];

export function Home({ go }: Props) {
  const [sel, setSel] = useState(0);
  useKeys({
    ArrowDown: () => setSel((s) => wrap(s + 1, MENU.length)),
    ArrowUp: () => setSel((s) => wrap(s - 1, MENU.length)),
    Enter: () => go(MENU[sel].id),
  });

  return (
    <section className="scr bg-stripes">
      <div className="home-left">
        <p className="kicker">{PROFILE.kicker}</p>
        <Collage text={PROFILE.firstName.toUpperCase()} size="xl" seed={4} />
        <span className="name-sub">AMSATOU LO SEYE</span>
        <p className="pitch">{PROFILE.pitch}</p>
        <nav className="menu" aria-label="Menu principal">
          {MENU.map((m, i) => (
            <button
              key={m.id}
              className={'menu-item' + (i === sel ? ' is-sel' : '')}
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => go(m.id)}
            >
              <Collage text={m.label} size="md" seed={i * 7 + 3} delay={0.15 + i * 0.06} />
              <span className="menu-arrow" />
            </button>
          ))}
        </nav>
        <div className="home-links">
          <a className="btn-paper" href={PROFILE.cv} target="_blank" rel="noopener noreferrer">
            MON CV ▸
          </a>
          <a className="btn-paper" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GITHUB ▸
          </a>
        </div>
      </div>

      <div className="art-wrap home-art">
        <div className="slash-white" />
        <div className="art-panel">
          <Shatter cx={58} cy={30} seed={11} />
          <img className="art-img" src={IMAGES.hero} alt={`Illustration de ${PROFILE.fullName}`} />
        </div>
      </div>
    </section>
  );
}

/* ═══ PROJETS ═══════════════════════════════════════════════ */
export function Projects({ go }: Props) {
  const [sel, setSel] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const viaKey = useRef(false);
  const n = PROJECTS.length;

  const cols = () => (grid.current ? getComputedStyle(grid.current).gridTemplateColumns.split(' ').length : 1);
  const move = (d: number) => {
    viaKey.current = true;
    setSel((s) => Math.min(n - 1, Math.max(0, s + d)));
  };
  useKeys({
    ArrowRight: () => move(1),
    ArrowLeft: () => move(-1),
    ArrowDown: () => move(cols()),
    ArrowUp: () => move(-cols()),
    Enter: () => openLink(PROJECTS[sel].demo || PROJECTS[sel].github),
  });
  useEffect(() => {
    if (!viaKey.current) return;
    viaKey.current = false;
    grid.current?.children[sel]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [sel]);

  return (
    <section className="scr bg-stripes">
      <Burst className="burst-projects" points={8} rings={5} />
      <div className="scr-inner">
        <ScreenTitle text="PROJETS" go={go} seed={2} />
        <div className="section-label">SÉLECTION · {n} DOSSIERS</div>
        <div className="proj-grid" ref={grid}>
          {PROJECTS.map((p, i) => {
            const [first, ...rest] = p.title.split(' ');
            const link = p.demo || p.github;
            return (
              <article
                key={p.title}
                className={'proj-card' + (i === sel ? ' is-sel' : '')}
                style={{ '--tilt': `${i % 2 ? 0.8 : -0.8}deg`, '--d': `${0.1 + i * 0.05}s` } as CSSProperties}
                onMouseEnter={() => setSel(i)}
              >
                <span className="proj-badge">{p.type}</span>
                <h3>
                  <em>{first}</em> {rest.join(' ')}
                </h3>
                <p>{p.description}</p>
                <ul className="proj-techs">
                  {p.techs.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <footer>
                  <span className="proj-year">{p.year ?? 'ARCHIVE'}</span>
                  {link ? (
                    <a className="btn-paper" href={link} target="_blank" rel="noopener noreferrer">
                      {p.demo ? 'DÉMO ▸' : 'CODE ▸'}
                    </a>
                  ) : (
                    <span className="btn-ghost">BIENTÔT</span>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══ COMPÉTENCES ═══════════════════════════════════════════ */
export function Skills({ go }: Props) {
  const box = useRef<HTMLDivElement>(null);
  useKeys({
    ArrowDown: () => box.current?.scrollBy({ top: 140, behavior: 'smooth' }),
    ArrowUp: () => box.current?.scrollBy({ top: -140, behavior: 'smooth' }),
  });

  let row = 0;
  return (
    <section className="scr bg-stripes">
      <div className="skills-left">
        <ScreenTitle text="COMPÉTENCES" go={go} seed={5} size="lg" />
        <div className="skills-scroll" ref={box}>
          {SKILL_GROUPS.map((g) => (
            <div className="skill-group" key={g.name}>
              <h4 className="chip">{g.name}</h4>
              {g.skills.map((s) => {
                const delay = 0.25 + row++ * 0.05;
                return (
                  <div className="skill-row" key={s.name}>
                    <span className="skill-name">{s.name}</span>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${s.level}%` }}
                        transition={{ duration: 0.8, delay, ease: [0.2, 1, 0.3, 1] }}
                      />
                    </div>
                    <span className="skill-val">{s.level}</span>
                  </div>
                );
              })}
              <div className="skill-extra">
                AUSSI :
                {g.extra.map((e) => (
                  <span key={e}>{e}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="art-wrap skills-art">
        <div className="slash-white" />
        <div className="art-panel halftone">
          <img className="art-img" src={IMAGES.skills} alt="" />
        </div>
      </div>
    </section>
  );
}

/* ═══ PARCOURS ══════════════════════════════════════════════ */
export function Parcours({ go }: Props) {
  return (
    <section className="scr bg-stripes">
      <Burst className="burst-parcours" points={10} rings={5} />
      <div className="scr-inner">
        <ScreenTitle text="PARCOURS" go={go} seed={9} />
        <div className="parcours-grid">
          <div className="exp-card">
            <span className="proj-badge">EXPÉRIENCE</span>
            <h3>{EXPERIENCE.role}</h3>
            <p className="exp-meta">
              {EXPERIENCE.company.toUpperCase()} · {EXPERIENCE.period}
            </p>
            <ul>
              {EXPERIENCE.tasks.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="parcours-col">
            <div className="section-label">FORMATION</div>
            {EDUCATION.map((e, i) => (
              <div
                className="edu-row"
                key={e.degree}
                style={{ '--t': `${i % 2 ? 0.7 : -0.7}deg`, '--d': `${0.2 + i * 0.08}s` } as CSSProperties}
              >
                <span className="edu-status">{e.status}</span>
                <div>
                  <strong>{e.degree}</strong>
                  <small>{e.school}</small>
                </div>
              </div>
            ))}
            <div className="section-label">CERTIFICATIONS</div>
            {CERTIFICATIONS.map((c, i) => (
              <div
                className="edu-row edu-row--dark"
                key={c.name}
                style={{ '--t': `${i % 2 ? -0.6 : 0.6}deg`, '--d': `${0.45 + i * 0.08}s` } as CSSProperties}
              >
                <span className="edu-status">{c.date}</span>
                <div>
                  <strong>{c.name}</strong>
                  <small>{c.issuer}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ À PROPOS ══════════════════════════════════════════════ */
export function About({ go }: Props) {
  useKeys({ Enter: () => go('contact') });
  return (
    <section className="scr bg-stripes">
      <Burst className="burst-about" variant="mono" points={8} rings={6} />
      <div className="about-left">
        <div className="about-shape" />
        <img className="sticker" src={IMAGES.about} alt="" />
      </div>
      <div className="about-head">
        <ScreenTitle text="À PROPOS" go={go} seed={6} />
      </div>

      <div className="paper-card">
        <figure className="polaroid">
          <div className="polaroid-img halftone">
            <img src={IMAGES.polaroid} alt={`Portrait illustré de ${PROFILE.fullName}`} />
          </div>
          <figcaption>SERIGNE</figcaption>
        </figure>
        <div className="paper-text">
          <p>
            Salut ! Moi c'est <b className="red">{PROFILE.fullName}</b>, développeur full-stack basé à{' '}
            <b className="red">Dakar, Sénégal</b>.
          </p>
          <p>
            En <mark>CYCLE INGÉNIEUR GÉNIE INFORMATIQUE</mark> à l'ESP/UCAD, j'ai forgé mon expérience en{' '}
            <mark>DEVOPS &amp; MICROSERVICES</mark> pendant mon stage chez Engy-Partners. Je conçois des applications
            et je les déploie moi-même en production sur VPS.
          </p>
          <p>
            Curieux et autodidacte, je code aussi en dehors du cadre académique, du jeu entre amis à l'outil technique.
            Je recherche un <b className="red">stage ou un poste de développeur full-stack</b> :{' '}
            <button className="link-red" onClick={() => go('contact')}>
              parlons-en
            </button>
            .
          </p>
          <div className="stats">
            {STATS.map((s, i) => (
              <div className="stat" key={s.label} style={{ '--t': `${i % 2 ? 1.5 : -1.5}deg` } as CSSProperties}>
                <strong>{s.value}</strong>
                <small>{s.label}</small>
              </div>
            ))}
          </div>
          <div className="langs">
            {LANGUAGES.map((l) => (
              <span key={l.lang}>
                {l.lang} · {l.level}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ CONTACT ═══════════════════════════════════════════════ */
const CHANNELS = [
  { icon: Mail, name: 'EMAIL', value: PROFILE.email, href: `mailto:${PROFILE.email}`, action: 'ÉCRIRE' },
  { icon: Phone, name: 'TÉLÉPHONE', value: PROFILE.phone, href: PROFILE.phoneHref, action: 'APPELER' },
  { icon: Github, name: 'GITHUB', value: PROFILE.github.replace('https://', ''), href: PROFILE.github, action: 'VISITER' },
  {
    icon: Linkedin,
    name: 'LINKEDIN',
    value: PROFILE.linkedin.replace('https://', ''),
    href: PROFILE.linkedin,
    action: 'VISITER',
  },
  { icon: FileText, name: 'CURRICULUM', value: 'Mon CV · PDF', href: PROFILE.cv, action: 'OUVRIR' },
];

export function Contact({ go }: Props) {
  const [sel, setSel] = useState(0);
  useKeys({
    ArrowDown: () => setSel((s) => wrap(s + 1, CHANNELS.length)),
    ArrowUp: () => setSel((s) => wrap(s - 1, CHANNELS.length)),
    Enter: () => openLink(CHANNELS[sel].href),
  });

  return (
    <section className="scr bg-stripes">
      <div className="contact-art">
        <div className="slash-white" />
        <div className="art-panel halftone">
          <img className="art-img" src={IMAGES.contact} alt="" />
        </div>
      </div>
      <div className="contact-head">
        <ScreenTitle text="CONTACT" go={go} seed={8} size="lg" />
      </div>

      <div className="contact-right">
        <span className="chip">CANAUX DIRECTS · RÉPONSE RAPIDE</span>
        <ul className="channels">
          {CHANNELS.map((c, i) => {
            const ext = !c.href.startsWith('mailto:') && !c.href.startsWith('tel:');
            return (
              <li key={c.name}>
                <a
                  className={'channel' + (i === sel ? ' is-sel' : '')}
                  style={{ '--d': `${0.15 + i * 0.07}s` } as CSSProperties}
                  href={c.href}
                  target={ext ? '_blank' : undefined}
                  rel={ext ? 'noopener noreferrer' : undefined}
                  onMouseEnter={() => setSel(i)}
                  onFocus={() => setSel(i)}
                >
                  <span className="ch-icon">
                    <c.icon size={20} strokeWidth={2.4} />
                  </span>
                  <span className="ch-body">
                    <strong>{c.name}</strong>
                    <small>{c.value}</small>
                  </span>
                  <span className="ch-btn">{c.action} ▸</span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="contact-loc">
          <i />
          DAKAR, SÉNÉGAL · DISPONIBLE POUR UN STAGE
        </p>
      </div>
    </section>
  );
}
