'use client';

import React, { useState } from 'react';
import { useLanguage } from '../../contexts/language-context';
import { ScrollAnimation } from '../scroll-animation';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ProfessionalButton } from '../ui/professional-button';
import { OptimizedImage } from '../ui/optimized-image';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Users,
  Building,
  Globe,
  Calendar,
  Headphones,
  Shield,
  CheckCircle,
  Star,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';

interface ContactInfo {
  id: number;
  title: string;
  titleAr: string;
  value: string;
  valueAr: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  descriptionAr: string;
}

interface Office {
  id: number;
  name: string;
  nameAr: string;
  address: string;
  addressAr: string;
  phone: string;
  email: string;
  hours: string;
  hoursAr: string;
  image: string;
  isMain: boolean;
}

const contactInfo: ContactInfo[] = [
  {
    id: 1,
    title: "Phone Support",
    titleAr: "الدعم الهاتفي",
    value: "+1 (555) 123-4567",
    valueAr: "+1 (555) 123-4567",
    icon: <Phone className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-500",
    description: "24/7 Available",
    descriptionAr: "متاح 24/7"
  },
  {
    id: 2,
    title: "Email Support",
    titleAr: "الدعم عبر البريد",
    value: "info@realestate.com",
    valueAr: "info@realestate.com",
    icon: <Mail className="w-6 h-6" />,
    color: "from-emerald-500 to-teal-500",
    description: "Quick Response",
    descriptionAr: "استجابة سريعة"
  },
  {
    id: 3,
    title: "Main Office",
    titleAr: "المكتب الرئيسي",
    value: "123 Business Ave, NYC",
    valueAr: "123 شارع الأعمال، نيويورك",
    icon: <MapPin className="w-6 h-6" />,
    color: "from-purple-500 to-pink-500",
    description: "Visit Us",
    descriptionAr: "زرنا"
  },
  {
    id: 4,
    title: "Working Hours",
    titleAr: "ساعات العمل",
    value: "Mon - Fri: 9AM - 6PM",
    valueAr: "الإثنين - الجمعة: 9ص - 6م",
    icon: <Clock className="w-6 h-6" />,
    color: "from-orange-500 to-red-500",
    description: "Always Here",
    descriptionAr: "دائماً هنا"
  }
];

const offices: Office[] = [
  {
    id: 1,
    name: "New York Headquarters",
    nameAr: "المقر الرئيسي نيويورك",
    address: "123 Business Avenue, Manhattan, NY 10001",
    addressAr: "123 شارع الأعمال، مانهاتن، نيويورك 10001",
    phone: "+1 (555) 123-4567",
    email: "nyc@realestate.com",
    hours: "Monday - Friday: 9:00 AM - 6:00 PM",
    hoursAr: "الإثنين - الجمعة: 9:00 صباحاً - 6:00 مساءً",
    image: "https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc1NzI0NzczM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isMain: true
  },
  {
    id: 2,
    name: "Los Angeles Branch",
    nameAr: "فرع لوس أنجلوس",
    address: "456 Sunset Boulevard, Beverly Hills, CA 90210",
    addressAr: "456 بوليفارد الغروب، بيفرلي هيلز، كاليفورنيا 90210",
    phone: "+1 (555) 987-6543",
    email: "la@realestate.com",
    hours: "Monday - Friday: 8:00 AM - 7:00 PM",
    hoursAr: "الإثنين - الجمعة: 8:00 صباحاً - 7:00 مساءً",
    image: "https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc1NzI0NzczM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isMain: false
  }
];

