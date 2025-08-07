import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export function ProcessSection() {
  const titleRef = useScrollAnimation();
  const stepsRef = useScrollAnimation();

  const steps = [
    {
      number: 1,
      title: "Консультация",
      description: "Обсуждаем ваши пожелания и подбираем подходящий стиль"
    },
    {
      number: 2,
      title: "Подготовка",
      description: "Мытье головы с использованием премиальной косметики"
    },
    {
      number: 3,
      title: "Стрижка",
      description: "Создание идеальной формы с учетом ваших особенностей"
    },
    {
      number: 4,
      title: "Финиш",
      description: "Укладка и финальное оформление вашего образа"
    }
  ];

  return (
    <section id="process" className="py-20 bg-dark-gray">
      <div className="container mx-auto px-6">
        <h2 ref={titleRef as any} className="text-4xl font-bold text-center mb-16 scroll-reveal" data-testid="process-title">
          Как проходит процедура
        </h2>
        
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} ref={stepsRef as any} className="text-center scroll-reveal" data-testid={`process-step-${index}`}>
              <div className="bg-navy-blue text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-gray-300">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
