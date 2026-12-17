import { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import type { Project } from '../../portfolio.config';
import { projectImage } from '../lib';
import { useTilt } from '../effects';

export default function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const tilt = useTilt<HTMLDivElement>(6);

  return (
    <div
      ref={tilt}
      className="tilt glass group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl text-left"
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.title}
        className="absolute inset-0 z-0"
      />
      <div className={`relative overflow-hidden ${compact ? 'h-40' : 'h-44'}`}>
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-forest-elevated font-display text-2xl font-semibold text-forest-muted">
            {project.title}
          </div>
        ) : (
          <img
            src={projectImage(project.link, project.image)}
            alt={project.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-110"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-bg/70 to-transparent opacity-80" />
        {project.status && (
          <span className="absolute left-3 top-3 rounded-full bg-forest-bg/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-forest-warm">
            {project.status}
          </span>
        )}
        <FiArrowUpRight
          className="absolute right-3 top-3 text-forest-warm opacity-0 transition group-hover:opacity-100"
          size={20}
        />
      </div>
      <div className="pointer-events-none relative flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-forest-text">
            {project.title}
          </h3>
          {!compact && (
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-forest-muted">
              {project.category}
            </span>
          )}
        </div>
        <p className="line-clamp-3 text-sm text-forest-muted">
          {project.description}
        </p>
        {!compact && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#B6C7AA40] px-2 py-0.5 text-[10px] text-forest-muted"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        {(project.appStore || project.playStore) && (
          <div className="pointer-events-auto relative z-10 flex flex-wrap gap-2 pt-1">
            {project.appStore && (
              <a
                href={project.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="chip !px-3 !py-1.5 !text-xs"
              >
                <FaApple size={14} /> App Store
              </a>
            )}
            {project.playStore && (
              <a
                href={project.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="chip !px-3 !py-1.5 !text-xs"
              >
                <FaGooglePlay size={12} /> Play Store
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
