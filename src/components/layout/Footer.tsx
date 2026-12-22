import { Link } from 'react-router-dom';
import { SECTIONS } from '@/data/sections';

const repository = 'https://github.com/bettergovph/ph-tax-directory';

export function Footer() {
  return (
    <footer className="site-footer on-navy">
      <div className="ds-container">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <a href="https://bettergov.ph/" target="_blank" rel="noopener noreferrer" className="site-footer-logo-link">
              <img src="https://assets.bettergov.ph/logos/svg/icon-white.svg" alt="" width={34} height={34} loading="lazy" />
              BetterGov.ph
            </a>
            <p className="site-footer-description">
              Open source tax calculators and a directory of Philippine tax obligations, forms and deadlines. For general information only.
            </p>
            <a href={repository} target="_blank" rel="noopener noreferrer" className="site-footer-source">Source code</a>
          </div>
          <nav aria-label="Explore" className="site-footer-nav">
            <p className="site-footer-heading">Explore</p>
            <ul className="site-footer-links">
              {SECTIONS.map(({ id, name, path }) => (
                <li key={id}><Link to={path}>{name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Resources" className="site-footer-nav">
            <p className="site-footer-heading">Resources</p>
            <ul className="site-footer-links">
              <li><a href="https://www.bir.gov.ph/" target="_blank" rel="noopener noreferrer">Bureau of Internal Revenue</a></li>
              <li><a href="https://customs.gov.ph/" target="_blank" rel="noopener noreferrer">Bureau of Customs</a></li>
              <li><a href="https://bettergov.ph/" target="_blank" rel="noopener noreferrer">BetterGov.ph Portal</a></li>
              <li><a href="https://discord.com/invite/5xBQmjWm" target="_blank" rel="noopener noreferrer">Join the community</a></li>
            </ul>
          </nav>
        </div>
        <div className="site-footer-bottom">
          <p>Not official tax advice. Confirm with the BIR or a licensed professional.</p>
          <p>PH Tax Directory · <a href={`${repository}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">MIT code license</a></p>
        </div>
      </div>
    </footer>
  );
}
