import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import {
  Lightbox,
  type LightboxItem,
  type LightboxState,
} from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { VILLAS } from './data/villas';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CustomHomePage } from './pages/CustomHomePage';
import { HomePage } from './pages/HomePage';
import { LifestylePage } from './pages/LifestylePage';
import { LocationPage } from './pages/LocationPage';
import { OwnershipPage } from './pages/OwnershipPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { RegisterPage } from './pages/RegisterPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { TrackRecordPage } from './pages/TrackRecordPage';
import { VillaPage } from './pages/VillaPage';
import { VillasPage } from './pages/VillasPage';

type RoutePath = string;

function normalizePath(pathname: string, hash = ''): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/about' ||
    clean === '/projects' ||
    clean === '/custom-home' ||
    clean === '/contact' ||
    clean === '/villas' ||
    clean === '/lifestyle' ||
    clean === '/location' ||
    /^\/villas\/[\w-]+$/.test(clean)
  ) {
    return clean;
  }
  if (
    clean === '/ownership' ||
    hash === '#ownership' ||
    hash === '#how-buying-works'
  ) {
    return '/ownership';
  }
  if (clean === '/register' || hash === '#register') {
    return '/register';
  }
  if (clean === '/track-record' || hash === '#track-record') {
    return '/track-record';
  }
  if (clean === '/privacy') return '/privacy';
  if (clean === '/thank-you') return '/thank-you';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname, window.location.hash),
  );
  const [lightboxState, setLightboxState] = useState<LightboxState | null>(
    null,
  );

  const handleOpenLightbox = useCallback(
    (src: string, alt: string, items?: LightboxItem[], index?: number) => {
      if (items && items.length > 0) {
        setLightboxState({ items, index: index ?? 0 });
      } else {
        setLightboxState({ items: [{ src, alt }], index: 0 });
      }
    },
    [],
  );

  useEffect(() => {
    if (window.location.hash === '#track-record') {
      window.history.replaceState({}, '', '/track-record');
    } else if (window.location.hash === '#register') {
      window.history.replaceState({}, '', '/register');
    } else if (window.location.hash === '#ownership') {
      window.history.replaceState({}, '', '/ownership');
    } else if (window.location.hash === '#how-buying-works') {
      window.history.replaceState({}, '', '/ownership#how-buying-works');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document
            .getElementById('how-buying-works')
            ?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    const syncRoute = () => {
      setRoute(normalizePath(window.location.pathname, window.location.hash));
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (route === '/ownership') {
      document.title = 'Foreign Ownership & How Buying Works | Borey Williams';
    } else if (route === '/projects') {
      document.title = 'Our Projects | Borey Williams';
    } else if (route === '/custom-home') {
      document.title = 'Custom Home Service | Borey Williams';
    } else if (route === '/register') {
      document.title = 'Request Floor Plans & Pricing | Borey Williams';
    } else if (route === '/track-record') {
      document.title = 'Track Record | Borey Williams';
    } else if (route === '/privacy') {
      document.title = 'Privacy Policy | Borey Williams';
    } else if (route === '/thank-you') {
      document.title = 'Thank You | Borey Williams';
    } else if (route === '/about') {
      document.title = 'About Borey Williams | Phnom Penh, Cambodia';
    } else if (route === '/contact') {
      document.title = 'Contact & Schedule a Visit | Borey Williams';
    } else if (route === '/villas') {
      document.title = 'Explore Our Homes | Borey Williams';
    } else if (route === '/lifestyle') {
      document.title = 'Facilities & Lifestyle | Borey Williams';
    } else if (route === '/location') {
      document.title = 'Location & Connectivity | Borey Williams';
    } else if (route.startsWith('/villas/')) {
      const villa = VILLAS.find((item) => route === `/villas/${item.id}`);
      document.title = `${villa?.name ?? 'Home Details'} | Borey Williams`;
    } else {
      document.title =
        'Borey Williams | American-Style Residential Communities in Phnom Penh';
    }
  }, [route]);

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  const navigate = useCallback(
    (to: string) => {
      if (to === '#ownership' || to === '/ownership') {
        if (route !== '/ownership') {
          window.history.pushState({}, '', '/ownership');
          setRoute('/ownership');
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (to === '#how-buying-works') {
        if (route !== '/ownership') {
          window.history.pushState({}, '', '/ownership#how-buying-works');
          setRoute('/ownership');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              document
                .getElementById('how-buying-works')
                ?.scrollIntoView({ behavior: 'smooth' });
            });
          });
        } else {
          document
            .getElementById('how-buying-works')
            ?.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      if (to === '#track-record' || to === '/track-record') {
        if (route !== '/track-record') {
          window.history.pushState({}, '', '/track-record');
          setRoute('/track-record');
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (to === '#register' || to === '/register') {
        if (route !== '/register') {
          window.history.pushState({}, '', '/register');
          setRoute('/register');
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (to.startsWith('#')) {
        const targetId = to.slice(1);
        if (route !== '/') {
          window.history.pushState({}, '', `/${to}`);
          setRoute('/');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              document
                .getElementById(targetId)
                ?.scrollIntoView({ behavior: 'smooth' });
            });
          });
        } else {
          if (targetId === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            document
              .getElementById(targetId)
              ?.scrollIntoView({ behavior: 'smooth' });
          }
          window.history.replaceState(
            {},
            '',
            `${window.location.pathname}${window.location.search}${to}`,
          );
        }
        return;
      }

      const nextRoute = normalizePath(to);
      if (nextRoute !== route) {
        window.history.pushState({}, '', nextRoute);
        setRoute(nextRoute);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [route],
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar onNavigate={navigate} currentPath={route} />
      <div className="page-transition" key={route}>
        {route === '/about' ? (
          <AboutPage onNavigate={navigate} />
        ) : route === '/projects' ? (
          <ProjectsPage
            onNavigate={navigate}
            onOpenLightbox={handleOpenLightbox}
          />
        ) : route === '/custom-home' ? (
          <CustomHomePage onNavigate={navigate} />
        ) : route === '/contact' ? (
          <ContactPage onNavigate={navigate} />
        ) : route === '/location' ? (
          <LocationPage onNavigate={navigate} />
        ) : route === '/villas' ? (
          <VillasPage onNavigate={navigate} />
        ) : route.startsWith('/villas/') ? (
          <VillaPage
            villaId={route.slice('/villas/'.length)}
            onNavigate={navigate}
            onOpenLightbox={handleOpenLightbox}
          />
        ) : route === '/lifestyle' ? (
          <LifestylePage
            onNavigate={navigate}
            onOpenLightbox={handleOpenLightbox}
          />
        ) : route === '/ownership' ? (
          <OwnershipPage onNavigate={navigate} />
        ) : route === '/register' ? (
          <RegisterPage onNavigate={navigate} />
        ) : route === '/track-record' ? (
          <TrackRecordPage
            onNavigate={navigate}
            onOpenLightbox={handleOpenLightbox}
          />
        ) : route === '/privacy' ? (
          <PrivacyPage onNavigate={navigate} />
        ) : route === '/thank-you' ? (
          <ThankYouPage onNavigate={navigate} />
        ) : (
          <HomePage
            onNavigate={navigate}
            onOpenLightbox={handleOpenLightbox}
          />
        )}
        <Footer onNavigate={navigate} />
      </div>
      <Lightbox
        state={lightboxState}
        onChangeIndex={(nextIndex) =>
          setLightboxState((prev) =>
            prev ? { ...prev, index: nextIndex } : null,
          )
        }
        onClose={() => setLightboxState(null)}
      />
    </>
  );
}
