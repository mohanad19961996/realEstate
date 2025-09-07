import { useState } from 'react';
import { MapPin, Maximize, TrendingUp, Calendar, Eye, Zap, Layers, Award } from 'lucide-react';
import { ScrollAnimation } from '../scroll-animation';
import { useLanguage } from '../../contexts/language-context';
import { useTheme } from '../../contexts/theme-context';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { OptimizedImage } from '../ui/optimized-image';
import { ProfessionalButton } from '../ui/professional-button';

interface Land {
  id: number;
  title: string;
  titleAr: string;
  location: string;
  locationAr: string;
  area: string;
  areaAr: string;
  price: string;
  priceAr: string;
  type: string;
  typeAr: string;
  image: string;
  features: string[];
  featuresAr: string[];
  roi: string;
  availability: string;
  availabilityAr: string;
  planning: string;
  planningAr: string;
  isHot: boolean;
  isFeatured: boolean;
}

const landsData: Land[] = [
  {
    id: 1,
    title: "Prime Residential Development Land",
    titleAr: "أرض تطوير سكني ممتازة",
    location: "North Coast, Alexandria",
    locationAr: "الساحل الشمالي، الإسكندرية",
    area: "5,000 sqm",
    areaAr: "5,000 متر مربع",
    price: "$750,000",
    priceAr: "750,000 دولار",
    type: "Residential",
    typeAr: "سكني",
    image: "https://images.unsplash.com/photo-1717981097393-4b32f421c69f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXB0eSUyMGxhbmQlMjBwbG90JTIwYWVyaWFsJTIwdmlld3xlbnwxfHx8fDE3NTcyNDU4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Sea View", "Ready for Building", "Infrastructure Complete", "Beach Access"],
    featuresAr: ["إطلالة بحرية", "جاهز للبناء", "البنية التحتية مكتملة", "وصول للشاطئ"],
    roi: "25% Annual",
    availability: "Available Now",
    availabilityAr: "متاح الآن",
    planning: "R4 Zoning",
    planningAr: "تصنيف R4",
    isHot: true,
    isFeatured: true
  },
  {
    id: 2,
    title: "Modern Urban Development Plot",
    titleAr: "قطعة أرض تطوير حضري حديث",
    location: "New Administrative Capital",
    locationAr: "العاصمة الإدارية الجديدة",
    area: "8,200 sqm",
    areaAr: "8,200 متر مربع",
    price: "$1,250,000",
    priceAr: "1,250,000 دولار",
    type: "Mixed Use",
    typeAr: "استخدام مختلط",
    image: "https://images.unsplash.com/photo-1695959085986-f1370e18bc95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGxhbmQlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTcyNDU5MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Corner Location", "High ROI Potential", "Smart City Zone", "Metro Access"],
    featuresAr: ["موقع زاوية", "إمكانية عائد عالي", "منطقة مدينة ذكية", "وصول للمترو"],
    roi: "30% Annual",
    availability: "Q2 2024",
    availabilityAr: "الربع الثاني 2024",
    planning: "Mixed Zone",
    planningAr: "منطقة مختلطة",
    isHot: true,
    isFeatured: true
  },
  {
    id: 3,
    title: "Commercial Investment Land",
    titleAr: "أرض استثمار تجاري",
    location: "Sheikh Zayed City",
    locationAr: "مدينة الشيخ زايد",
    area: "3,500 sqm",
    areaAr: "3,500 متر مربع",
    price: "$950,000",
    priceAr: "950,000 دولار",
    type: "Commercial",
    typeAr: "تجاري",
    image: "https://images.unsplash.com/photo-1600270074098-f51a52d71a37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwbGFuZCUyMHNpdGV8ZW58MXx8fHwxNTcyNDU5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Main Road Access", "Commercial License", "High Traffic Area", "Parking Available"],
    featuresAr: ["وصول للطريق الرئيسي", "ترخيص تجاري", "منطقة مرور عالي", "مواقف متاحة"],
    roi: "22% Annual",
    availability: "Available Now",
    availabilityAr: "متاح الآن",
    planning: "C1 Commercial",
    planningAr: "تجاري C1",
    isHot: false,
    isFeatured: true
  },
  {
    id: 4,
    title: "Luxury Resort Development Land",
    titleAr: "أرض تطوير منتجع فاخر",
    location: "Hurghada, Red Sea",
    locationAr: "الغردقة، البحر الأحمر",
    area: "12,000 sqm",
    areaAr: "12,000 متر مربع",
    price: "$2,100,000",
    priceAr: "2,100,000 دولار",
    type: "Tourism",
    typeAr: "سياحي",
    image: "https://images.unsplash.com/photo-1727309579049-6a15cd8ad105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsYW5kJTIwcGxvdCUyMGludmVzdG1lbnR8ZW58MXx8fHwxNzU3MjQ1OTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Private Beach", "Resort License", "Airport Proximity", "Coral Reef View"],
    featuresAr: ["شاطئ خاص", "ترخيص منتجع", "قرب من المطار", "إطلالة شعاب مرجانية"],
    roi: "35% Annual",
    availability: "Pre-Launch",
    availabilityAr: "ما قبل الإطلاق",
    planning: "Tourism Zone",
    planningAr: "منطقة سياحية",
    isHot: true,
    isFeatured: true
  },
  {
    id: 5,
    title: "Agricultural Investment Land",
    titleAr: "أرض استثمار زراعي",
    location: "Nile Delta, Kafr El Sheikh",
    locationAr: "دلتا النيل، كفر الشيخ",
    area: "25,000 sqm",
    areaAr: "25,000 متر مربع",
    price: "$450,000",
    priceAr: "450,000 دولار",
    type: "Agricultural",
    typeAr: "زراعي",
    image: "https://images.unsplash.com/photo-1566977882200-32ee45e29733?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBmYXJtbGFuZCUyMHRlcnJhaW58ZW58MXx8fHwxNzU3MjQ1OTA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Fertile Soil", "Water Rights", "Organic Certified", "Equipment Included"],
    featuresAr: ["تربة خصبة", "حقوق المياه", "شهادة عضوية", "معدات مدرجة"],
    roi: "18% Annual",
    availability: "Available Now",
    availabilityAr: "متاح الآن",
    planning: "Agricultural Zone",
    planningAr: "منطقة زراعية",
    isHot: false,
    isFeatured: false
  },
  {
    id: 6,
    title: "Industrial Complex Land",
    titleAr: "أرض مجمع صناعي",
    location: "10th of Ramadan City",
    locationAr: "مدينة العاشر من رمضان",
    area: "15,000 sqm",
    areaAr: "15,000 متر مربع",
    price: "$1,800,000",
    priceAr: "1,800,000 دولار",
    type: "Industrial",
    typeAr: "صناعي",
    image: "https://images.unsplash.com/photo-1679409695515-b24f8e5b7cf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbGFuZCUyMGRldmVsb3BtZW50JTIwc2l0ZXxlbnwxfHx8fDE3NTcyNDU5MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Power Infrastructure", "Rail Access", "Storage Facilities", "Security Systems"],
    featuresAr: ["بنية تحتية للطاقة", "وصول للسكك الحديدية", "مرافق تخزين", "أنظمة أمان"],
    roi: "28% Annual",
    availability: "Q3 2024",
    availabilityAr: "الربع الثالث 2024",
    planning: "Industrial Zone",
    planningAr: "منطقة صناعية",
    isHot: false,
    isFeatured: true
  }
];

