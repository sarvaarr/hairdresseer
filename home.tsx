import { useEffect } from 'react';
import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { ServicesSection } from '@/components/services-section';
import { GallerySection } from '@/components/gallery-section';
import { ProcessSection } from '@/components/process-section';
import { BookingSection } from '@/components/booking-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { useParallax } from '@/hooks/use-scroll-animation';

export default function Home() {
  useParallax();

  useEffect(() => {
    // Initialize scroll reveal animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal').forEach(el => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-darker text-white">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <ProcessSection />
      <BookingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
