import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Sun, Moon, Languages, MapPin, Menu, X } from 'lucide-react';
import { useTheme } from '../contexts/theme-context';
import { useLanguage } from '../contexts/language-context';
import { Button } from './ui/button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { mode, toggleMode, setIsThemePanelOpen } = useTheme();
  const { language, setLanguage, t, dir } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      // Detect active section
      const sections = ['home', 'gallery', 'featured', 'properties', 'lands', 'services', 'blog', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on escape key or outside click
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Element;
      // Don't close if clicking inside the nav
      if (isMobileMenuOpen && !target.closest('nav')) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('click', handleClickOutside);
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { key: 'nav.home', id: 'home', href: '#home' },
    { key: 'nav.gallery', id: 'gallery', href: '#gallery' },
    { key: 'nav.featured', id: 'featured', href: '#featured' },
    { key: 'nav.properties', id: 'properties', href: '#properties' },
    { key: 'nav.lands', id: 'lands', href: '#lands' },
    { key: 'nav.services', id: 'services', href: '#services' },
    { key: 'nav.blog', id: 'blog', href: '#blog' },
    { key: 'nav.contact', id: 'contact', href: '#contact' },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'backdrop-blur-md border-b border-border/50 shadow-lg' 
          : 'bg-transparent'
      }`}
      style={{
        backgroundColor: isScrolled 
          ? `color-mix(in srgb, var(--background) 90%, var(--primary) 10%)`
          : 'transparent'
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ 
              scale: 1.08,
              x: 5,
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.querySelector('#home');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <motion.div 
              className="relative w-10 h-10 bg-primary rounded-xl flex items-center justify-center overflow-hidden shadow-lg"
              animate={{ 
                rotateY: [0, 360],
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
              whileHover={{
                rotateY: [0, 180, 360],
                scale: 1.1,
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                transition: { 
                  duration: 0.6, 
                  ease: "easeInOut",
                  repeat: 0
                }
              }}
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{
                  scale: 1.3,
                  rotate: [0, -15, 15, 0],
                  transition: { duration: 0.4 }
                }}
              >
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </motion.div>
              
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 bg-primary/20 rounded-xl"
                initial={{ opacity: 0, scale: 0.5 }}
                whileHover={{ 
                  opacity: [0, 1, 0], 
                  scale: [0.5, 1.5, 2],
                  transition: { duration: 0.6, ease: "easeOut" }
                }}
              />
            </motion.div>
            <motion.div 
              className="flex flex-col"
              whileHover={{
                y: -2,
                transition: { duration: 0.3 }
              }}
            >
              <motion.span 
                className="text-lg font-bold text-primary leading-tight cursor-pointer relative"
                whileHover={{
                  scale: 1.08,
                  textShadow: "0 0 15px color-mix(in srgb, var(--primary) 40%, transparent)",
                  transition: { duration: 0.3 }
                }}
                style={{
                  background: `linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, transparent) 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text'
                }}
              >
                Premium
              </motion.span>
              <motion.span 
                className="text-sm text-foreground leading-tight cursor-pointer relative"
                whileHover={{
                  scale: 1.08,
                  x: 3,
                  textShadow: "0 0 10px color-mix(in srgb, var(--foreground) 30%, transparent)",
                  transition: { duration: 0.3, delay: 0.1 }
                }}
                style={{
                  background: `linear-gradient(135deg, var(--foreground) 0%, color-mix(in srgb, var(--foreground) 60%, transparent) 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text'
                }}
              >
                Real Estate
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Navigation Items - Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Active section borders */}
                  {isActive && (
                    <>
                      <motion.div
                        className="absolute top-0 left-0 right-0 h-0.5 bg-primary"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      />
                    </>
                  )}
                  
                  <motion.button
                    className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer relative overflow-hidden ${
                      isActive 
                        ? 'text-primary bg-primary/10' 
                        : 'text-foreground hover:text-primary hover:bg-primary/5'
                    }`}
                    onClick={() => {
                      const element = document.querySelector(item.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      y: -2
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Hover background effect */}
                    <motion.div
                      className="absolute inset-0 bg-primary/10 rounded-md"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                    
                    <motion.span 
                      className="relative z-10 font-medium"
                      whileHover={{
                        textShadow: isActive 
                          ? "0 0 12px color-mix(in srgb, var(--primary) 50%, transparent)"
                          : "0 0 8px color-mix(in srgb, var(--primary) 30%, transparent)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      {t(item.key)}
                    </motion.span>
                  </motion.button>
                </motion.div>
              );
            })}
          </div>

          {/* Hamburger Menu Button - Only for small screens */}
          <div className="md:hidden">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="hover:bg-accent/50 cursor-pointer"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="gap-2 hover:bg-accent/50 cursor-pointer"
              >
                <Languages className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {language === 'ar' ? 'EN' : 'العربية'}
                </span>
              </Button>
            </motion.div>

            {/* Theme Toggle */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMode}
                className="hover:bg-accent/50 cursor-pointer"
              >
                {mode === 'light' ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </Button>
            </motion.div>

            {/* Theme Panel Toggle */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsThemePanelOpen(true)}
                className="hover:bg-accent/50 cursor-pointer"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation - Tablet size with wrapped nav items */}
      <div className="hidden md:flex lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-center gap-2 py-2 px-4 w-full">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.key}
                className={`py-2 px-4 rounded-lg transition-all duration-300 cursor-pointer relative ${
                  isActive 
                    ? 'text-primary bg-primary/10' 
                    : 'text-foreground hover:text-primary hover:bg-primary/5'
                }`}
                onClick={() => {
                  const element = document.querySelector(item.href);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-0.5 bg-primary"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
                
                <span className="text-sm font-medium">{t(item.key)}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Hamburger Mobile Menu - Only for small screens */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-md border-b border-border/50 shadow-lg z-50"
            data-mobile-menu
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <motion.div 
              className="flex flex-col py-4 px-4 gap-2"
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              exit={{ y: -20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.key}
                    className={`py-3 px-4 rounded-lg transition-all duration-300 cursor-pointer relative ${
                      dir === 'rtl' ? 'text-right' : 'text-left'
                    } ${
                      isActive 
                        ? 'text-primary bg-primary/10' 
                        : 'text-foreground hover:text-primary hover:bg-primary/5'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      
                      // Close menu first
                      setIsMobileMenuOpen(false);
                      
                      // Then navigate with a small delay
                      setTimeout(() => {
                        const element = document.querySelector(item.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }, 300);
                    }}
                    initial={{ opacity: 0, x: dir === 'rtl' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        className={`absolute ${dir === 'rtl' ? 'right-0 rounded-l-full' : 'left-0 rounded-r-full'} top-0 bottom-0 w-1 bg-primary`}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    
                    <span className="font-medium">{t(item.key)}</span>
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}