export function LandsSection() {
  const { language } = useLanguage();
  const { themeColor } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const categories = [
    { id: 'all', label: language === 'ar' ? 'جميع الأراضي' : 'All Lands' },
    { id: 'Residential', label: language === 'ar' ? 'سكني' : 'Residential' },
    { id: 'Commercial', label: language === 'ar' ? 'تجاري' : 'Commercial' },
    { id: 'Mixed Use', label: language === 'ar' ? 'استخدام مختلط' : 'Mixed Use' },
    { id: 'Tourism', label: language === 'ar' ? 'سياحي' : 'Tourism' },
    { id: 'Industrial', label: language === 'ar' ? 'صناعي' : 'Industrial' },
    { id: 'Agricultural', label: language === 'ar' ? 'زراعي' : 'Agricultural' }
  ];

  const filteredLands = selectedCategory === 'all' 
    ? landsData 
    : landsData.filter(land => land.type === selectedCategory);

  const LandCard = ({ land, index }: { land: Land; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <ScrollAnimation 
        animationType="slideIn" 
        direction={index % 2 === 0 ? 'left' : 'right'}
        delay={index * 0.1}
        className="group"
      >
        <Card 
          className={`relative overflow-hidden bg-card border-2 border-border/20 hover:border-primary/30 transition-all duration-500 transform hover:scale-[1.02] hover:shadow-2xl ${
            land.isFeatured ? 'ring-2 ring-primary/20' : ''
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Hot Badge */}
          {land.isHot && (
            <div className="absolute top-4 left-4 z-20">
              <Badge className="bg-red-500 text-white border-0 flex items-center gap-1 px-3 py-1">
                <Zap className="w-3 h-3" />
                {language === 'ar' ? 'مطلوب بكثرة' : 'Hot Deal'}
              </Badge>
            </div>
          )}

          {/* Featured Badge */}
          {land.isFeatured && (
            <div className="absolute top-4 right-4 z-20">
              <Badge className="bg-primary text-primary-foreground border-0 flex items-center gap-1 px-3 py-1">
                <Award className="w-3 h-3" />
                {language === 'ar' ? 'مميز' : 'Featured'}
              </Badge>
            </div>
          )}

          {/* Image Container */}
          <div className="relative h-64 overflow-hidden">
            <OptimizedImage
              src={land.image}
              alt={language === 'ar' ? land.titleAr : land.title}
              className={`w-full h-full object-cover transition-all duration-700 ${
                isHovered ? 'scale-110' : 'scale-100'
              }`}
            />
            
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
              isHovered ? 'opacity-80' : 'opacity-40'
            }`} />

            {/* Floating Info Cards */}
            <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${
              isHovered ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
            }`}>
              <div className="flex gap-2">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1 text-xs font-medium text-black">
                  <div className="flex items-center gap-1">
                    <Maximize className="w-3 h-3" />
                    {language === 'ar' ? land.areaAr : land.area}
                  </div>
                </div>
                <div className="bg-primary/90 backdrop-blur-sm rounded-lg px-3 py-1 text-xs font-medium text-white">
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {land.roi}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className={`absolute bottom-4 left-4 right-4 transition-all duration-500 ${
              isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              <div className="flex items-center justify-between">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm font-medium text-black">
                  {language === 'ar' ? land.priceAr : land.price}
                </div>
                <ProfessionalButton 
                  size="sm" 
                  variant="secondary"
                  className="bg-white/90 hover:bg-white text-black border-0"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  {language === 'ar' ? 'عرض' : 'View'}
                </ProfessionalButton>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Header */}
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <h3 className="font-semibold text-foreground line-clamp-2 flex-1">
                  {language === 'ar' ? land.titleAr : land.title}
                </h3>
                <Badge variant="outline" className="ml-2 flex-shrink-0 border-primary/30 text-primary">
                  {language === 'ar' ? land.typeAr : land.type}
                </Badge>
              </div>
              
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm">{language === 'ar' ? land.locationAr : land.location}</span>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-border/30">
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {language === 'ar' ? 'التوفر' : 'Availability'}
                </div>
                <div className="text-sm font-medium">
                  {language === 'ar' ? land.availabilityAr : land.availability}
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Layers className="w-3 h-3" />
                  {language === 'ar' ? 'التخطيط' : 'Planning'}
                </div>
                <div className="text-sm font-medium">
                  {language === 'ar' ? land.planningAr : land.planning}
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-muted-foreground">
                {language === 'ar' ? 'المميزات الرئيسية' : 'Key Features'}
              </h4>
              <div className="flex flex-wrap gap-2">
                {(language === 'ar' ? land.featuresAr : land.features).slice(0, 3).map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs bg-primary/5 text-primary border-primary/20">
                    {feature}
                  </Badge>
                ))}
                {(language === 'ar' ? land.featuresAr : land.features).length > 3 && (
                  <Badge variant="secondary" className="text-xs bg-muted text-muted-foreground">
                    +{(language === 'ar' ? land.featuresAr : land.features).length - 3}
                  </Badge>
                )}
              </div>
            </div>

            {/* Action Button */}
            <ProfessionalButton className="w-full">
              {language === 'ar' ? 'عرض التفاصيل الكاملة' : 'View Full Details'}
            </ProfessionalButton>
          </div>
        </Card>
      </ScrollAnimation>
    );
  };

  return (
    <section id="lands" className="py-20 bg-accent/5">
      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollAnimation animationType="fadeIn" className="text-center mb-16">
          <div className="space-y-6">
            <Badge variant="outline" className="mx-auto border-primary/30 text-primary">
              {language === 'ar' ? 'استثمارات الأراضي' : 'Land Investments'}
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-bold">
              {language === 'ar' ? 'أراضي استثمارية مميزة' : 'Premium Investment Lands'}
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {language === 'ar' 
                ? 'اكتشف أفضل الفرص الاستثمارية في الأراضي مع عوائد مضمونة ومواقع استراتيجية متميزة' 
                : 'Discover the finest land investment opportunities with guaranteed returns and premium strategic locations'
              }
            </p>
          </div>
        </ScrollAnimation>

        {/* Category Filter */}
        <ScrollAnimation animationType="slideIn" direction="up" delay={0.2} className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <ProfessionalButton
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`transition-all duration-300 ${
                  selectedCategory === category.id 
                    ? 'scale-105 shadow-lg' 
                    : 'hover:scale-105'
                }`}
              >
                {category.label}
              </ProfessionalButton>
            ))}
          </div>
        </ScrollAnimation>

        {/* Statistics Bar */}
        <ScrollAnimation animationType="slideIn" direction="up" delay={0.3} className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { value: '250+', label: language === 'ar' ? 'قطعة أرض متاحة' : 'Available Lands', icon: Layers },
              { value: '25%', label: language === 'ar' ? 'متوسط العائد السنوي' : 'Average Annual ROI', icon: TrendingUp },
              { value: '50+', label: language === 'ar' ? 'مشروع منجز' : 'Completed Projects', icon: Award },
              { value: '1000+', label: language === 'ar' ? 'عميل راض' : 'Satisfied Clients', icon: Eye }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-card rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollAnimation>

        {/* Lands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLands.map((land, index) => (
            <LandCard key={land.id} land={land} index={index} />
          ))}
        </div>

        {/* CTA Section */}
        <ScrollAnimation animationType="fadeIn" delay={0.4} className="text-center mt-16">
          <div className="bg-card rounded-2xl p-8 md:p-12 border border-border/30 shadow-lg">
            <h2 className="text-3xl font-bold mb-4">
              {language === 'ar' ? 'لم تجد ما تبحث عنه؟' : "Didn't Find What You're Looking For?"}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              {language === 'ar'
                ? 'تواصل مع فريق الخبراء لدينا للحصول على استشارة مخصصة وأفضل الفرص الاستثمارية المتاحة'
                : 'Contact our expert team for personalized consultation and the best available investment opportunities'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ProfessionalButton size="lg" className="px-8">
                {language === 'ar' ? 'تواصل مع خبير' : 'Contact Expert'}
              </ProfessionalButton>
              <ProfessionalButton size="lg" variant="outline" className="px-8">
                {language === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
              </ProfessionalButton>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}