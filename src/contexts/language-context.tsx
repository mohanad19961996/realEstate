import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

interface LanguageContextTypeExtended extends LanguageContextType {
  translations: typeof translations;
}

const LanguageContext = createContext<LanguageContextTypeExtended | undefined>(undefined);

const translations = {
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.gallery': 'المعرض',
    'nav.featured': 'المميزة',
    'nav.properties': 'العقارات',
    'nav.lands': 'الأراضي',
    'nav.services': 'الخدمات',
    'nav.blog': 'المدونة',
    'nav.contact': 'اتصل بنا',
    
    // Theme Panel
    'theme.title': 'إعدادات المظهر',
    'theme.colorTheme': 'لون المظهر',
    'theme.mode': 'الوضع',
    'theme.light': 'فاتح',
    'theme.dark': 'داكن',
    'theme.blue': 'أزرق',
    'theme.green': 'أخضر',
    'theme.purple': 'بنفسجي',
    'theme.orange': 'برتقالي',
    'theme.red': 'أحمر',
    'theme.teal': 'أزرق مخضر',
    
    // Gallery Section
    'gallery.title': 'معرض الصور',
    'gallery.subtitle': 'اكتشف جمال عقاراتنا',
    'gallery.description': 'استكشف مجموعة مذهلة من الصور الاحترافية لأرقى العقارات والمشاريع العقارية',
    'gallery.viewAll': 'عرض جميع الصور',
    'gallery.filter.all': 'جميع الصور',
    'gallery.filter.exterior': 'المظهر الخارجي',
    'gallery.filter.interior': 'التصميم الداخلي',
    'gallery.filter.luxury': 'عقارات فاخرة',
    'gallery.filter.commercial': 'عقارات تجارية',
    
    // Featured Section
    'featured.title': 'العقارات المميزة',
    'featured.subtitle': 'اكتشف أفضل العقارات المختارة بعناية',
    'featured.tab1': 'العقارات السكنية',
    'featured.tab2': 'العقارات التجارية', 
    'featured.tab3': 'العقارات الحصرية',
    
    // Contact Form
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'نحن هنا لمساعدتك في العثور على العقار المثالي',
    'contact.name': 'الاسم الكامل',
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'رقم الهاتف',
    'contact.interest': 'نوع العقار المطلوب',
    'contact.message': 'رسالتك',
    'contact.submit': 'إرسال الرسالة',
    'contact.sending': 'جاري الإرسال...',
    'contact.success': 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.',
    'contact.error': 'حدث خطأ في إرسال الرسالة. حاول مرة أخرى.',
    'contact.required': 'هذا الحقل مطلوب',
    'contact.emailInvalid': 'يرجى إدخال بريد إلكتروني صحيح',
    'contact.residential': 'عقار سكني',
    'contact.commercial': 'عقار تجاري',
    'contact.land': 'أرض',
    'contact.investment': 'استثمار',
    'contact.info.phone': '+966 50 123 4567',
    'contact.info.email': 'info@premiumrealestate.sa',
    'contact.info.address': 'الرياض، المملكة العربية السعودية',
    'contact.info.hours': 'السبت - الخميس: 9:00 ص - 6:00 م',
    
    // Common
    'language': 'اللغة',
    'arabic': 'العربية',
    'english': 'English',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.gallery': 'Gallery',
    'nav.featured': 'Featured',
    'nav.properties': 'Properties',
    'nav.lands': 'Lands',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Theme Panel
    'theme.title': 'Theme Settings',
    'theme.colorTheme': 'Color Theme',
    'theme.mode': 'Mode',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.blue': 'Blue',
    'theme.green': 'Green',
    'theme.purple': 'Purple',
    'theme.orange': 'Orange',
    'theme.red': 'Red',
    'theme.teal': 'Teal',
    
    // Gallery Section
    'gallery.title': 'Photo Gallery',
    'gallery.subtitle': 'Discover the beauty of our properties',
    'gallery.description': 'Explore a stunning collection of professional photography showcasing our finest properties and real estate projects',
    'gallery.viewAll': 'View All Photos',
    'gallery.filter.all': 'All Photos',
    'gallery.filter.exterior': 'Exterior Views',
    'gallery.filter.interior': 'Interior Design',
    'gallery.filter.luxury': 'Luxury Properties',
    'gallery.filter.commercial': 'Commercial Properties',
    
    // Featured Section
    'featured.title': 'Featured Properties',
    'featured.subtitle': 'Discover our carefully curated premium properties',
    'featured.tab1': 'Residential Properties',
    'featured.tab2': 'Commercial Properties',
    'featured.tab3': 'Exclusive Properties',
    
    // Contact Form
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We\'re here to help you find the perfect property',
    'contact.name': 'Full Name',
    'contact.email': 'Email Address',
    'contact.phone': 'Phone Number',
    'contact.interest': 'Property Interest',
    'contact.message': 'Your Message',
    'contact.submit': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.success': 'Your message has been sent successfully! We\'ll get back to you soon.',
    'contact.error': 'There was an error sending your message. Please try again.',
    'contact.required': 'This field is required',
    'contact.emailInvalid': 'Please enter a valid email address',
    'contact.residential': 'Residential',
    'contact.commercial': 'Commercial',
    'contact.land': 'Land',
    'contact.investment': 'Investment',
    'contact.info.phone': '+966 50 123 4567',
    'contact.info.email': 'info@premiumrealestate.sa',
    'contact.info.address': 'Riyadh, Saudi Arabia',
    'contact.info.hours': 'Saturday - Thursday: 9:00 AM - 6:00 PM',
    
    // Common
    'language': 'Language',
    'arabic': 'العربية',
    'english': 'English',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    // Load language from localStorage
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'ar' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    // Apply direction to document
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Save to localStorage
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        dir: language === 'ar' ? 'rtl' : 'ltr',
        translations,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}