'use client';

import React, { useState } from 'react';
import { useLanguage } from '../../contexts/language-context';
import { ScrollAnimation } from '../scroll-animation';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ProfessionalButton } from '../ui/professional-button';
import { 
  Building2, 
  Users, 
  Wallet, 
  Home, 
  Compass, 
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Star,
  Clock,
  Award,
  Shield
} from 'lucide-react';

interface Service {
  id: number;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  icon: React.ReactNode;
  features: string[];
  featuresAr: string[];
  price: string;
  priceAr: string;
  duration: string;
  durationAr: string;
  isPopular: boolean;
  color: string;
}

const servicesData: Service[] = [
  {
    id: 1,
    title: "Real Estate Consulting",
    titleAr: "الاستشارات العقارية",
    description: "Expert guidance for making informed property investment decisions with comprehensive market analysis and strategic planning.",
    descriptionAr: "إرشادات خبراء لاتخاذ قرارات استثمار عقاري مدروسة مع تحليل شامل للسوق وتخطيط استراتيجي.",
    icon: <TrendingUp className="w-8 h-8" />,
    features: ["Market Analysis", "Investment Strategy", "Risk Assessment", "ROI Calculations"],
    featuresAr: ["تحليل السوق", "استراتيجية الاستثمار", "تقييم المخاطر", "حسابات العائد"],
    price: "Starting at $500",
    priceAr: "يبدأ من 500 دولار",
    duration: "2-4 weeks",
    durationAr: "2-4 أسابيع",
    isPopular: true,
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: 2,
    title: "Project Development",
    titleAr: "تطوير المشاريع",
    description: "Complete project lifecycle management from initial concept to final delivery with premium construction quality.",
    descriptionAr: "إدارة شاملة لدورة حياة المشروع من المفهوم الأولي إلى التسليم النهائي بجودة إنشاء متميزة.",
    icon: <Building2 className="w-8 h-8" />,
    features: ["Concept Design", "Construction Management", "Quality Control", "Timeline Management"],
    featuresAr: ["التصميم المفاهيمي", "إدارة البناء", "مراقبة الجودة", "إدارة الجدولة"],
    price: "Custom Quote",
    priceAr: "عرض سعر مخصص",
    duration: "6-24 months",
    durationAr: "6-24 شهراً",
    isPopular: false,
    color: "from-emerald-500/20 to-teal-500/20"
  },
  {
    id: 3,
    title: "Property Management",
    titleAr: "إدارة الممتلكات",
    description: "Professional property management services to maximize your investment returns with minimal hassle.",
    descriptionAr: "خدمات إدارة ممتلكات احترافية لتحقيق أقصى عوائد استثمار بأقل متاعب ممكنة.",
    icon: <Home className="w-8 h-8" />,
    features: ["Tenant Management", "Maintenance Coordination", "Rent Collection", "Property Marketing"],
    featuresAr: ["إدارة المستأجرين", "تنسيق الصيانة", "تحصيل الإيجار", "تسويق العقارات"],
    price: "8-12% of rent",
    priceAr: "8-12% من الإيجار",
    duration: "Ongoing",
    durationAr: "مستمرة",
    isPopular: true,
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    id: 4,
    title: "Real Estate Financing",
    titleAr: "التمويل العقاري",
    description: "Flexible financing solutions tailored to your needs with competitive rates and streamlined approval process.",
    descriptionAr: "حلول تمويل مرنة مصممة حسب احتياجاتك بأسعار تنافسية وعملية موافقة مبسطة.",
    icon: <Wallet className="w-8 h-8" />,
    features: ["Mortgage Solutions", "Investment Loans", "Bridge Financing", "Quick Approval"],
    featuresAr: ["حلول الرهن العقاري", "قروض الاستثمار", "التمويل المؤقت", "موافقة سريعة"],
    price: "Competitive rates",
    priceAr: "أسعار تنافسية",
    duration: "30-45 days",
    durationAr: "30-45 يوماً",
    isPopular: false,
    color: "from-orange-500/20 to-red-500/20"
  },
  {
    id: 5,
    title: "Design & Construction",
    titleAr: "التصميم والبناء",
    description: "Architectural design and construction services that bring your vision to life with exceptional craftsmanship.",
    descriptionAr: "خدمات التصميم المعماري والبناء التي تحول رؤيتك إلى واقع بحرفية استثنائية.",
    icon: <Compass className="w-8 h-8" />,
    features: ["Architectural Design", "Interior Design", "Construction", "3D Visualization"],
    featuresAr: ["التصميم المعماري", "التصميم الداخلي", "البناء", "التصور ثلاثي الأبعاد"],
    price: "$150-300/sqft",
    priceAr: "150-300 دولار/قدم مربع",
    duration: "4-18 months",
    durationAr: "4-18 شهراً",
    isPopular: false,
    color: "from-indigo-500/20 to-blue-500/20"
  },
  {
    id: 6,
    title: "Property Marketing",
    titleAr: "التسويق العقاري",
    description: "Comprehensive marketing strategies to showcase properties effectively and achieve optimal sales results.",
    descriptionAr: "استراتيجيات تسويق شاملة لعرض العقارات بفعالية وتحقيق أفضل نتائج المبيعات.",
    icon: <Users className="w-8 h-8" />,
    features: ["Professional Photography", "Digital Marketing", "Social Media", "Lead Generation"],
    featuresAr: ["التصوير الاحترافي", "التسويق الرقمي", "وسائل التواصل الاجتماعي", "توليد العملاء المحتملين"],
    price: "$2,000-5,000",
    priceAr: "2,000-5,000 دولار",
    duration: "1-3 months",
    durationAr: "1-3 أشهر",
    isPopular: true,
    color: "from-green-500/20 to-emerald-500/20"
  }
];

