import { Link, useLocation } from 'react-router-dom';
import { Github } from 'lucide-react';
import { SECTIONS, sectionFromPath } from '@/data/sections';

const betterGovSites = [
  { name: 'About BetterGov.ph', url: 'https://about.bettergov.ph' },
];

/** Site strip, brand row and section nav. See DESIGN.md › Layout. */
export function Header() {
  const active = sectionFromPath(useLocation().pathname);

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
              href="https://github.com/bettergovph/ph-tax-directory"
              target="_blank"
              rel="noopener noreferrer"
              className="site-header-source ds-button ds-button-solid"
            >
              <Github className="size-4" aria-hidden />
              Contribute
              <span aria-hidden="true">↗</span>
            </a>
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
      </header>
    </>
  );
}
