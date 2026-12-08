import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import Avatar from './Avatar';

const credentials = [
  { name: 'OSWE — OffSec Web Expert', image: 'oswe.svg', className: 'badge-oswe', url: 'https://credentials.offsec.com/a38997a8-d36d-4189-9410-79337f9f61fc#acc.Lql5tjMN' },
  { name: 'OSCP — Offensive Security Certified Professional', image: 'oscp.png', className: 'badge-oscp', url: 'https://www.credential.net/03fc5a83-a1a1-4f13-b9e1-39cab3fe37e2' },
  { name: 'OSEP — OffSec Experienced Penetration Tester', image: 'osep.svg', className: 'badge-osep', url: 'https://credentials.offsec.com/33bbf414-c222-4b6c-ba28-d04bca40b309' },
];
export default function HeroSection() {
  return <section className="studio" aria-labelledby="name-title">
    <div className="intro shell">
      <div className="hero-scene">
        <h1 id="name-title" aria-label="Justin Soon"><span className="given-name">Justin</span> <span className="family-name">Soon<span className="name-stop">.</span></span></h1>
        <Avatar />
      </div>
      <div className="intro-description">
        <div className="intro-copy"><p>I break systems to understand their weaknesses. Then I build secure systems and AI tools with what I learn.</p><p className="practice"><i aria-hidden="true" />Offensive security & AI systems</p></div>
        <div className="intro-links">
          <Link className="work-jump" to="/#projects">Explore my work <ArrowDown size={17} aria-hidden="true" /></Link>
          <ul className="qualifications" aria-label="OffSec certifications">{credentials.map((item) => <li key={item.name}><a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${item.name} credential`}><img className={item.className} src={`/design/${item.image}`} alt={item.name} width="70" height="78" /></a></li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}
