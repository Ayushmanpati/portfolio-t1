import { motion } from 'framer-motion';

export default function Navbar({ activeSection, currentView, onViewHome }) {
  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (e, id) => {
    if (currentView !== 'home') {
      e.preventDefault();
      // Go back to home page first, then scroll
      onViewHome(id);
    }
  };

  return (
    <motion.div 
      className="navbar-wrapper"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.6 }}
    >
      <header className="navbar">
        <a 
          href="#top" 
          className="navbar-logo"
          onClick={(e) => handleNavClick(e, 'top')}
        >
          NIKHILA
        </a>
        <nav className="navbar-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`navbar-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>
    </motion.div>
  );
}
