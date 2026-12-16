import { VILLAS } from '../data/villas';
import { Gallery } from '../components/Gallery';
import type { LightboxItem } from '../components/Lightbox';
import { VideoEmbed } from '../components/VideoEmbed';
import { setVillaInterest } from '../utils/attribution';

interface VillaPageProps {
  villaId: string;
  onNavigate: (to: string) => void;
  onOpenLightbox: (src: string, alt: string, items?: LightboxItem[], index?: number) => void;
}

export function VillaPage({ villaId, onNavigate, onOpenLightbox }: VillaPageProps) {
  const villa = VILLAS.find((item) => item.id === villaId) ?? VILLAS[0];
  const photos = villa.tabs.filter((tab) => tab.images?.length);

  return (
    <main id="main" className="villa-page">
      <section className="villa-page-hero">
        <img src={villa.cardImage.src} alt={villa.cardImage.alt} fetchPriority="high" />
        <div className="villa-page-hero-copy container">
          <a href="#villas" onClick={(e) => { e.preventDefault(); onNavigate('#villas'); }}>← The Villa Collection</a>
          <p className="eyebrow">BOREY WILLIAMS · PHNOM PENH</p>
          <h1>{villa.name}</h1>
          <p>{villa.descriptor}</p>
        </div>
      </section>
      <section className="section villa-page-overview">
        <div className="container villa-page-intro">
          <div className="villa-overview-copy"><p className="eyebrow">DESIGN &amp; DIMENSIONS</p><h2>A closer look</h2><p>{villa.description}</p></div>
          <dl className="villa-page-specs">
            <div><dt>Bedrooms</dt><dd>{villa.bedrooms}</dd></div>
            <div><dt>Bathrooms</dt><dd>{villa.bathrooms}</dd></div>
            <div><dt>Home size</dt><dd>{villa.builtArea}</dd></div>
            <div><dt>Land size</dt><dd>{villa.lotSize}</dd></div>
            <div className="villa-page-price"><dt>Price</dt><dd>{villa.price}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section is-mist">
        <div className="container">
          <h2 className="section-title">Explore the Home</h2>
          {photos.map((tab) => <div className="villa-page-gallery" key={tab.id}><h3>{tab.label}</h3><Gallery id={`${villa.id}-${tab.id}`} ariaLabel={`${villa.name} ${tab.label}`} images={tab.images} onOpenLightbox={onOpenLightbox} /></div>)}
          <div className="villa-page-walkthrough"><h3>Step inside</h3><VideoEmbed embedUrl={villa.walkthrough.embedUrl} title={villa.walkthrough.title} posterSrc={villa.walkthrough.posterSrc} posterAlt={villa.walkthrough.title} posterWidth={villa.walkthrough.posterWidth} posterHeight={villa.walkthrough.posterHeight} playLabel={`Play the ${villa.name} walkthrough`} /></div>
          <p className="villa-page-plan-note">Ask our team for the latest floor plan and available customization options.</p>
          <button className="btn" type="button" onClick={() => { setVillaInterest(villa.id); onNavigate('/contact'); }}>Schedule a visit</button>
        </div>
      </section>
      <section className="section villa-related"><div className="container"><h2 className="section-title">Explore More Homes</h2><div className="villa-related-grid">{VILLAS.filter((item) => item.id !== villa.id).map((item) => <a href={`/villas/${item.id}`} key={item.id} onClick={(e) => { e.preventDefault(); onNavigate(`/villas/${item.id}`); }}><img src={item.cardImage.src} alt={item.cardImage.alt} loading="lazy"/><span>{item.name} →</span></a>)}</div></div></section>
    </main>
  );
}
