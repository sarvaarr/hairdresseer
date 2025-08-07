import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export function ContactSection() {
  const titleRef = useScrollAnimation();
  const infoRef = useScrollAnimation();
  const imageRef = useScrollAnimation();

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <h2 ref={titleRef as any} className="text-4xl font-bold text-center mb-16 scroll-reveal" data-testid="contact-title">
          Контакты
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div ref={infoRef as any} className="scroll-reveal">
            <h3 className="text-2xl font-bold mb-8">Как нас найти</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <i className="fas fa-map-marker-alt text-white text-xl mr-4 mt-1"></i>
                <div>
                  <p className="font-semibold">Адрес</p>
                  <p className="text-gray-300" data-testid="contact-address">г. Москва, ул. Тверская, д. 15, стр. 1</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className="fas fa-phone text-white text-xl mr-4 mt-1"></i>
                <div>
                  <p className="font-semibold">Телефон</p>
                  <p className="text-gray-300" data-testid="contact-phone">+7 (495) 123-45-67</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className="fas fa-clock text-white text-xl mr-4 mt-1"></i>
                <div>
                  <p className="font-semibold">Время работы</p>
                  <p className="text-gray-300">Пн-Пт: 10:00 - 21:00</p>
                  <p className="text-gray-300">Сб-Вс: 11:00 - 19:00</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <i className="fas fa-envelope text-white text-xl mr-4 mt-1"></i>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-300" data-testid="contact-email">info@masterov-barber.ru</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h4 className="text-xl font-bold mb-4">Социальные сети</h4>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="bg-dark-gray p-3 rounded-lg hover:bg-navy-blue hover:text-white transition-all"
                  data-testid="social-instagram"
                >
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a 
                  href="#" 
                  className="bg-dark-gray p-3 rounded-lg hover:bg-navy-blue hover:text-white transition-all"
                  data-testid="social-telegram"
                >
                  <i className="fab fa-telegram text-xl"></i>
                </a>
                <a 
                  href="#" 
                  className="bg-dark-gray p-3 rounded-lg hover:bg-navy-blue hover:text-white transition-all"
                  data-testid="social-whatsapp"
                >
                  <i className="fab fa-whatsapp text-xl"></i>
                </a>
              </div>
            </div>
          </div>
          
          <div ref={imageRef as any} className="scroll-reveal">
            <img 
              src="https://pixabay.com/get/gaf81bd5c0eb32e036feb786271623725106124421a3c76e58059fbdce0806927cb07c67c0430896ac2c841aab7149ec460a5e80e16f63f7e8f62b9247a5bb7fc_1280.jpg" 
              alt="Фасад барбершопа" 
              className="rounded-lg shadow-lg w-full"
              data-testid="contact-storefront"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
