import { projects } from '../../data/projects';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from '../ui/ProjectCard';

export function Projects() {
  return (
    <section id="projects" className="section-spacing relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected Work"
          title="Production systems,"
          accent="not portfolio demos."
          description="Three flagship platforms spanning blockchain, real-time analytics, and enterprise infrastructure — each shipped to production with measurable impact."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
