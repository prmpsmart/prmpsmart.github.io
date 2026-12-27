import { useEffect, useState } from 'react';
import { FiCommand, FiGithub, FiLinkedin, FiMenu, FiX } from 'react-icons/fi';
import CONFIG from '../portfolio.config';
import { Link } from './router';
import { useRouter } from './router-context';
import { NAV } from './nav';
import { backgroundImage } from './lib';
import NetworkBackground from './components/NetworkBackground';
import CursorGlow from './components/CursorGlow';
import CommandPalette from './components/CommandPalette';
import Festivities from './components/Festivities';
import { HOLIDAY } from './holidays';
import { useSettings } from './settings-context';

function HeaderCta() {
  const { meetingUrl } = CONFIG.profile;
  const { t } = useSettings();
  const cls =
    'rounded-full bg-forest-warm px-5 py-2 text-xs font-semibold uppercase tracking-wide text-[#45474B] transition hover:brightness-105';
  return meetingUrl ? (
    <a href={meetingUrl} target="_blank" rel="noreferrer" className={cls}>
      {t('Schedule a meeting', 'Agendar reunión')}
    </a>
  ) : (
    <Link href="/contact" className={cls}>
      {t('Hire me', 'Contrátame')}
    </Link>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { path } = useRouter();
  const { t, lang, setLang, setPaletteOpen } = useSettings();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [path]);

  return (
    <section className="relative min-h-screen w-full bg-forest-bg">
      {/* Fixed photo background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={backgroundImage}
          alt=""
          className="photo-ember h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-forest-bg/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#91703455,transparent_55%),radial-gradient(ellipse_at_bottom_right,#D6AF5333,transparent_55%)]" />
        <NetworkBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-bg/[0.02] via-transparent to-forest-bg/[0.04]" />
      </div>

      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-[1000] hidden h-[100dvh] w-[14rem] flex-col overflow-y-auto overflow-x-hidden border-r border-[#91703466] bg-gradient-to-b from-[#1B140B] via-[#1B140B] to-[#0A0806] shadow-[6px_0_50px_rgba(145,112,52,0.22)] backdrop-blur-md md:flex">
        <div className="flex min-h-full flex-col">
          <Link
            href="/"
            className="relative block shrink-0 overflow-hidden border-b border-forest-elevated"
          >
            <img
              src="/apple-touch-icon.png"
              // src="/logo.jpeg"
              alt="prmpsmart"
              className="h-44 w-full object-cover object-center"
            />
            <span className="block bg-gradient-to-r from-[#917034] to-[#D6AF53] px-4 py-3 font-display text-sm font-bold tracking-wide text-black">
              {CONFIG.profile.name} {HOLIDAY?.emoji}
            </span>
          </Link>
          <nav className="flex w-full flex-col">
            {NAV.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={`block p-4 py-6 font-display text-sm uppercase tracking-wider transition-all duration-300 ${
                    path === item.href
                      ? 'bg-gradient-to-r from-[#917034] to-[#D6AF53] font-semibold text-white shadow-[0_0_28px_rgba(145,112,52,0.45)]'
                      : 'bg-transparent text-forest-text hover:bg-[#91703422] hover:pl-6'
                  }`}
                >
                  {t(item.label, item.labelEs)}
                  {item.href === '/explore' && path !== '/explore' && (
                    <span className="ml-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-forest-warm align-middle" />
                  )}
                </Link>
                <div className="h-px w-full bg-forest-elevated" />
              </div>
            ))}
          </nav>
          <div className="mt-auto">
            <img
              src="/prmpsmart.png"
              alt="prmpsmart banner"
              className="h-24 w-full object-contain object-center mb-0 border-t border-forest-elevated"
            />
            <div className="grid h-16 shrink-0 grid-cols-[1fr_1px_1fr] border-t border-forest-elevated">
              <a
                href={CONFIG.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex items-center justify-center text-forest-text transition hover:text-forest-warm"
              >
                <FiLinkedin size={20} />
              </a>
              <div className="h-full w-px bg-forest-elevated" />
              <a
                href={CONFIG.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex items-center justify-center text-forest-text transition hover:text-forest-warm"
              >
                <FiGithub size={20} />
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* Top bar */}
      <header className="fixed right-0 top-0 z-[60] w-full md:left-[14rem] md:w-auto">
        <nav className="relative flex w-full flex-col">
          <div className="flex h-16 w-full items-center justify-between gap-3 border-b border-[#91703466] bg-gradient-to-r from-[#1B140B]/90 via-[#0A0806]/90 to-[#1B140B]/90 px-4 shadow-[0_8px_40px_rgba(145,112,52,0.2)] backdrop-blur-md md:justify-end">
            <Link
              href="/"
              className="font-display text-sm font-semibold tracking-wide text-forest-text md:hidden"
            >
              {CONFIG.profile.name} {HOLIDAY?.emoji}
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label={t('Open command menu', 'Abrir menú de comandos')}
                className="hidden items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs text-forest-muted transition hover:border-white/30 hover:text-forest-text sm:inline-flex"
              >
                <FiCommand size={13} /> K
              </button>
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                aria-label={t('Cambiar a español', 'Switch to English')}
                className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-xs text-forest-muted transition hover:border-white/30 hover:text-forest-text"
              >
                <span className={lang === 'en' ? 'text-forest-warm' : ''}>
                  EN
                </span>
                <span className="mx-1 opacity-40">/</span>
                <span className={lang === 'es' ? 'text-forest-warm' : ''}>
                  ES
                </span>
              </button>
              <HeaderCta />
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex h-11 w-11 items-center justify-center bg-forest-warm text-[#45474B] md:hidden"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>
            </div>
          </div>
          <div
            className={`absolute left-0 top-16 z-20 w-full border-b border-[#D6AF5333] bg-forest-bg/95 backdrop-blur-md transition-all duration-300 md:hidden ${
              menuOpen
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-full opacity-0'
            }`}
          >
            <ul className="flex w-full flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block w-full px-4 py-3 font-display text-sm tracking-wider transition ${
                      path === item.href
                        ? 'bg-gradient-to-r from-[#917034] to-[#D6AF53] font-semibold text-white'
                        : 'text-forest-text hover:bg-[#91703499]'
                    }`}
                  >
                    {t(item.label, item.labelEs)}
                    {item.href === '/explore' && path !== '/explore' && (
                      <span className="ml-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-forest-warm align-middle" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      <CursorGlow />
      <CommandPalette />

      <div className="relative z-10 flex min-h-screen w-full flex-col pt-16 md:pl-[14rem]">
        <Festivities />
        <main
          key={path}
          className="page-enter relative z-10 min-h-[70vh] w-full max-w-full overflow-x-hidden"
        >
          {children}
        </main>
        <footer className="relative z-10 border-t border-[#C9B49A30] px-5 py-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-forest-muted/80 md:px-10">
          © {new Date().getFullYear()} {CONFIG.profile.name} · @
          {CONFIG.profile.handle}
          <span className="hidden sm:inline">
            {' '}
            · {t('Press', 'Pulsa')} <span className="kbd">⌘K</span>{' '}
            {t('to go anywhere', 'para ir a cualquier parte')}
          </span>
        </footer>
      </div>
    </section>
  );
}

/** Shared page heading: eyebrow, title, and lede. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-10">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="text-ember mt-2 font-display text-4xl font-bold">
        {title}
      </h1>
      {children && (
        <p className="mt-3 max-w-2xl text-forest-muted">{children}</p>
      )}
    </div>
  );
}

/** Rounded filter chips used on Portfolio and Skills. */
export function FilterChips<T extends string>({
  options,
  value,
  onChange,
  label = (o) => o,
}: {
  options: T[];
  value: T;
  onChange: (v: T) => void;
  label?: (o: T) => string;
}) {
  return (
    <div className="mb-10 flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            value === o
              ? 'bg-forest-warm text-black'
              : 'glass text-forest-text hover:bg-[var(--glass-strong)]'
          }`}
        >
          {label(o)}
        </button>
      ))}
    </div>
  );
}
