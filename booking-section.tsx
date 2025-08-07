import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export function BookingSection() {
  const titleRef = useScrollAnimation();
  const formRef = useScrollAnimation();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    comment: ''
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest('POST', '/api/bookings', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Заявка отправлена!",
        description: "Мы свяжемся с вами в ближайшее время для подтверждения записи.",
      });
      setFormData({
        name: '',
        phone: '',
        service: '',
        date: '',
        comment: ''
      });
    },
    onError: () => {
      toast({
        title: "Ошибка",
        description: "Не удалось отправить заявку. Попробуйте еще раз.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service || !formData.date) {
      toast({
        title: "Заполните обязательные поля",
        description: "Имя, телефон, услуга и дата обязательны для заполнения.",
        variant: "destructive",
      });
      return;
    }
    bookingMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <section id="booking" className="py-20 bg-dark-gray">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 ref={titleRef as any} className="text-4xl font-bold text-center mb-8 scroll-reveal" data-testid="booking-title">
            Записаться на услугу
          </h2>
          <p ref={titleRef as any} className="text-xl text-gray-300 text-center mb-12 scroll-reveal">
            Выберите удобное время и получите персональную консультацию
          </p>
          
          <div ref={formRef as any} className="bg-black rounded-lg p-8 scroll-reveal">
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name" className="text-white font-semibold">Имя *</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ваше имя"
                  className="bg-dark-gray border-navy-blue text-white placeholder:text-gray-400 focus:ring-navy-blue mt-2"
                  data-testid="input-name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-white font-semibold">Телефон *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                  className="bg-dark-gray border-navy-blue text-white placeholder:text-gray-400 focus:ring-navy-blue mt-2"
                  data-testid="input-phone"
                  required
                />
              </div>

              <div>
                <Label htmlFor="service" className="text-white font-semibold">Услуга *</Label>
                <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                  <SelectTrigger className="bg-dark-gray border-navy-blue text-white mt-2" data-testid="select-service">
                    <SelectValue placeholder="Выберите услугу" />
                  </SelectTrigger>
                  <SelectContent className="bg-dark-gray border-navy-blue">
                    <SelectItem value="Мужская стрижка">Мужская стрижка</SelectItem>
                    <SelectItem value="Уход за бородой">Уход за бородой</SelectItem>
                    <SelectItem value="Чистка лица">Чистка лица</SelectItem>
                    <SelectItem value="Массаж">Массаж</SelectItem>
                    <SelectItem value="Мужской маникюр">Мужской маникюр</SelectItem>
                    <SelectItem value="Комплексный пакет">Комплексный пакет "Gentleman"</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="date" className="text-white font-semibold">Дата *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="bg-dark-gray border-navy-blue text-white focus:ring-navy-blue mt-2"
                  data-testid="input-date"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="comment" className="text-white font-semibold">Комментарий</Label>
                <Textarea
                  id="comment"
                  value={formData.comment}
                  onChange={(e) => handleInputChange('comment', e.target.value)}
                  placeholder="Дополнительные пожелания"
                  className="bg-dark-gray border-navy-blue text-white placeholder:text-gray-400 focus:ring-navy-blue h-24 mt-2"
                  data-testid="textarea-comment"
                />
              </div>

              <div className="md:col-span-2">
                <Button
                  type="submit"
                  disabled={bookingMutation.isPending}
                  className="w-full bg-navy-blue text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all disabled:opacity-50"
                  data-testid="button-submit-booking"
                >
                  {bookingMutation.isPending ? 'Отправка...' : 'Отправить заявку'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
