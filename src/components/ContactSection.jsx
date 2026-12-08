import { ArrowUpRight, Mail } from 'lucide-react';
import { siteConfig } from '../data/content';

export default function ContactSection() {
  return <footer id="contact" className="site-foot" tabIndex="-1">
    <div className="foot-grid shell"><div><h2>Get in touch<span>.</span></h2>
      <a className="email-link" href={`mailto:${siteConfig.email}`}><Mail size={18} aria-hidden="true" />{siteConfig.email}</a></div>
      <div className="foot-links"><a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a><a href={siteConfig.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></div>
    </div>
  </footer>;
}
