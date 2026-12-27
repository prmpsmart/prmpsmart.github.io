import { FiArrowUpRight, FiBookOpen } from 'react-icons/fi';
import CONFIG from '../../portfolio.config';
import { Link } from '../router';
import { photo, useReveal } from '../lib';
import { useSettings } from '../settings-context';

export default function Publications() {
  const { profile, publications, social } = CONFIG;
  const ref = useReveal<HTMLDivElement>();
  const { t } = useSettings();

  return (
    <div
      ref={ref}
      className="relative w-full max-w-full overflow-x-hidden px-4 pb-20 pt-4 md:px-10"
    >
      <section className="relative mb-12 overflow-hidden rounded-3xl border border-forest-warm/20">
        <div className="absolute inset-0">
          <img
            src={photo}
            alt=""
            className="photo-ember h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030201] via-forest-bg/90 to-forest-bg/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-bg via-transparent to-forest-bg/40" />
        </div>
        <div className="relative grid gap-10 p-4 md:grid-cols-[1.2fr_0.8fr] md:p-6 lg:p-8">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-forest-muted/70">
              {profile.name} ·{' '}
              {t('Research · Writing', 'Investigación · Escritura')}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-forest-warm md:text-5xl lg:text-6xl">
              {t('Publications by', 'Publicaciones de')} {profile.name}.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-forest-text/75 md:text-lg">
              {t(
                'Research and writing from engineering school and beyond: applied machine learning meets real-world engineering problems.',
                'Investigación y escritura desde la escuela de ingeniería y más allá: aprendizaje automático aplicado a problemas reales de ingeniería.',
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-gradient-to-r from-[#917034] to-[#D6AF53] px-5 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
              >
                {t('Work with me', 'Trabaja conmigo')}
              </Link>
              <Link href="/portfolio" className="chip">
                {t('See portfolio', 'Ver portafolio')}
              </Link>
            </div>
          </div>
          <aside className="glass flex flex-col justify-between rounded-2xl p-5 md:p-6">
            <div className="flex items-center gap-4">
              <img
                src={photo}
                alt={profile.name}
                className="h-16 w-16 rounded-2xl border border-white/20 object-cover"
              />
              <div>
                <p className="font-display text-lg font-semibold text-forest-warm">
                  {profile.name}
                </p>
                <p className="text-sm text-forest-text/65">
                  @{profile.handle} ·{' '}
                  {t('Software Engineer', 'Ingeniero de Software')}
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
              {[
                [publications.length, t('Papers', 'Artículos')],
                [CONFIG.projects.length, t('Projects', 'Proyectos')],
                [CONFIG.certifications.length, t('Awards', 'Premios')],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-2xl text-forest-warm">{n}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-forest-muted/50">
                    {l}
                  </p>
                </div>
              ))}
            </div>
            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
              className="mt-4 text-sm text-forest-text/70 hover:text-forest-warm"
            >
              {t('More on GitHub →', 'Más en GitHub →')}
            </a>
          </aside>
        </div>
      </section>

      <div className="grid gap-5">
        {publications.map((p) => (
          <a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="reveal group rounded-2xl border border-white/10 bg-[#1f0d06]/70 p-5 backdrop-blur-sm transition hover:border-white/25 md:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <FiBookOpen className="mt-1 shrink-0 text-forest-warm" />
                <h2 className="font-display text-xl font-semibold text-forest-warm">
                  {p.title}
                </h2>
              </div>
              <FiArrowUpRight className="shrink-0 text-forest-muted transition group-hover:text-forest-warm" />
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-forest-muted/55">
              {p.authors}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-forest-text/70">
              {p.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
