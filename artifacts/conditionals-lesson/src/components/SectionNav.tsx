import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'second', label: '2nd' },
  { id: 'third', label: '3rd' },
  { id: 'mixed', label: 'Mixed' },
  { id: 'video', label: 'Video' },
  { id: 'quiz', label: 'Quiz' }
];

export function SectionNav() {
  const [activeSection, setActiveSection] = useState('second');

  useEffect(() => {
    const observers = sections.map(section => {
      const element = document.getElementById(section.id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(section.id);
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(element);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-40">
      <div className="bg-card/80 backdrop-blur-lg border border-border rounded-full px-6 py-3 shadow-lg">
        <div className="flex items-center gap-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="relative px-4 py-2 text-sm font-medium transition-colors"
              data-testid={`nav-${section.id}`}
            >
              {activeSection === section.id && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute inset-0 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className={`relative z-10 ${
                activeSection === section.id ? 'text-primary-foreground' : 'text-foreground'
              }`}>
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
