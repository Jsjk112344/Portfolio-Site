import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const { pathname } = useLocation();
  return <header className={pathname === '/' ? 'home-head' : 'page-head'}>
    <div className="site-head shell">
      <Link className="signature" to="/" aria-label="Justin Soon home">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path d="M1 18 18 9l13 5-17 10z" fill="#ef5c34" /><path d="M1 13 18 4l13 5-17 10zM1 23l13 5 17-10v3L14 31 1 26z" fill="currentColor" /></svg>
        <span>Justin Soon</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link to="/#projects" aria-current={pathname.startsWith('/project/') || pathname === '/archive' ? 'page' : undefined}>Work</Link>
        <Link to="/#experience">Profile</Link>
        <Link to="/notes" aria-current={pathname === '/notes' ? 'page' : undefined}>Notes</Link>
        <Link className="contact-link" to={`${pathname}#contact`}>Contact <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </nav>
    </div>
  </header>;
}