export function ServicesSection() {
  const { language } = useLanguage();
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
    const isHovered = hoveredService === service.id;
    
    return (
      <ScrollAnimation 
        animationType="slideIn" 
        direction={index % 2 === 0 ? 'left' : 'right'}
        delay={index * 0.15}
        className="group h-full"
      >
        <Card 
          className={`relative overflow-hidden bg-gradient-to-br ${service.color} backdrop-blur-sm border-2 border-border/20 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.03] hover:shadow-2xl h-full flex flex-col ${
            service.isPopular ? 'ring-2 ring-primary/30' : ''
          }`}
          onMouseEnter={() => setHoveredService(service.id)}
          onMouseLeave={() => setHoveredService(null)}
        >
          {/* Popular Badge */}
          {service.isPopular && (
            <div className="absolute -top-0 -right-0 z-20">
              <div className="bg-primary text-primary-foreground px-4 py-2 text-xs font-medium transform rotate-45 translate-x-6 translate-y-4">
                <div className="flex items-center gap-1 -rotate-45 -translate-x-2">
                  <Star className="w-3 h-3 fill-current" />
                  {language === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
                </div>
              </div>
            </div>
          )}

          {/* Header with Icon */}
          <div className="p-8 pb-6">
            <div className={`inline-flex p-4 rounded-2xl bg-white/10 backdrop-blur-sm mb-6 transition-all duration-500 ${
              isHovered ? 'scale-110 rotate-3' : 'scale-100 rotate-0'
            }`}>
              <div className="text-primary">
                {service.icon}
              </div>
            </div>

            <h3 className="mb-4 min-h-[3rem] flex items-center">
              {language === 'ar' ? service.titleAr : service.title}
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-6 min-h-[4rem]">
              {language === 'ar' ? service.descriptionAr : service.description}
            </p>
          </div>

          {/* Features List */}
          <div className="px-8 mb-6 flex-1">
            <div className="space-y-3">
              {(language === 'ar' ? service.featuresAr : service.features).map((feature, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-center gap-3 transition-all duration-300 delay-${idx * 100} ${
                    isHovered ? 'translate-x-2' : 'translate-x-0'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing and Info */}
          <div className="px-8 pb-6 mt-auto">
            <div className="flex items-center justify-between mb-4 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">
                  {language === 'ar' ? service.priceAr : service.price}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {language === 'ar' ? service.durationAr : service.duration}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <ProfessionalButton className="w-full group">
                <span>{language === 'ar' ? 'طلب الخدمة' : 'Request Service'}</span>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ${
                  language === 'ar' ? 'rotate-180' : ''
                }`} />
              </ProfessionalButton>
              
              <ProfessionalButton variant="outline" size="sm" className="w-full">
                {language === 'ar' ? 'معرفة المزيد' : 'Learn More'}
              </ProfessionalButton>
            </div>
          </div>

          {/* Hover Effect Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />
        </Card>
      </ScrollAnimation>
    );
  };

  return (
    <section id="services" className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <ScrollAnimation animationType="fadeIn" className="text-center mb-20">
          <div className="space-y-6">
            <Badge variant="outline" className="mx-auto border-primary/30 text-primary">
              <Award className="w-4 h-4 mr-2" />
              {language === 'ar' ? 'خدماتنا المتميزة' : 'Our Premium Services'}
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-bold max-w-4xl mx-auto">
              {language === 'ar' 
                ? 'حلول عقارية شاملة لكل احتياجاتك' 
                : 'Complete Real Estate Solutions for Every Need'
              }
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {language === 'ar' 
                ? 'نقدم مجموعة متكاملة من الخدمات العقارية المصممة خصيصاً لتحقيق أهدافك الاستثمارية مع ضمان أعلى معايير الجودة والاحترافية'
                : 'We offer a comprehensive suite of real estate services designed specifically to achieve your investment goals while ensuring the highest standards of quality and professionalism'
              }
            </p>
          </div>
        </ScrollAnimation>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollAnimation animationType="fadeIn" delay={0.6} className="text-center">
          <Card className="bg-gradient-to-r from-primary/5 via-primary/3 to-primary/5 border-primary/20 p-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              
              <h2 className="text-3xl font-bold mb-4">
                {language === 'ar' 
                  ? 'جاهز لبدء رحلتك العقارية؟' 
                  : 'Ready to Start Your Real Estate Journey?'
                }
              </h2>
              
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                {language === 'ar'
                  ? 'تواصل مع فريق الخبراء لدينا للحصول على استشارة مجانية وخطة مخصصة تناسب احتياجاتك'
                  : 'Contact our expert team for a free consultation and customized plan that suits your needs'
                }
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <ProfessionalButton size="lg" className="px-8">
                  <Users className="w-5 h-5 mr-2" />
                  {language === 'ar' ? 'تحدث مع خبير' : 'Speak with Expert'}
                </ProfessionalButton>
                <ProfessionalButton size="lg" variant="outline" className="px-8">
                  <Clock className="w-5 h-5 mr-2" />
                  {language === 'ar' ? 'احجز استشارة مجانية' : 'Schedule Free Consultation'}
                </ProfessionalButton>
              </div>
            </div>
          </Card>
        </ScrollAnimation>
      </div>
    </section>
  );
}