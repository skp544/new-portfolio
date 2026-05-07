import { experience } from '../../data/experience';
import { SectionHeading } from '../ui/SectionHeading';
import { TimelineItem } from '../ui/TimelineItem';

export function Experience() {
  return (
    <section id="experience" className="section-spacing relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've"
          accent="shipped."
          description="Roles where I've owned architecture, delivery, and team outcomes."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical line */}
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-accent-violet/60 via-accent-cyan/40 to-transparent sm:left-6" />

          <div className="flex flex-col gap-12">
            {experience.map((entry, i) => (
              <TimelineItem key={entry.id} entry={entry} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