export function ContactSection() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    contactMethod: 'email'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        contactMethod: 'email'
      });
    }, 3000);
  };

  const ContactInfoCard = ({ info, index }: { info: ContactInfo; index: number }) => {
    return (
      <ScrollAnimation 
        animationType="slideIn" 
        direction={index % 2 === 0 ? 'left' : 'right'}
        delay={index * 0.1}
        className="group h-full"
      >
        <Card className="relative overflow-hidden bg-gradient-to-br from-card to-card/80 border-2 border-border/20 hover:border-primary/40 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl h-full p-8 text-center">
          {/* Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
          
          {/* Icon Container */}
          <div className={`inline-flex p-6 rounded-full bg-gradient-to-br ${info.color} mb-6 text-white transform group-hover:scale-110 transition-transform duration-500`}>
            {info.icon}
          </div>

          {/* Content */}
          <div className="relative z-10 space-y-4">
            <h3 className="text-xl font-semibold">
              {language === 'ar' ? info.titleAr : info.title}
            </h3>
            
            <p className="text-2xl font-bold text-primary">
              {language === 'ar' ? info.valueAr : info.value}
            </p>
            
            <p className="text-muted-foreground">
              {language === 'ar' ? info.descriptionAr : info.description}
            </p>
          </div>
        </Card>
      </ScrollAnimation>
    );
  };

  const OfficeCard = ({ office, index }: { office: Office; index: number }) => {
    return (
      <ScrollAnimation 
        animationType="slideIn" 
        direction={index % 2 === 0 ? 'left' : 'right'}
        delay={index * 0.15}
        className="group h-full"
      >
        <Card className={`relative overflow-hidden bg-card border-2 border-border/20 hover:border-primary/30 transition-all duration-500 transform hover:scale-[1.02] hover:shadow-2xl h-full ${
          office.isMain ? 'ring-2 ring-primary/20' : ''
        }`}>
          {/* Main Office Badge */}
          {office.isMain && (
            <div className="absolute top-4 right-4 z-20">
              <Badge className="bg-primary text-primary-foreground border-0 flex items-center gap-1 px-3 py-1">
                <Building className="w-3 h-3" />
                {language === 'ar' ? 'المقر الرئيسي' : 'Main Office'}
              </Badge>
            </div>
          )}

          {/* Image */}
          <div className="relative h-64 overflow-hidden">
            <OptimizedImage
              src={office.image}
              alt={language === 'ar' ? office.nameAr : office.name}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Office Name Overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white text-xl font-bold mb-2">
                {language === 'ar' ? office.nameAr : office.name}
              </h3>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium mb-1">
                  {language === 'ar' ? 'العنوان' : 'Address'}
                </p>
                <p className="text-muted-foreground">
                  {language === 'ar' ? office.addressAr : office.address}
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <span className="font-medium">{office.phone}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="font-medium">{office.email}</span>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="font-medium">
                  {language === 'ar' ? office.hoursAr : office.hours}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <ProfessionalButton variant="outline" size="sm" className="flex-1">
                <MapPin className="w-4 h-4 mr-2" />
                {language === 'ar' ? 'عرض الخريطة' : 'View Map'}
              </ProfessionalButton>
              
              <ProfessionalButton size="sm" className="flex-1">
                <Phone className="w-4 h-4 mr-2" />
                {language === 'ar' ? 'اتصل بنا' : 'Call Us'}
              </ProfessionalButton>
            </div>
          </div>
        </Card>
      </ScrollAnimation>
    );
  };

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 4px 4px, currentColor 2px, transparent 0)`,
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <ScrollAnimation animationType="fadeIn" className="text-center mb-20">
          <div className="space-y-6">
            <Badge variant="outline" className="mx-auto border-primary/30 text-primary">
              <MessageSquare className="w-4 h-4 mr-2" />
              {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-bold max-w-4xl mx-auto">
              {language === 'ar' 
                ? 'دعنا نحول أحلامك العقارية إلى واقع' 
                : "Let's Turn Your Real Estate Dreams Into Reality"
              }
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {language === 'ar' 
                ? 'فريق من الخبراء المتخصصين جاهز لمساعدتك في كل خطوة من رحلتك العقارية مع الالتزام بأعلى معايير الخدمة والاحترافية'
                : 'A team of specialized experts ready to help you at every step of your real estate journey with a commitment to the highest standards of service and professionalism'
              }
            </p>
          </div>
        </ScrollAnimation>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {contactInfo.map((info, index) => (
            <ContactInfoCard key={info.id} info={info} index={index} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Contact Form */}
          <ScrollAnimation animationType="slideIn" direction="left" delay={0.3}>
            <Card className="p-8 bg-gradient-to-br from-card to-card/90 border-2 border-border/20">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Send className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold">
                    {language === 'ar' ? 'أرسل لنا رسالة' : 'Send Us a Message'}
                  </h2>
                </div>
                <p className="text-muted-foreground">
                  {language === 'ar' 
                    ? 'املأ النموذج أدناه وسيتواصل معك فريقنا في أسرع وقت ممكن'
                    : 'Fill out the form below and our team will get back to you as soon as possible'
                  }
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex p-6 bg-green-500/10 rounded-full mb-6">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-600 mb-4">
                    {language === 'ar' ? 'تم الإرسال بنجاح!' : 'Message Sent Successfully!'}
                  </h3>
                  <p className="text-muted-foreground">
                    {language === 'ar' 
                      ? 'شكراً لك! سيتواصل معك فريقنا قريباً جداً.'
                      : 'Thank you! Our team will contact you very soon.'
                    }
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {language === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                        required
                        className="w-full"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {language === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
                        required
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder={language === 'ar' ? 'أدخل رقم هاتفك' : 'Enter your phone number'}
                        className="w-full"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {language === 'ar' ? 'طريقة التواصل المفضلة' : 'Preferred Contact Method'}
                      </label>
                      <select
                        name="contactMethod"
                        value={formData.contactMethod}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-border/30 bg-background focus:border-primary focus:outline-none transition-colors"
                      >
                        <option value="email">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</option>
                        <option value="phone">{language === 'ar' ? 'الهاتف' : 'Phone'}</option>
                        <option value="both">{language === 'ar' ? 'كلاهما' : 'Both'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'ar' ? 'الموضوع *' : 'Subject *'}
                    </label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder={language === 'ar' ? 'ما يخص طلبك' : 'What is this regarding?'}
                      required
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'ar' ? 'الرسالة *' : 'Message *'}
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                      required
                      rows={6}
                      className="w-full resize-none"
                    />
                  </div>

                  <ProfessionalButton 
                    type="submit" 
                    size="lg" 
                    className="w-full group" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        {language === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
                      </div>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                        {language === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
                      </>
                    )}
                  </ProfessionalButton>
                </form>
              )}
            </Card>
          </ScrollAnimation>

          {/* Quick Actions & Support */}
          <ScrollAnimation animationType="slideIn" direction="right" delay={0.4}>
            <div className="space-y-8">
              {/* Quick Actions */}
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/3 border-primary/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Headphones className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">
                    {language === 'ar' ? 'دعم فوري' : 'Instant Support'}
                  </h3>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 p-4 bg-white/50 rounded-lg">
                    <Phone className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">{language === 'ar' ? 'اتصل بنا الآن' : 'Call Us Now'}</p>
                      <p className="text-sm text-muted-foreground">
                        {language === 'ar' ? 'دعم مباشر 24/7' : '24/7 Direct Support'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-white/50 rounded-lg">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">{language === 'ar' ? 'دردشة مباشرة' : 'Live Chat'}</p>
                      <p className="text-sm text-muted-foreground">
                        {language === 'ar' ? 'متاح أثناء ساعات العمل' : 'Available during business hours'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-white/50 rounded-lg">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">{language === 'ar' ? 'احجز موعد' : 'Book Appointment'}</p>
                      <p className="text-sm text-muted-foreground">
                        {language === 'ar' ? 'استشارة مجانية' : 'Free consultation'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <ProfessionalButton className="w-full" size="lg">
                    <Phone className="w-5 h-5 mr-2" />
                    {language === 'ar' ? 'اتصل الآن' : 'Call Now'}
                  </ProfessionalButton>
                  
                  <ProfessionalButton variant="outline" className="w-full" size="lg">
                    <Calendar className="w-5 h-5 mr-2" />
                    {language === 'ar' ? 'احجز استشارة' : 'Book Consultation'}
                  </ProfessionalButton>
                </div>
              </Card>

              {/* Social Media */}
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">
                    {language === 'ar' ? 'تابعنا' : 'Follow Us'}
                  </h3>
                </div>

                <p className="text-muted-foreground mb-6">
                  {language === 'ar' 
                    ? 'تابع آخر أخبارنا ومشاريعنا الجديدة على وسائل التواصل الاجتماعي'
                    : 'Follow our latest news and new projects on social media'
                  }
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <ProfessionalButton variant="outline" size="sm" className="justify-center">
                    <Facebook className="w-5 h-5 mr-2" />
                    Facebook
                  </ProfessionalButton>
                  
                  <ProfessionalButton variant="outline" size="sm" className="justify-center">
                    <Twitter className="w-5 h-5 mr-2" />
                    Twitter
                  </ProfessionalButton>
                  
                  <ProfessionalButton variant="outline" size="sm" className="justify-center">
                    <Instagram className="w-5 h-5 mr-2" />
                    Instagram
                  </ProfessionalButton>
                  
                  <ProfessionalButton variant="outline" size="sm" className="justify-center">
                    <Linkedin className="w-5 h-5 mr-2" />
                    LinkedIn
                  </ProfessionalButton>
                </div>
              </Card>

              {/* Trust Indicators */}
              <Card className="p-8 bg-gradient-to-br from-green-500/5 to-emerald-500/5 border-green-500/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-green-500/10 rounded-full">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-700">
                    {language === 'ar' ? 'لماذا نحن؟' : 'Why Choose Us?'}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>{language === 'ar' ? '15+ سنة من الخبرة' : '15+ Years of Experience'}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>{language === 'ar' ? '5000+ عميل راضي' : '5000+ Satisfied Clients'}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>{language === 'ar' ? 'ضمان الجودة 100%' : '100% Quality Guarantee'}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>{language === 'ar' ? 'دعم مستمر 24/7' : '24/7 Continuous Support'}</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-white/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">5.0 (2,500+ Reviews)</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {language === 'ar' 
                      ? '"خدمة استثنائية واحترافية عالية المستوى"'
                      : '"Exceptional service and high-level professionalism"'
                    }
                  </p>
                </div>
              </Card>
            </div>
          </ScrollAnimation>
        </div>

        {/* Office Locations */}
        <ScrollAnimation animationType="fadeIn" delay={0.5} className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Building className="w-10 h-10 text-primary" />
              {language === 'ar' ? 'مكاتبنا' : 'Our Offices'}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {language === 'ar' 
                ? 'زر أحد مكاتبنا للحصول على خدمة شخصية واستشارة مباشرة'
                : 'Visit one of our offices for personalized service and direct consultation'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {offices.map((office, index) => (
              <OfficeCard key={office.id} office={office} index={index} />
            ))}
          </div>
        </ScrollAnimation>

        {/* Bottom CTA */}
        <ScrollAnimation animationType="fadeIn" delay={0.6} className="text-center">
          <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-primary/20 p-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              
              <h2 className="text-3xl font-bold mb-4">
                {language === 'ar' 
                  ? 'جاهز لبدء رحلتك العقارية؟' 
                  : 'Ready to Start Your Real Estate Journey?'
                }
              </h2>
              
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                {language === 'ar'
                  ? 'انضم إلى آلاف العملاء الذين اختاروا الثقة والخبرة معنا في تحقيق أهدافهم العقارية'
                  : 'Join thousands of clients who chose trust and expertise with us in achieving their real estate goals'
                }
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <ProfessionalButton size="lg" className="px-8">
                  <Phone className="w-5 h-5 mr-2" />
                  {language === 'ar' ? 'تواصل الآن' : 'Contact Now'}
                </ProfessionalButton>
                <ProfessionalButton size="lg" variant="outline" className="px-8">
                  <Calendar className="w-5 h-5 mr-2" />
                  {language === 'ar' ? 'احجز موعد' : 'Schedule Meeting'}
                </ProfessionalButton>
              </div>
            </div>
          </Card>
        </ScrollAnimation>
      </div>
    </section>
  );
}