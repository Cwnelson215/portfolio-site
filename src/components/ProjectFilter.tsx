import { useState, useMemo } from 'react';

interface Project {
  slug: string;
  title: string;
  description: string;
  tier: string;
  rank: number;
  tech: string[];
}

interface Props {
  projects: Project[];
}

export default function ProjectFilter({ projects }: Props) {
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const allTechs = useMemo(() => {
    const techSet = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => techSet.add(t)));
    return Array.from(techSet).sort();
  }, [projects]);

  const filtered = activeTech
    ? projects.filter((p) => p.tech.includes(activeTech))
    : projects;

  const sorted = [...filtered].sort((a, b) => a.rank - b.rank);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveTech(null)}
          className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${
            activeTech === null
              ? 'bg-primary/20 text-primary border-primary/40'
              : 'bg-surface-light text-text-muted border-surface-lighter hover:border-primary/30'
          }`}
        >
          All
        </button>
        {allTechs.map((tech) => (
          <button
            key={tech}
            onClick={() => setActiveTech(activeTech === tech ? null : tech)}
            className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${
              activeTech === tech
                ? 'bg-primary/20 text-primary border-primary/40'
                : 'bg-surface-light text-text-muted border-surface-lighter hover:border-primary/30'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        {sorted.map((project) => (
          <a
            key={project.slug}
            href={`/projects/${project.slug}`}
            className={`group block border border-surface-lighter rounded-xl p-6 hover:border-primary/50 hover:bg-surface-light/50 transition-all duration-200 ${
              project.tier === '1' ? 'sm:col-span-2' : ''
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              {project.tier === '1' && (
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--color-accent)] px-1.5 py-0.5 border border-[var(--color-accent)]/30 rounded">
                  Flagship
                </span>
              )}
            </div>
            <p className="text-[var(--color-text-muted)] text-sm mb-4 line-clamp-2">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, project.tier === '1' ? 6 : 4).map((t) => (
                <span
                  key={t}
                  className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                    activeTech === t
                      ? 'bg-primary/20 text-primary border-primary/40'
                      : 'bg-[var(--color-surface-lighter)]/50 text-[var(--color-text-muted)] border-[var(--color-surface-lighter)]'
                  }`}
                >
                  {t}
                </span>
              ))}
              {project.tech.length > (project.tier === '1' ? 6 : 4) && (
                <span className="text-xs font-mono text-[var(--color-text-muted)] px-2.5 py-1">
                  +{project.tech.length - (project.tier === '1' ? 6 : 4)}
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
      {sorted.length === 0 && (
        <p className="text-center text-[var(--color-text-muted)] py-12">
          No projects match that filter.
        </p>
      )}
    </div>
  );
}
