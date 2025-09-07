'use client';

import React, { useState } from 'react';
import { useLanguage } from '../../contexts/language-context';
import { ScrollAnimation } from '../scroll-animation';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ProfessionalButton } from '../ui/professional-button';
import { OptimizedImage } from '../ui/optimized-image';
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
  Shield,
  Play,
  Zap,
  Target
} from 'lucide-react';

interface Service {
  id: number;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  longDescription: string;
  longDescriptionAr: string;
  icon: React.ReactNode;
  image: string;
  features: string[];
  featuresAr: string[];
  benefits: string[];
  benefitsAr: string[];
  price: string;
  priceAr: string;
  duration: string;
  durationAr: string;
  isPopular: boolean;
  color: string;
  bgColor: string;
}

const servicesData: Service[] = [
  {
    id: 1,
    title: "Real Estate Consulting",
    titleAr: "الاستشارات العقارية",
    description: "Expert guidance for making informed property investment decisions",
    descriptionAr: "إرشادات خبراء لاتخاذ قرارات استثمار عقاري مدروسة",
    longDescription: "Our seasoned real estate consultants provide comprehensive market analysis, investment strategies, and risk assessment to help you make profitable decisions. With over 15 years of market expertise, we guide you through every aspect of property investment.",
    longDescriptionAr: "يقدم مستشارونا العقاريون المتمرسون تحليلاً شاملاً للسوق واستراتيجيات استثمارية وتقييم للمخاطر لمساعدتك في اتخاذ قرارات مربحة. مع أكثر من 15 عاماً من الخبرة في السوق، نرشدك خلال كل جانب من جوانب الاستثمار العقاري.",
    icon: <TrendingUp className="w-7 h-7" />,
    image: "https://images.unsplash.com/flagged/photo-1558954157-aa76c0d246c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwY29uc3VsdGluZyUyMG1lZXRpbmd8ZW58MXx8fHwxNzU3MjQ4MTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Market Analysis", "Investment Strategy", "Risk Assessment", "ROI Calculations"],
    featuresAr: ["تحليل السوق", "استراتيجية الاستثمار", "تقييم المخاطر", "حسابات العائد"],
    benefits: ["Increased ROI by 25%", "Risk Reduction", "Expert Market Insights", "Personalized Strategy"],
    benefitsAr: ["زيادة العائد بنسبة 25%", "تقليل المخاطر", "رؤى خبراء السوق", "استراتيجية شخصية"],
    price: "Starting at $500",
    priceAr: "يبدأ من 500 دولار",
    duration: "2-4 weeks",
    durationAr: "2-4 أسابيع",
    isPopular: true,
    color: "text-blue-600",
    bgColor: "bg-blue-50 hover:bg-blue-100"
  },
  {
    id: 2,
    title: "Project Development",
    titleAr: "تطوير المشاريع",
    description: "Complete project lifecycle management from concept to delivery",
    descriptionAr: "إدارة شاملة لدورة حياة المشروع من المفهوم إلى التسليم",
    longDescription: "From initial planning to final handover, we manage every aspect of your development project. Our experienced team ensures quality construction, timely delivery, and budget adherence while maintaining the highest industry standards.",
    longDescriptionAr: "من التخطيط الأولي إلى التسليم النهائي، ندير كل جانب من جوانب مشروع التطوير الخاص بك. يضمن فريقنا ذو الخبرة جودة البناء والتسليم في الوقت المحدد والالتزام بالميزانية مع الحفاظ على أعلى معايي�� الصناعة.",
    icon: <Building2 className="w-7 h-7" />,
    image: "https://images.unsplash.com/photo-1661461623227-7feafeded348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBwcm9qZWN0JTIwZGV2ZWxvcG1lbnR8ZW58MXx8fHwxNzU3MTY0MzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Concept Design", "Construction Management", "Quality Control", "Timeline Management"],
    featuresAr: ["التصميم المفاهيمي", "إدارة البناء", "مراقبة الجودة", "إدارة الجدولة"],
    benefits: ["On-time Delivery", "Quality Assurance", "Cost Control", "Full Project Support"],
    benefitsAr: ["التسليم في الموعد", "ضمان الجودة", "التحكم في التكلفة", "دعم شامل للمشروع"],
    price: "Custom Quote",
    priceAr: "عرض سعر مخصص",
    duration: "6-24 months",
    durationAr: "6-24 شهراً",
    isPopular: false,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50 hover:bg-emerald-100"
  },
  {
    id: 3,
    title: "Property Management",
    titleAr: "إدارة الممتلكات",
    description: "Maximize returns with professional property management",
    descriptionAr: "تحقيق أقصى عوائد مع إدارة ممتلكات احترافية",
    longDescription: "Let our professional property management team handle the day-to-day operations of your investment properties. We maximize your rental income while minimizing your involvement through comprehensive tenant screening, maintenance coordination, and financial reporting.",
    longDescriptionAr: "دع فريق إدارة الممتلكات المحترف لدينا يتولى العمليات اليومية لعقاراتك الاستثمارية. نعظم دخلك الإيجاري بينما نقلل مشاركتك من خلال فحص شامل للمستأجرين وتنسيق الصيانة والتقارير المالية.",
    icon: <Home className="w-7 h-7" />,
    image: "https://images.unsplash.com/photo-1705833936749-4e81acdc0fcd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9wZXJ0eSUyMG1hbmFnZW1lbnQlMjBzZXJ2aWNlc3xlbnwxfHx8fDE3NTcyNDgxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Tenant Management", "Maintenance Coordination", "Rent Collection", "Property Marketing"],
    featuresAr: ["إدارة المستأجرين", "تنسيق الصيانة", "تحصيل الإيجار", "تسويق العقارات"],
    benefits: ["Higher Occupancy Rates", "Reduced Vacancy", "Professional Screening", "24/7 Support"],
    benefitsAr: ["معدلات إشغال أعلى", "تقليل الشواغر", "فحص احترافي", "دعم على مدار الساعة"],
    price: "8-12% of rent",
    priceAr: "8-12% من الإيجار",
    duration: "Ongoing",
    durationAr: "مستمرة",
    isPopular: true,
    color: "text-purple-600",
    bgColor: "bg-purple-50 hover:bg-purple-100"
  },
  {
    id: 4,
    title: "Real Estate Financing",
    titleAr: "التمويل العقاري",
    description: "Flexible financing solutions with competitive rates",
    descriptionAr: "حلول تمويل مرنة بأسعار تنافسية",
    longDescription: "Access a wide range of financing options tailored to your investment goals. Our financing specialists work with top lenders to secure the best rates and terms, making property investment accessible and profitable for investors at every level.",
    longDescriptionAr: "احصل على مجموعة واسعة من خيارات التمويل المصممة خصيصاً لأهداف استثمارك. يعمل أخصائيو التمويل لدينا مع أفضل المقرضين لتأمين أفضل الأسعار والشروط، مما يجعل الاستثمار العقاري متاحاً ومربحاً للمستثمرين على كل المستويات.",
    icon: <Wallet className="w-7 h-7" />,
    image: "https://images.unsplash.com/photo-1729838809728-48566c1ef0e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwZmluYW5jaW5nJTIwbW9ydGdhZ2V8ZW58MXx8fHwxNzU3MjQ4MTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Mortgage Solutions", "Investment Loans", "Bridge Financing", "Quick Approval"],
    featuresAr: ["حلول الرهن العقاري", "قروض الاستثمار", "التمويل المؤقت", "موافقة سريعة"],
    benefits: ["Competitive Rates", "Fast Approval", "Flexible Terms", "Expert Guidance"],
    benefitsAr: ["أسعار تنافسية", "موافقة سريعة", "شروط مرنة", "إرشاد خبير"],
    price: "Competitive rates",
    priceAr: "أسعار تنافسية",
    duration: "30-45 days",
    durationAr: "30-45 يوماً",
    isPopular: false,
    color: "text-orange-600",
    bgColor: "bg-orange-50 hover:bg-orange-100"
  },
  {
    id: 5,
    title: "Design & Construction",
    titleAr: "التصميم والبناء",
    description: "Architectural excellence with exceptional craftsmanship",
    descriptionAr: "التميز المعماري مع حرفية استثنائية",
    longDescription: "Transform your vision into reality with our award-winning design and construction team. We combine innovative architectural design with superior construction quality to create exceptional properties that stand the test of time.",
    longDescriptionAr: "حول رؤيتك إلى واقع مع فريق التصميم والبناء الحائز على جوائز. نجمع بين التصميم المعماري المبتكر وجودة البناء المتفوقة لإنشاء عقارات استثنائية تصمد أمام اختبار الزمن.",
    icon: <Compass className="w-7 h-7" />,
    image: "https://images.unsplash.com/photo-1614795933510-57f3d246b592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc1NzI0ODE3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Architectural Design", "Interior Design", "Construction", "3D Visualization"],
    featuresAr: ["التصميم المعماري", "التصميم الداخلي", "البناء", "التصور ثلاثي الأبعاد"],
    benefits: ["Award-Winning Design", "Premium Materials", "Certified Contractors", "Full Warranty"],
    benefitsAr: ["تصميم حائز على جوائز", "مواد متميزة", "مقاولون معتمدون", "ضمان شامل"],
    price: "$150-300/sqft",
    priceAr: "150-300 دولار/قدم مربع",
    duration: "4-18 months",
    durationAr: "4-18 شهراً",
    isPopular: false,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 hover:bg-indigo-100"
  },
  {
    id: 6,
    title: "Property Marketing",
    titleAr: "التسويق العقاري",
    description: "Strategic marketing for optimal property sales",
    descriptionAr: "تسويق استراتيجي لمبيعات عقارية مثلى",
    longDescription: "Accelerate your property sales with our comprehensive marketing strategies. We use cutting-edge digital marketing, professional photography, and targeted advertising to reach qualified buyers and achieve optimal pricing for your properties.",
    longDescriptionAr: "عجل من مبيعات عقاراتك مع استراتيجيات التسويق الشاملة لدينا. نستخدم التسويق الرقمي المتطور والتصوير الاحترافي والإعلان المستهدف للوصول إلى المشترين المؤهلين وتحقيق التسعير الأمثل لعقاراتك.",
    icon: <Users className="w-7 h-7" />,
    image: "https://images.unsplash.com/flagged/photo-1558954157-aa76c0d246c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwbWFya2V0aW5nJTIwZGlnaXRhbHxlbnwxfHx8fDE3NTcyNDgxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Professional Photography", "Digital Marketing", "Social Media", "Lead Generation"],
    featuresAr: ["التصوير الاحترافي", "التسويق الرقمي", "وسائل التواصل الاجتماعي", "توليد العملاء المحتملين"],
    benefits: ["Faster Sales", "Higher Prices", "Professional Presentation", "Targeted Reach"],
    benefitsAr: ["مبيعات أسرع", "أسعار أعلى", "عرض احترافي", "وصول مستهدف"],
    price: "$2,000-5,000",
    priceAr: "2,000-5,000 دولار",
    duration: "1-3 months",
    durationAr: "1-3 أشهر",
    isPopular: true,
    color: "text-green-600",
    bgColor: "bg-green-50 hover:bg-green-100"
  }
];

