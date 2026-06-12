import { useEffect, useState } from 'react';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Cases', href: '#cases' },
  { label: 'System', href: '#system' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('#about');

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      const viewportMarker = window.scrollY + window.innerHeight * 0.35;
      const current = navItems.reduce((active, item) => {
        const section = document.querySelector(item.href);
        if (!section) return active;
        const top = section.getBoundingClientRect().top + window.scrollY;
        return top <= viewportMarker ? item.href : active;
      }, navItems[0].href);
      setActiveSection(current);
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/92 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a className="text-lg font-black tracking-normal" href="#hero">
          黄琦 / 77
        </a>
        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className={`nav-link rounded-full border px-4 py-2 text-sm font-bold ${
                activeSection === item.href
                  ? 'border-ink bg-pop text-ink'
                  : 'border-transparent text-graphite hover:border-ink hover:bg-pop hover:text-ink'
              }`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          className="rounded-full border-2 border-ink bg-ink px-4 py-2 text-sm font-black text-paper"
          href="#contact"
        >
          联系我
        </a>
      </nav>
    </header>
  );
}
