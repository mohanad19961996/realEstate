import React, { useState, useMemo, memo, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/language-context';
import { FlipCard } from '../ui/flip-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollAnimation } from '../scroll-animation';
import { PropertyDetailsModal } from '../ui/property-details-modal';

export const FeaturedSection: React.FC = memo(() => {
  const { language, t, dir } = useLanguage();
  const [activeTab, setActiveTab] = useState('residential');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleViewDetails = (property: any) => {
    // Transform property data to match PropertyDetailsModal interface
    const transformedProperty = {
      id: parseInt(property.id) || 1,
      title: property.title,
      price: property.price,
      location: property.location,
      image: property.image,
      images: property.images || [property.image],
      bedrooms: parseInt(property.bedrooms?.toString().replace(/[^\d]/g, '')) || 0,
      bathrooms: parseInt(property.bathrooms?.toString().replace(/[^\d]/g, '')) || 0,
      area: parseInt(property.area?.toString().replace(/[^\d]/g, '')) || 0,
      yearBuilt: 2023,
      description: property.description,
      features: property.features || [],
      views: Math.floor(Math.random() * 3000) + 1000, // Random view count
      isNew: property.isNew || false,
      isFeatured: property.isFeatured || true,
      agent: {
        name: language === 'ar' ? 'سارة أحمد' : 'Sarah Ahmed',
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
        rating: 4.8,
        sales: '125+',
        phone: '+966 50 123 4567',
        email: 'sarah@premium-realestate.com'
      },
      propertyType: property.type || 'Premium',
      status: 'available',
      parking: 2,
      furnished: true,
      petFriendly: true,
      amenities: ['Pool', 'Gym', 'Security', 'WiFi', 'Garden']
    };
    
    setSelectedProperty(transformedProperty);
    setIsModalOpen(true);
  };

  const toggleFavorite = (propertyId: number) => {
    setFavorites(prev => 
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const residentialProperties = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1622015663381-d2e05ae91b72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yfGVufDF8fHx8MTc1NzIzMDQ0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'فيلا عصرية فاخرة' : 'Luxury Modern Villa',
      type: language === 'ar' ? 'فيلا' : 'Villa',
      price: '$750K',
      location: language === 'ar' ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia',
      area: language === 'ar' ? '650 م²' : '650 m²',
      bedrooms: language === 'ar' ? '5 غرف' : '5 Beds',
      bathrooms: language === 'ar' ? '4 حمامات' : '4 Baths',
      features: language === 'ar' 
        ? ['مسبح خاص', 'حديقة', 'موقف سيارات', 'نظام أمان', 'مطبخ مجهز', 'تكييف مركزي']
        : ['Private Pool', 'Garden', 'Parking', 'Security System', 'Modern Kitchen', 'Central AC'],
      description: language === 'ar' 
        ? 'فيلا عصرية تتميز بالتصميم المعاصر والمساحات الواسعة، مع إطلالة خلابة ومرافق متكاملة تلبي احتياجات العائلة العصرية.'
        : 'A stunning modern villa featuring contemporary design, spacious layouts, breathtaking views, and complete amenities for the modern family lifestyle.'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1581209410127-8211e90da024?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwYXBhcnRtZW50JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3MjMwNDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'شقة بنتهاوس فاخرة' : 'Premium Penthouse Apartment',
      type: language === 'ar' ? 'بنتهاوس' : 'Penthouse',
      price: '$520K',
      location: language === 'ar' ? 'جدة، السعودية' : 'Jeddah, Saudi Arabia',
      area: language === 'ar' ? '380 م²' : '380 m²',
      bedrooms: language === 'ar' ? '3 غرف' : '3 Beds',
      bathrooms: language === 'ar' ? '3 حمامات' : '3 Baths',
      features: language === 'ar' 
        ? ['إطلالة بحرية', 'شرفة واسعة', 'مطبخ مفتوح', 'جيم', 'مصعد خاص', 'أمن 24/7']
        : ['Sea View', 'Large Terrace', 'Open Kitchen', 'Gym Access', 'Private Elevator', '24/7 Security'],
      description: language === 'ar' 
        ? 'بنتهاوس استثنائي يوفر أقصى درجات الفخامة والراحة مع إطلالة بانورامية خلابة على البحر الأحمر ومرافق حصرية.'
        : 'An exceptional penthouse offering ultimate luxury and comfort with panoramic Red Sea views and exclusive premium amenities.'
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1634161382111-144887b04567?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXNpZGVudGlhbCUyMGNvbXBsZXh8ZW58MXx8fHwxNzU3MTY0NTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'مجمع سكني حديث' : 'Modern Residential Complex',
      type: language === 'ar' ? 'شقة' : 'Apartment',
      price: '$230K',
      location: language === 'ar' ? 'الدمام، السعودية' : 'Dammam, Saudi Arabia',
      area: language === 'ar' ? '220 م²' : '220 m²',
      bedrooms: language === 'ar' ? '2 غرفة' : '2 Beds',
      bathrooms: language === 'ar' ? '2 حمام' : '2 Baths',
      features: language === 'ar' 
        ? ['مسابح مشتركة', 'منطقة لعب', 'صالة رياضية', 'حديقة', 'موقف سيارات', 'صيانة شاملة']
        : ['Community Pool', 'Playground', 'Fitness Center', 'Gardens', 'Parking', 'Full Maintenance'],
      description: language === 'ar' 
        ? 'شقة عصرية في مجمع سكني متكامل يوفر نمط حياة مريح وآمن مع مرافق ترفيهية ورياضية متنوعة للعائلة.'
        : 'A modern apartment in an integrated residential complex offering comfortable and secure lifestyle with diverse recreational and sports facilities.'
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1561026000-94e070de0909?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBlc3RhdGUlMjBtYW5zaW9ufGVufDF8fHx8MTc1NzIzMDk1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'قصر كلاسيكي فخم' : 'Grand Classic Estate',
      type: language === 'ar' ? 'قصر' : 'Estate',
      price: '$2.1M',
      location: language === 'ar' ? 'مكة، السعودية' : 'Mecca, Saudi Arabia',
      area: language === 'ar' ? '1200 م²' : '1200 m²',
      bedrooms: language === 'ar' ? '8 غرف' : '8 Beds',
      bathrooms: language === 'ar' ? '6 حمامات' : '6 Baths',
      features: language === 'ar' 
        ? ['حديقة واسعة', 'مسبح أولمبي', 'صالة استقبال', 'مكتبة', 'مرآب للسيارات', 'غرفة خدم']
        : ['Large Garden', 'Olympic Pool', 'Grand Hall', 'Library', 'Car Garage', 'Service Quarters'],
      description: language === 'ar' 
        ? 'قصر كلاسيكي يجمع بين الفخامة التقليدية والراحة العصرية، مع تصميم معماري استثنائي ومساحات واسعة للعائلات الكبيرة.'
        : 'A grand classic estate combining traditional luxury with modern comfort, featuring exceptional architecture and spacious areas for large families.'
    },
    {
      id: '5',
      image: 'https://images.unsplash.com/photo-1706808849827-7366c098b317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBob21lJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzU3MjMxMzcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'منزل عائلي حديث' : 'Modern Family Home',
      type: language === 'ar' ? 'منزل' : 'House',
      price: '$420K',
      location: language === 'ar' ? 'الطائف، السعودية' : 'Taif, Saudi Arabia',
      area: language === 'ar' ? '320 م²' : '320 m²',
      bedrooms: language === 'ar' ? '4 غرف' : '4 Beds',
      bathrooms: language === 'ar' ? '3 حمامات' : '3 Baths',
      features: language === 'ar' 
        ? ['حديقة خلفية', 'شرفة مسقوفة', 'مطبخ جزيرة', 'غرفة عائلية', 'تدفئة مركزية', 'نوافذ ذكية']
        : ['Backyard', 'Covered Patio', 'Island Kitchen', 'Family Room', 'Central Heating', 'Smart Windows'],
      description: language === 'ar' 
        ? 'منزل عائلي مثالي بتصميم عصري وتشطيبات عالية الجودة، يوفر مساحات مريحة ووظيفية لنمط حياة عائلي متوازن.'
        : 'Perfect family home with modern design and high-quality finishes, offering comfortable and functional spaces for a balanced family lifestyle.'
    },
    {
      id: '6',
      image: 'https://images.unsplash.com/photo-1726341034445-658d368c334a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwY2l0eSUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NTcyMzA5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'شقة مدينة راقية' : 'Premium City Apartment',
      type: language === 'ar' ? 'شقة' : 'Apartment',
      price: '$340K',
      location: language === 'ar' ? 'الخبر، السعودية' : 'Khobar, Saudi Arabia',
      area: language === 'ar' ? '180 م²' : '180 m²',
      bedrooms: language === 'ar' ? '2 غرفة' : '2 Beds',
      bathrooms: language === 'ar' ? '2 حمام' : '2 Baths',
      features: language === 'ar' 
        ? ['إطلالة مدينة', 'شرفة زجاجية', 'تشطيبات فاخرة', 'موقع مركزي', 'مصعد سريع', 'أمن متطور']
        : ['City View', 'Glass Balcony', 'Luxury Finishes', 'Central Location', 'High-Speed Elevator', 'Advanced Security'],
      description: language === 'ar' 
        ? 'شقة مدينة راقية في موقع مركزي متميز، مع تشطيبات فاخرة وإطلالة خلابة على المدينة، مثالية للمهنيين الشباب.'
        : 'Premium city apartment in a prime central location with luxury finishes and stunning city views, perfect for young professionals.'
    }
  ];

  const commercialProperties = [
    {
      id: '7',
      image: 'https://images.unsplash.com/photo-1683148669219-f279673db7ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTcyMjI5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'برج مكاتب تجاري' : 'Commercial Office Tower',
      type: language === 'ar' ? 'مكاتب' : 'Office',
      price: '$4M',
      location: language === 'ar' ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia',
      area: language === 'ar' ? '2500 م²' : '2500 m²',
      features: language === 'ar' 
        ? ['موقع مميز', 'مصاعد حديثة', 'أنظمة ذكية', 'مواقف واسعة', 'أمن متطور', 'إطلالة مدينة']
        : ['Prime Location', 'Modern Elevators', 'Smart Systems', 'Ample Parking', 'Advanced Security', 'City Views'],
      description: language === 'ar' 
        ? 'برج مكاتب حديث في قلب المنطقة التجارية، مجهز بأحدث التقنيات ويوفر بيئة عمل مثالية للشركات الرائدة.'
        : 'A modern office tower in the heart of the business district, equipped with the latest technology providing an ideal work environment.'
    },
    {
      id: '8',
      image: 'https://images.unsplash.com/photo-1718220268527-4477fd170775?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwY29tbWVyY2lhbCUyMHNwYWNlfGVufDF8fHx8MTc1NzIzMDQ0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'مركز تجاري أنيق' : 'Elegant Commercial Center',
      type: language === 'ar' ? 'تجاري' : 'Retail',
      price: '$2.3M',
      location: language === 'ar' ? 'جدة، السعودية' : 'Jeddah, Saudi Arabia',
      area: language === 'ar' ? '1800 م²' : '1800 m²',
      features: language === 'ar' 
        ? ['واجهة زجاجية', 'مساحات مرنة', 'تكييف مركزي', 'إضاءة LED', 'مداخل متعددة', 'مرافق حديثة']
        : ['Glass Facade', 'Flexible Spaces', 'Central AC', 'LED Lighting', 'Multiple Entrances', 'Modern Facilities'],
      description: language === 'ar' 
        ? 'مركز تجاري عصري بتصميم أنيق يوفر مساحات مرنة ومتنوعة تناسب جميع أنواع الأنشطة التجارية والخدمية.'
        : 'A modern commercial center with elegant design offering flexible and diverse spaces suitable for all types of commercial activities.'
    },
    {
      id: '9',
      image: 'https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjB2aWV3fGVufDF8fHx8MTc1NzE3Mjg1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'مجمع مكاتب فاخر' : 'Luxury Office Complex',
      type: language === 'ar' ? 'مكاتب' : 'Office',
      price: '$3.2M',
      location: language === 'ar' ? 'الخبر، السعودية' : 'Khobar, Saudi Arabia',
      area: language === 'ar' ? '2200 م²' : '2200 m²',
      features: language === 'ar' 
        ? ['تشطيبات فاخرة', 'صالة استقبال', 'قاعات اجتماعات', 'كافيتيريا', 'مواقف مغطاة', 'حراسة أمنية']
        : ['Luxury Finishes', 'Reception Hall', 'Meeting Rooms', 'Cafeteria', 'Covered Parking', 'Security Guard'],
      description: language === 'ar' 
        ? 'مجمع مكاتب فاخر يجمع بين الأناقة والوظائف العملية، مصمم لتوفير بيئة عمل مهنية راقية ومريحة.'
        : 'A luxury office complex combining elegance with practical functionality, designed to provide a sophisticated and comfortable work environment.'
    }
  ];

  const exclusiveProperties = [
    {
      id: '10',
      image: 'https://images.unsplash.com/photo-1678922270109-14d0700f8088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2F0ZXJmcm9udCUyMHByb3BlcnR5fGVufDF8fHx8MTc1NzIzMDk2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'فيلا على الواجهة البحرية' : 'Exclusive Waterfront Villa',
      type: language === 'ar' ? 'فيلا بحرية' : 'Waterfront Villa',
      price: '$5.8M',
      location: language === 'ar' ? 'ينبع، السعودية' : 'Yanbu, Saudi Arabia',
      area: language === 'ar' ? '950 م²' : '950 m²',
      bedrooms: language === 'ar' ? '6 غرف' : '6 Beds',
      bathrooms: language === 'ar' ? '5 حمامات' : '5 Baths',
      features: language === 'ar' 
        ? ['شاطئ خاص', 'مرسى يخت', 'مسبح لا نهائي', 'نادي صحي', 'قاعة سينما', 'حديقة استوائية']
        : ['Private Beach', 'Yacht Marina', 'Infinity Pool', 'Spa Room', 'Cinema Hall', 'Tropical Garden'],
      description: language === 'ar' 
        ? 'فيلا استثنائية على الواجهة البحرية مع مرافق فاخرة ومناظر خلابة، تمثل قمة الرفاهية والخصوصية في بيئة طبيعية ساحرة.'
        : 'An exceptional waterfront villa with luxury amenities and breathtaking views, representing the pinnacle of luxury and privacy in a stunning natural setting.'
    },
    {
      id: '11',
      image: 'https://images.unsplash.com/photo-1677553512940-f79af72efd1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTcyMzA5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: language === 'ar' ? 'بنتهاوس ملكي' : 'Royal Penthouse Suite',
      type: language === 'ar' ? 'بنتهاوس ملكي' : 'Royal Penthouse',
      price: '$8.5M',
      location: language === 'ar' ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia',
      area: language === 'ar' ? '1500 م²' : '1500 m²',
      bedrooms: language === 'ar' ? '7 غرف' : '7 Beds',
      bathrooms: language === 'ar' ? '6 حمامات' : '6 Baths',
      features: language === 'ar' 
        ? ['أسقف عالية', 'مصعد خاص', 'مطبخ الشيف', 'صالة رقص', 'مكتب فخم', 'خدمة كونسيرج']
        : ['High Ceilings', 'Private Elevator', 'Chef Kitchen', 'Ballroom', 'Luxury Office', 'Concierge Service'],
      description: language === 'ar' 
        ? 'بنتهاوس ملكي فريد من نوعه يجمع بين الفخامة القصوى والتصميم المعماري الاستثنائي، مع خدمات حصرية على مدار الساعة.'
        : 'A unique royal penthouse combining ultimate luxury with exceptional architectural design, featuring exclusive 24/7 concierge services.'
    }
  ];

  // Filter properties for mobile (show fewer cards)
  const getFilteredProperties = (properties: any[], mobileLimit: number) => {
    return isMobile ? properties.slice(0, mobileLimit) : properties;
  };

  // Memoize property data to prevent unnecessary re-renders
  const propertyData = useMemo(() => ({
    residential: getFilteredProperties(residentialProperties, 4), // 6 → 4 on mobile
    commercial: getFilteredProperties(commercialProperties, 2),   // 3 → 2 on mobile  
    exclusive: getFilteredProperties(exclusiveProperties, 2)      // 2 → 2 on mobile (no change)
  }), [residentialProperties, commercialProperties, exclusiveProperties, isMobile]);

  return (
    <section 
      id="featured" 
      className="py-20 px-4 bg-accent/5 relative overflow-hidden"
      dir={dir}
    >
      {/* Background Decorative Elements - Simplified */}
      <div className="absolute top-20 -left-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-60 h-60 bg-primary/3 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <ScrollAnimation>
          <div className={`text-center mb-16 space-y-4 ${
            dir === 'rtl' ? 'text-right' : 'text-left'
          } md:text-center`}>
            <div className="inline-block px-6 py-3 rounded-full bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-primary/15 hover:border-primary/30 transition-all duration-300">
              {t('featured.subtitle')}
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary transition-all duration-300 hover:scale-[1.02]">
              {t('featured.title')}
            </h2>
          </div>
        </ScrollAnimation>

        {/* Tabs System */}
        <ScrollAnimation delay={0.2}>
          <Tabs defaultValue="residential" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="grid w-full max-w-2xl grid-cols-3 h-12 bg-card border border-primary/20 rounded-xl overflow-hidden cursor-pointer">
                <TabsTrigger 
                  value="residential" 
                  className="text-sm font-medium transition-all duration-300 cursor-pointer data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10"
                >
                  {t('featured.tab1')}
                </TabsTrigger>
                <TabsTrigger 
                  value="commercial"
                  className="text-sm font-medium transition-all duration-300 cursor-pointer data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10"
                >
                  {t('featured.tab2')}
                </TabsTrigger>
                <TabsTrigger 
                  value="exclusive"
                  className="text-sm font-medium transition-all duration-300 cursor-pointer data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg hover:bg-primary/10"
                >
                  {t('featured.tab3')}
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Residential Properties - 6 cards */}
            <TabsContent value="residential" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {propertyData.residential.map((property, index) => (
                  <FlipCard 
                    key={property.id} 
                    property={property} 
                    delay={index * 0.1}
                    onViewDetails=  {handleViewDetails}
                  />
                ))}
              </div>
            </TabsContent>

            {/* Commercial Properties - 3 cards */}
            <TabsContent value="commercial" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {propertyData.commercial.map((property, index) => (
                  <FlipCard 
                    key={property.id} 
                    property={property} 
                    delay={index * 0.1}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            </TabsContent>

            {/* Exclusive Properties - 2 cards */}
            <TabsContent value="exclusive" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
                {propertyData.exclusive.map((property, index) => (
                  <FlipCard 
                    key={property.id} 
                    property={property} 
                    delay={index * 0.1}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </ScrollAnimation>

        {/* Bottom Call to Action */}
        <ScrollAnimation delay={0.2}>
          <div className="mt-16 text-center cursor-pointer">

          </div>
        </ScrollAnimation>
      </div>

      {/* Property Details Modal */}
      <PropertyDetailsModal
        property={selectedProperty}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
    </section>
  );
});

FeaturedSection.displayName = 'FeaturedSection';