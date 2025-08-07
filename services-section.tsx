import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export function ServicesSection() {
  const titleRef = useScrollAnimation();
  const servicesRef = useScrollAnimation();
  const packageRef = useScrollAnimation();

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const services = [
    {
      icon: "fas fa-cut",
      title: "Мужские стрижки",
      description: "Классические и современные стрижки с учетом формы лица и стиля жизни",
      price: "от 2000 ₽"
    },
    {
      icon: "fas fa-spa",
      title: "Расслабляющий массаж",
      description: "Массаж головы и воротниковой зоны для полного расслабления",
      price: "от 1500 ₽"
    },
    {
      icon: "fas fa-user-tie",
      title: "Чистка лица",
      description: "Глубокая очистка и уход за кожей лица для мужчин",
      price: "от 3000 ₽"
    },
    {
      icon: "fas fa-crown",
      title: "Уход за бородой",
      description: "Стрижка, моделирование и уход за бородой и усами",
      price: "от 1800 ₽"
    },
    {
      icon: "fas fa-scissors",
      title: "Мужской маникюр",
      description: "Профессиональный уход за руками и ногтями",
      price: "от 1200 ₽"
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div ref={titleRef as any} className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl font-bold mb-4" data-testid="services-title">Наши услуги</h2>
          <p className="text-xl text-gray-300">Профессиональные услуги для современных мужчин</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index}
              ref={servicesRef as any}
              className="bg-dark-gray rounded-lg p-8 hover:transform hover:scale-105 transition-all scroll-reveal flex flex-col"
              data-testid={`service-card-${index}`}
            >
              <i className={`${service.icon} text-white text-3xl mb-4`}></i>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-4 flex-grow">{service.description}</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-white font-bold text-xl">{service.price}</span>
                <button 
                  onClick={() => scrollToBooking()}
                  className="bg-navy-blue text-white px-4 py-2 rounded font-semibold text-sm hover:bg-blue-700 transition-all"
                  data-testid={`button-service-${index}`}
                >
                  Записаться
                </button>
              </div>
            </div>
          ))}
        </div>

        <div ref={packageRef as any} className="bg-gradient-to-r from-navy-blue to-blue-600 rounded-lg p-8 text-center scroll-reveal">
          <h3 className="text-3xl font-bold text-white mb-4" data-testid="package-title">
            Комплексный пакет "Gentleman"
          </h3>
          <p className="text-white text-lg mb-6">
            Стрижка + Уход за бородой + Чистка лица + Массаж
          </p>
          <div className="flex justify-center items-center space-x-4">
            <span className="text-2xl text-white line-through">8300 ₽</span>
            <span className="text-4xl font-bold text-white">6500 ₽</span>
            <span className="bg-white text-navy-blue px-3 py-1 rounded-full text-sm font-bold">-22%</span>
          </div>
          <button 
            onClick={scrollToBooking}
            className="bg-white text-navy-blue px-8 py-3 rounded-lg font-bold mt-6 hover:bg-gray-100 transition-all"
            data-testid="button-package-booking"
          >
            Записаться на пакет
          </button>
        </div>
      </div>
    </section>
  );
}
