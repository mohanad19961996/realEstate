import React from 'react';
import { useLanguage } from '../../contexts/language-context';
import { ScrollAnimation } from '../scroll-animation';
import { Card } from '../ui/card';
import { ProfessionalButton } from '../ui/professional-button';
import { 
  Phone, 
  Mail, 
  MapPin,
  MessageSquare
} from 'lucide-react';

export function MiniContactSection() {
  const { language } = useLanguage();

  return (
    <section id="contact" className="py-16 bg-accent/20">
      <div className="container mx-auto px-4">
        <ScrollAnimation animationType="fadeIn" className="text-center">
          <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-card/80 backdrop-blur-sm border border-primary/20">
            {/* Header */}
            <div className="mb-8">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              
              <h1 className="mb-4 text-3xl md:text-4xl">
                {language === 'ar' ? 'تواصل معنا' : 'Get In Touch'}
              </h1>
              
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'فريقنا المتخصص جاهز لمساعدتك في العثور على العقار المثالي'
                  : 'Our specialized team is ready to help you find the perfect property'
                }
              </p>
            </div>

            {/* Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Phone */}
              <div className="text-center p-6 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors">
                <div className="inline-flex p-3 bg-primary/10 rounded-full mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">
                  {language === 'ar' ? 'اتصل بنا' : 'Call Us'}
                </h3>
                <p className="text-primary font-bold">+966 50 123 4567</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {language === 'ar' ? 'متاح 24/7' : '24/7 Available'}
                </p>
              </div>

              {/* Email */}
              <div className="text-center p-6 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors">
                <div className="inline-flex p-3 bg-primary/10 rounded-full mb-4">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">
                  {language === 'ar' ? 'راسلنا' : 'Email Us'}
                </h3>
                <p className="text-primary font-bold">info@realestate.com</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {language === 'ar' ? 'رد سريع' : 'Quick Response'}
                </p>
              </div>

              {/* Address */}
              <div className="text-center p-6 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors">
                <div className="inline-flex p-3 bg-primary/10 rounded-full mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">
                  {language === 'ar' ? 'زرنا' : 'Visit Us'}
                </h3>
                <p className="text-primary font-bold">
                  {language === 'ar' ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia'}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {language === 'ar' ? 'شارع الملك فهد' : 'King Fahd Road'}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ProfessionalButton size="lg" className="px-8">
                <Phone className="w-5 h-5 mr-2" />
                {language === 'ar' ? 'اتصل الآن' : 'Call Now'}
              </ProfessionalButton>
              
              <ProfessionalButton variant="outline" size="lg" className="px-8">
                <Mail className="w-5 h-5 mr-2" />
                {language === 'ar' ? 'أرسل رسالة' : 'Send Message'}
              </ProfessionalButton>
            </div>
          </Card>
        </ScrollAnimation>
      </div>
    </section>
  );
}