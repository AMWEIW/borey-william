import { useState } from 'react';
import { PROJECTS, type ProjectId } from '../data/projects';
import { VILLAS } from '../data/villas';
import type { LightboxItem } from './Lightbox';
import { PropertyPlaceholder } from './PropertyPlaceholder';
import { setInterest, setVillaInterest } from '../utils/attribution';

interface ProjectsSectionProps {
  onNavigate: (to: string) => void;
  onOpenLightbox: (src: string, alt: string, items?: LightboxItem[], index?: number) => void;
  selectedProjectId?: ProjectId;
  onSelectProject?: (id: ProjectId) => void;
}

export function ProjectsSection({ onNavigate, onOpenLightbox, selectedProjectId, onSelectProject }: ProjectsSectionProps) {
  const [localProjectId, setLocalProjectId] = useState<ProjectId>('angkor-chey');
  const projectId = selectedProjectId ?? localProjectId;
  const project = PROJECTS.find((item) => item.id === projectId) ?? PROJECTS[0];
  const homes = VILLAS.filter((villa) => project.houseIds.includes(villa.id));
  const photos = project.gallery;
  const lightboxItems: LightboxItem[] = photos.map(({ src, alt }) => ({ src, alt }));

  const selectProject = (id: ProjectId) => {
    setLocalProjectId(id);
    onSelectProject?.(id);
  };

  const scheduleVisit = () => {
    try { sessionStorage.setItem('bw.project', project.name); } catch { /* storage is optional */ }
    setInterest(`visit-${project.id}`);
    onNavigate('/contact');
  };

  const requestBrochure = () => {
    setVillaInterest('');
    setInterest(`masterplan-${project.id}`);
    onNavigate('/register');
  };

  return (
    <section className="section is-mist projects-section" id="projects">
      <div className="container community-redesign">
        <header className="community-section-heading">
          <h2 className="section-title is-left">Our Communities</h2>
        </header>

        <div className="community-selector" role="tablist" aria-label="Choose a community">
          {PROJECTS.map((item) => {
            const active = item.id === project.id;
            return (
              <button key={item.id} type="button" role="tab" aria-selected={active}
                className={`community-selector-card${active ? ' is-active' : ''}`}
                onClick={() => selectProject(item.id)}>
                <img src={item.heroImage.src} alt="" aria-hidden="true" />
                <span>{item.shortName}</span>
                <i aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <article className="community-detail" role="tabpanel" key={project.id}>
          <div className="community-feature">
            <img className="community-feature-image" src={project.heroImage.src} alt={project.heroImage.alt} />
            <div className="community-feature-shade" />
            <div className="community-feature-copy">
              <span className={`community-status is-${project.statusTone}`}>{project.status}</span>
              <h3>{project.name}</h3>
              <p>{project.location}</p>
              <div className="community-actions">
                <button type="button" className="btn" onClick={scheduleVisit}>Schedule a Visit</button>
                <button type="button" className="btn is-outline-light" onClick={requestBrochure}>Request Brochure</button>
              </div>
            </div>
          </div>

          <section className="community-homes" aria-labelledby="community-homes-title">
            <div className="community-subhead">
              <h3 id="community-homes-title">Homes</h3>
              <span>{homes.length} designs</span>
            </div>
            <div className="community-home-grid">
              {homes.map((home) => (
                <a key={home.id} className="community-home-card" href={`/villas/${home.id}`}
                  onClick={(event) => { event.preventDefault(); onNavigate(`/villas/${home.id}`); }}>
                  {home.cardImage ? <img src={home.cardImage.src} alt={home.cardImage.alt} loading="lazy" /> : <PropertyPlaceholder villa={home} compact />}
                  <span className="community-home-copy">
                    <strong>{home.name}</strong>
                    <small>{home.bedrooms} beds <i>·</i> {home.bathrooms} baths</small>
                    <b aria-hidden="true">↗</b>
                  </span>
                </a>
              ))}
              {project.hasCustomHome && (
                <a className="community-custom-card" href="/custom-home"
                  onClick={(event) => { event.preventDefault(); onNavigate('/custom-home'); }}>
                  <span>Custom Home</span><b aria-hidden="true">↗</b>
                </a>
              )}
            </div>
          </section>

          <section className="community-gallery" aria-labelledby="community-gallery-title">
            <div className="community-subhead">
              <h3 id="community-gallery-title">Gallery</h3>
              <button type="button" className="community-view-all" onClick={() => photos.length && onOpenLightbox(photos[0].src, photos[0].alt, lightboxItems, 0)}>View all photos ↗</button>
            </div>
            <div className="community-gallery-grid">
              {photos.slice(0, 4).map((photo, index) => (
                <button key={photo.src} type="button" className={`community-gallery-photo${index === 0 ? ' is-feature' : ''}`}
                  aria-label={`View photo: ${photo.alt}`}
                  onClick={() => onOpenLightbox(photo.src, photo.alt, lightboxItems, index)}>
                  <img src={index === 0 ? photo.src : photo.thumbSrc} alt={photo.alt} loading="lazy" />
                </button>
              ))}
            </div>
          </section>
        </article>
      </div>
    </section>
  );
}
