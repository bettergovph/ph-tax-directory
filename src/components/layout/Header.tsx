import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Github, Menu, X } from 'lucide-react';
import { SECTIONS, matchSection } from '@/data/sections';

const REPOSITORY = 'https://github.com/bettergovph/ph-tax-directory';

const betterGovSites = [
  { name: 'About BetterGov.ph', url: 'https://about.bettergov.ph' },
];

/**
 * Site strip, brand row and section nav. See DESIGN.md › Layout.
 * Below `lg` the nav row and Contribute button collapse into a Menu button,
 * matching BetterGov.ph's masthead (bettergov src/components/v2/layout/MobileMenu.tsx).
 */
export function Header() {
  const { pathname } = useLocation();
  // No tab is active on a 404.
  const active = matchSection(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the menu after navigating.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="site-strip on-navy">
        <p className="ds-container">
          A volunteer project by <a href="https://bettergov.ph/" target="_blank" rel="noopener noreferrer">BetterGov.ph</a>
        </p>
      </div>
      <header className="site-header">
        <div className="ds-container">
          <div className="site-header-brand">
            <Link to="/" className="site-brand" aria-label="PH Tax Directory home">
              <img src="https://assets.bettergov.ph/logos/svg/icon-primary.svg" width={48} height={48} alt="" />
              <span className="site-brand-copy">
                <strong>PH Tax Directory</strong>
                <span>Open source tax calculators and directory</span>
              </span>
            </Link>
            <a
              href={REPOSITORY}
              target="_blank"
              rel="noopener noreferrer"
              className="site-header-source ds-button ds-button-solid max-lg:hidden"
            >
              <Github className="size-4" aria-hidden />
              Contribute
              <span aria-hidden="true">↗</span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="site-menu-toggle ds-button ds-button-ghost ds-button-sm lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="site-mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
              Menu
            </button>
          </div>
          <nav aria-label="Main navigation" className="site-nav">
            <div className="site-nav-main">
              {SECTIONS.map(({ id, name, shortName, path, icon: Icon }) => (
                <Link key={id} to={path} aria-current={active === id ? 'page' : undefined}>
                  <Icon aria-hidden />
                  <span className="xl:hidden">{shortName}</span>
                  <span className="hidden xl:inline">{name}</span>
                </Link>
              ))}
            </div>
            <div className="site-nav-related">
              {betterGovSites.map(({ name, url }) => (
                <a key={url} href={url}>{name}<span aria-hidden="true">↗</span></a>
              ))}
            </div>
          </nav>
        </div>

        {menuOpen && (
          <div id="site-mobile-menu" className="site-mobile-menu">
            <div className="ds-container">
              <nav aria-label="Main navigation" className="site-mobile-menu-list">
                {SECTIONS.map(({ id, name, path }) => (
                  <Link key={id} to={path} aria-current={active === id ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                    {name}
                  </Link>
                ))}
              </nav>
              <nav aria-label="More links" className="site-mobile-menu-utility">
                <a href={REPOSITORY} target="_blank" rel="noopener noreferrer">
                  <Github className="size-4" aria-hidden />
                  Contribute<span aria-hidden="true">↗</span>
                </a>
                {betterGovSites.map(({ name, url }) => (
                  <a key={url} href={url}>{name}<span aria-hidden="true">↗</span></a>
                ))}
              </nav>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
