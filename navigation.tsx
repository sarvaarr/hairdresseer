import { useState, useEffect } from 'react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black' : 'bg-black/90'
      } backdrop-blur-sm`}
      data-testid="navigation"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="text-2xl font-bold text-white cursor-pointer"
            onClick={() => scrollToSection('home')}
            data-testid="logo"
          >
            Андрей Мастеров
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="hover:text-navy-blue transition-colors"
              data-testid="nav-home"
            >
              Главная
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="hover:text-navy-blue transition-colors"
              data-testid="nav-about"
            >
              О мне
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="hover:text-navy-blue transition-colors"
              data-testid="nav-services"
            >
              Услуги
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="hover:text-navy-blue transition-colors"
              data-testid="nav-gallery"
            >
              Галерея
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="hover:text-navy-blue transition-colors"
              data-testid="nav-contact"
            >
              Контакты
            </button>
            <button 
              onClick={() => scrollToSection('booking')}
              className="bg-navy-blue text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all"
              data-testid="nav-booking"
            >
              Записаться
            </button>
          </div>
          
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-dark-gray">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-left hover:text-navy-blue transition-colors"
              >
                Главная
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-left hover:text-navy-blue transition-colors"
              >
                О мне
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-left hover:text-navy-blue transition-colors"
              >
                Услуги
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="text-left hover:text-navy-blue transition-colors"
              >
                Галерея
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left hover:text-navy-blue transition-colors"
              >
                Контакты
              </button>
              <button 
                onClick={() => scrollToSection('booking')}
                className="bg-navy-blue text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all text-left"
              >
                Записаться
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
