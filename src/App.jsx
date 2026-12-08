import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ProjectDetail from './pages/ProjectDetail';
import Notes from './pages/Notes';
import Archive from './pages/Archive';
import { studies } from './data/studies';
import { projects } from './data/content';

function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const previous = useRef(key);
  useEffect(() => {
    const project = [...studies, ...projects].find((item) => pathname === `/project/${item.slug}`);
    const title = pathname === '/' ? 'Justin Soon — Offensive security & AI systems' : `${project?.title || (pathname === '/notes' ? 'Notes' : pathname === '/archive' ? 'Project archive' : 'Page not found')} — Justin Soon`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', project?.summary || project?.description || 'Justin Soon: penetration testing, offensive security, and building secure systems and AI tools. Selected work, research, and notes.');
    let anchor = '';
    try { anchor = decodeURIComponent(hash.slice(1)); } catch { /* Invalid fragment: use the page heading. */ }
    const target = document.getElementById(anchor || 'main-content');
    if (previous.current !== key || hash) target?.focus({ preventScroll: true });
    if (hash && target) target.scrollIntoView(); else window.scrollTo(0, 0);
    previous.current = key;
  }, [pathname, hash, key]);
  return null;
}

function HomePage() { return <><HeroSection /><ProjectsSection /><ExperienceSection /></>; }
function NotFound() { return <div className="notes shell"><h1>Page not found<span>.</span></h1><div><p>That page isn’t in this collection.</p><Link className="text-action" to="/#projects">Browse selected work</Link></div></div>; }

export default function App() {
  return <BrowserRouter>
    <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>Skip to content</a>
    <Navbar /><RouteEffects />
    <main id="main-content" tabIndex="-1"><Routes>
      <Route path="/" element={<HomePage />} /><Route path="/project/:slug" element={<ProjectDetail />} />
      <Route path="/notes" element={<Notes />} /><Route path="/archive" element={<Archive />} /><Route path="*" element={<NotFound />} />
    </Routes></main>
    <ContactSection />
  </BrowserRouter>;
}
