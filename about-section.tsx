import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export function AboutSection() {
  const textRef = useScrollAnimation();
  const imageRef = useScrollAnimation();

  return (
    <section id="about" className="py-20 bg-dark-gray">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={textRef as any} className="scroll-reveal">
            <h2 className="text-4xl font-bold mb-6" data-testid="about-title">О мастере</h2>
            <p className="text-lg text-gray-300 mb-6" data-testid="about-description">
              Андрей Мастеров — сертифицированный парикмахер-стилист с 15-летним опытом работы в индустрии красоты. 
              Специализируется на создании индивидуального образа для каждого клиента.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <i className="fas fa-award text-white text-xl mr-4"></i>
                <span>Сертифицированный мастер международного уровня</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-users text-white text-xl mr-4"></i>
                <span>Более 5000 довольных клиентов</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-star text-white text-xl mr-4"></i>
                <span>Постоянное обучение новым техникам</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-heart text-white text-xl mr-4"></i>
                <span>Индивидуальный подход к каждому клиенту</span>
              </div>
            </div>
          </div>
          
          <div ref={imageRef as any} className="scroll-reveal">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Андрей Мастеров - профессиональный парикмахер" 
              className="rounded-lg shadow-2xl w-full"
              data-testid="about-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