export function ServicesSection() {
  const { language } = useLanguage();

  const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
    return (
      <ScrollAnimation 
        animationType="slideIn" 
        direction={index % 2 === 0 ? 'left' : 'right'}
        delay={index * 0.1}
        className="group h-full"
      >
        <Card 
          className={`relative overflow-hidden bg-white dark:bg-card border-2 border-border/20 hover:border-primary/30 transition-all duration-500 transform hover:scale-[1.02] hover:shadow-2xl h-full flex flex-col ${
            service.isPopular ? 'ring-2 ring-primary/20' : ''
          }`}
        >
          {/* Popular Badge */}
          {service.isPopular && (
            <div className="absolute top-2 right-2 z-20">
              <Badge className="bg-primary text-primary-foreground shadow-lg text-xs px-2 py-1">
                <Star className="w-2 h-2 mr-1 fill-current" />
                {language === 'ar' ? 'مميز' : 'Popular'}
              </Badge>
            </div>
          )}

          {/* Service Image */}
          <div className="relative h-32 overflow-hidden">
            <OptimizedImage
              src={service.image}
              alt={language === 'ar' ? service.titleAr : service.title}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
            />
            
            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            
            {/* Icon Container */}
            <div className={`absolute bottom-2 left-2 p-2 rounded-lg ${service.bgColor} backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
              <div className={`${service.color}`}>
                <div className="w-4 h-4">{service.icon}</div>
              </div>
            </div>

            {/* Price Badge */}
            <div className="absolute top-2 left-2">
              <Badge variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white text-xs px-2 py-1">
                <Wallet className="w-2 h-2 mr-1" />
                {language === 'ar' ? service.priceAr : service.price}
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 flex flex-col flex-1">
            {/* Header */}
            <div className="mb-3">
              <h3 className="text-center text-primary font-semibold mb-2 min-h-[1.5rem] flex items-center text-[20px]">
                {language === 'ar' ? service.titleAr : service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-2">
                {language === 'ar' ? service.descriptionAr : service.description}
              </p>
            </div>

            {/* Features */}
            <div className="mb-4 flex-1">
              <div className="space-y-1.5">
                {(language === 'ar' ? service.featuresAr : service.features).slice(0, 3).map((feature, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-2 transition-all duration-300 group-hover:translate-x-1"
                  >
                    <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                    <span className="text-xs">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Duration Info */}
            <div className="mb-4 p-2 bg-accent/50 rounded-lg">
              <div className="flex items-center justify-center gap-2 text-xs">
                <Clock className="w-3 h-3 text-primary" />
                <span className="font-medium">
                  {language === 'ar' ? service.durationAr : service.duration}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 mt-auto">
              <ProfessionalButton size="sm" className="w-full group">
                <Play className="w-3 h-3 mr-2 transition-transform duration-300 group-hover:scale-110" />
                <span>{language === 'ar' ? 'ابدأ الآن' : 'Get Started'}</span>
                <ArrowRight className={`w-3 h-3 ml-2 transition-transform duration-300 group-hover:translate-x-1 ${
                  language === 'ar' ? 'rotate-180' : ''
                }`} />
              </ProfessionalButton>
              
              <ProfessionalButton variant="outline" size="sm" className="w-full text-xs">
                {language === 'ar' ? 'تفاصيل أكثر' : 'Learn More'}
              </ProfessionalButton>
            </div>
          </div>

          {/* Hover Enhancement */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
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
            
            <h1 className="text-5xl md:text-6xl font-bold max-w-4xl mx-auto text-primary">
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
          {servicesData.slice(0, 3).map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>


      </div>
    </section>
  );
}