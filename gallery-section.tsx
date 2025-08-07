import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export function GallerySection() {
  const titleRef = useScrollAnimation();
  const worksRef = useScrollAnimation();
  const salonTitleRef = useScrollAnimation();
  const salonRef = useScrollAnimation();
  const workImages = [
    {
      src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Современная мужская стрижка"
    },
    {
      src: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Профессиональная стрижка бороды"
    },
    {
      src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Классическая мужская стрижка"
    }
  ];

  const salonImages = [
    {
      src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Роскошный интерьер барбершопа"
    },
    {
      src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Профессиональное оборудование барбershопа"
    },
    {
      src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Современное кресло барбера"
    },
    {
      src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Профессиональные инструменты барбера"
    }
  ];



  return (
    <>
      {/* Gallery Works Section */}
      <section id="gallery" className="py-20 bg-dark-gray">
        <div className="container mx-auto px-6">
          <h2 ref={titleRef as any} className="text-4xl font-bold text-center mb-16 scroll-reveal" data-testid="gallery-title">
            Галерея работ
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {workImages.map((image, index) => (
              <img 
                key={index}
                ref={worksRef as any}
                src={image.src}
                alt={image.alt}
                className="rounded-lg shadow-lg hover:transform hover:scale-105 transition-all scroll-reveal"
                data-testid={`gallery-work-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Salon Interior Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6">
          <h2 ref={salonTitleRef as any} className="text-4xl font-bold text-center mb-16 scroll-reveal" data-testid="salon-title">
            Наш салон
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {salonImages.map((image, index) => (
              <img 
                key={index}
                ref={salonRef as any}
                src={image.src}
                alt={image.alt}
                className="rounded-lg shadow-lg scroll-reveal"
                data-testid={`salon-image-${index}`}
              />
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
