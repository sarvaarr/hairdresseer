export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-darker py-12 border-t border-dark-gray">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4" data-testid="footer-brand">Андрей Мастеров</h3>
            <p className="text-gray-400">
              Премиальная парикмахерская для современных мужчин. Качество и стиль в каждой детали.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Услуги</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-navy-blue transition-colors text-left"
                  data-testid="footer-service-haircuts"
                >
                  Мужские стрижки
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-navy-blue transition-colors text-left"
                  data-testid="footer-service-beard"
                >
                  Уход за бородой
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-navy-blue transition-colors text-left"
                  data-testid="footer-service-facial"
                >
                  Чистка лица
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-navy-blue transition-colors text-left"
                  data-testid="footer-service-massage"
                >
                  Массаж
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Информация</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="hover:text-navy-blue transition-colors text-left"
                  data-testid="footer-about"
                >
                  О нас
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-navy-blue transition-colors text-left"
                  data-testid="footer-prices"
                >
                  Цены
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-navy-blue transition-colors text-left"
                  data-testid="footer-contacts"
                >
                  Контакты
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('booking')}
                  className="hover:text-navy-blue transition-colors text-left"
                  data-testid="footer-booking"
                >
                  Записаться
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Контакты</h4>
            <div className="space-y-2 text-gray-400">
              <p data-testid="footer-phone">+7 (495) 123-45-67</p>
              <p data-testid="footer-email">info@masterov-barber.ru</p>
              <p data-testid="footer-address">г. Москва, ул. Тверская, 15</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-dark-gray mt-8 pt-8 text-center text-gray-500">
          <p data-testid="footer-copyright">&copy; 2024 Андрей Мастеров. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
