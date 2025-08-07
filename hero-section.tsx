import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export function HeroSection() {
  const titleRef = useScrollAnimation();
  const subtitleRef = useScrollAnimation();
  const buttonsRef = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Professional barber at work" 
          className="w-full h-full object-cover parallax" 
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 
          ref={titleRef as any}
          className="text-5xl md:text-7xl font-bold mb-6 scroll-reveal"
          data-testid="hero-title"
        >
          Андрей Мастеров
          <span className="block text-white text-3xl md:text-4xl font-light mt-2">
            Премиальная Парикмахерская
          </span>
        </h1>
        
        <p 
          ref={subtitleRef as any}
          className="text-xl md:text-2xl text-gray-300 mb-8 scroll-reveal"
          data-testid="hero-subtitle"
        >
          15+ лет опыта • Индивидуальный подход • Премиальное качество
        </p>
        
        <div 
          ref={buttonsRef as any}
          className="flex flex-col sm:flex-row gap-4 justify-center scroll-reveal"
        >
          <button 
            onClick={() => scrollToSection('booking')}
            className="bg-navy-blue text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105"
            data-testid="button-booking"
          >
            Записаться на услугу
          </button>
          <button 
            onClick={() => scrollToSection('gallery')}
            className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-navy-blue hover:text-white hover:border-navy-blue transition-all"
            data-testid="button-gallery"
          >
            Посмотреть работы
          </button>
        </div>
      </div>
    </section>
  );
}
