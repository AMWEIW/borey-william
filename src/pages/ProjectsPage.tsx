import { Community } from '../components/Community';
import type { LightboxItem } from '../components/Lightbox';
import { Location } from '../components/Location';
import { ProjectsSection } from '../components/ProjectsSection';

interface ProjectsPageProps {
  onNavigate: (to: string) => void;
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
}

export function ProjectsPage({
  onNavigate,
  onOpenLightbox,
}: ProjectsPageProps) {
  return (
    <main id="main" className="projects-page">
      <section className="collection-hero">
        <img
          src="/_astro/community-aerial-01.webp"
          alt="Aerial perspective of Borey Williams residential development in west Phnom Penh"
          fetchPriority="high"
        />
        <div className="container collection-hero-copy">
          <p className="eyebrow">PHNOM PENH</p>
          <h1>Our Communities</h1>
        </div>
      </section>

      <ProjectsSection
        onNavigate={onNavigate}
        onOpenLightbox={onOpenLightbox}
      />
      <Community onOpenLightbox={onOpenLightbox} />
      <Location />
    </main>
  );
}
