import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/language-context';
import { ScrollAnimation } from '../scroll-animation';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ProfessionalButton } from '../ui/professional-button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Calendar,
  Clock,
  User,
  ArrowRight,
  Eye,
  Share2,
  BookOpen,
  TrendingUp,
  Home,
  Zap
} from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  author: string;
  authorAr: string;
  date: string;
  dateAr: string;
  readTime: string;
  readTimeAr: string;
  image: string;
  category: string;
  categoryAr: string;
  views: string;
  icon: React.ReactNode;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Future of Real Estate Investment in 2024",
    titleAr: "مستقبل الاستثمار العقاري في عام 2024",
    excerpt: "Discover the latest trends and opportunities shaping the real estate market this year.",
    excerptAr: "اكتشف أحدث الاتجاهات والفرص التي تشكل السوق العقاري هذا العام.",
    content: `The real estate market is experiencing unprecedented changes as we move through 2024. Digital transformation, sustainability initiatives, and changing demographics are reshaping how we think about property investment.

Technology Integration
Smart homes and IoT devices are no longer luxury features – they're becoming standard expectations. Properties equipped with smart thermostats, security systems, and energy management tools are commanding premium prices and attracting tech-savvy buyers.

Sustainable Development
Green building certifications and energy-efficient properties are seeing increased demand. Investors are recognizing that sustainable properties not only contribute to environmental conservation but also offer better long-term returns through reduced operating costs.

Market Opportunities
Emerging neighborhoods with good infrastructure development plans present excellent investment opportunities. The key is identifying areas before they become mainstream, allowing investors to capitalize on future growth.

Investment Strategies
Diversification remains crucial. Consider mixing residential, commercial, and even industrial properties in your portfolio. Each sector responds differently to market conditions, providing stability through economic fluctuations.

The future belongs to informed investors who can adapt to changing market conditions while maintaining focus on fundamental investment principles.`,
    contentAr: `يشهد السوق العقاري تغييرات لم يسبق لها مثيل مع دخولنا في عام 2024. التحول الرقمي ومبادرات الاستدامة والتغييرات الديموغرافية تعيد تشكيل طريقة تفكيرنا في الاستثمار العقاري.

التكامل التكنولوجي
المنازل الذكية وأجهزة إنترنت الأشياء لم تعد ميزات فاخرة - بل أصبحت توقعات معيارية. العقارات المجهزة بمنظمات حرارة ذكية وأنظمة أمان وأدوات إدارة الطاقة تحصل على أسعار مميزة وتجذب المشترين المهتمين بالتكنولوجيا.

التطوير المستدام
شهادات البناء الأخضر والعقارات الموفرة للطاقة تشهد طلباً متزايداً. المستثمرون يدركون أن العقارات المستدامة لا تساهم فقط في الحفاظ على البيئة بل تقدم أيضاً عوائد أفضل على المدى الطويل من خلال تقليل تكاليف التشغيل.

الفرص السوقية
الأحياء الناشئة مع خطط تطوير البنية التحتية الجيدة تقدم فرص استثمارية ممتازة. المفتاح هو تحديد المناطق قبل أن تصبح سائدة، مما يتيح للمستثمرين الاستفادة من النمو المستقبلي.

استراتيجيات الاستثمار
التنويع يبقى أمراً بالغ الأهمية. فكر في مزج العقارات السكنية والتجارية وحتى الصناعية في محفظتك. كل قطاع يستجيب بشكل مختلف لظروف السوق، مما يوفر الاستقرار خلال التقلبات الاقتصادية.

المستقبل ينتمي للمستثمرين المطلعين الذين يمكنهم التكيف مع ظروف السوق المتغيرة مع الحفاظ على التركيز على مبادئ الاستثمار الأساسية.`,
    author: "Ahmed Al-Rashid",
    authorAr: "أحمد الراشد",
    date: "January 15, 2024",
    dateAr: "15 يناير 2024",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    image: "https://images.unsplash.com/photo-1507149833265-60c372daea22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZWFsJTIwZXN0YXRlJTIwaW52ZXN0bWVudHxlbnwxfHx8fDE3NTcyNDg3OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Investment",
    categoryAr: "استثمار",
    views: "2.4k",
    icon: <TrendingUp className="w-4 h-4" />,
    featured: true
  },
  {
    id: 2,
    title: "Luxury Properties: Architecture Meets Innovation",
    titleAr: "العقارات الفاخرة: حيث تلتقي العمارة بالابتكار",
    excerpt: "Explore how modern architecture is redefining luxury living spaces.",
    excerptAr: "استكشف كيف تعيد العمارة الحديثة تعريف مساحات المعيشة الفاخرة.",
    content: `Luxury real estate is undergoing a renaissance, blending timeless architectural principles with cutting-edge innovation to create homes that are both beautiful and functional.

Architectural Excellence
Modern luxury properties are characterized by clean lines, open spaces, and seamless integration with the natural environment. Floor-to-ceiling windows, minimalist design elements, and premium materials create an atmosphere of sophistication and tranquility.

Smart Home Integration
Today's luxury homes feature comprehensive smart home systems that control everything from lighting and climate to security and entertainment. Voice-activated controls, automated window treatments, and integrated sound systems are standard features.

Sustainable Luxury
High-end properties are increasingly incorporating sustainable technologies without compromising on comfort or aesthetics. Solar panels, geothermal heating systems, and rainwater harvesting systems are being elegantly integrated into luxury designs.

Outdoor Living Spaces
The concept of luxury living extends beyond interior spaces. Infinity pools, outdoor kitchens, landscaped gardens, and entertainment areas create resort-like experiences at home.

Market Trends
The luxury market is seeing increased demand for properties that offer privacy, space, and unique architectural features. Buyers are willing to pay premium prices for homes that provide exceptional experiences and long-term value.

Investment Perspective
Luxury properties in prime locations continue to appreciate in value, making them attractive investment opportunities for discerning investors seeking both lifestyle benefits and financial returns.`,
    contentAr: `العقارات الفاخرة تشهد نهضة، حيث تمزج بين المبادئ المعمارية الخالدة والابتكار المتطور لإنشاء منازل جميلة ووظيفية في آن واحد.

التميز المعماري
العقارات الفاخرة الحديثة تتميز بالخطوط النظيفة والمساحات المفتوحة والتكامل السلس مع البيئة الطبيعية. النوافذ من الأرض إلى السقف وعناصر التصميم البسيطة والمواد المميزة تخلق جواً من الأناقة والهدوء.

تكامل المنزل الذكي
منازل اليوم الفاخرة تتميز بأنظمة منزل ذكي شاملة تتحكم في كل شيء من الإضاءة والمناخ إلى الأمان والترفيه. التحكم بالصوت ومعالجات النوافذ الآلية وأنظمة الصوت المدمجة هي ميزات معيارية.

الفخامة المستدامة
العقارات الراقية تدمج بشكل متزايد التقنيات المستدامة دون التنازل عن الراحة أو الجماليات. الألواح الشمسية وأنظمة التدفئة الجوفية وأنظمة حصاد مياه الأمطار يتم دمجها بأناقة في التصاميم الفاخرة.

مساحات المعيشة الخارجية
مفهوم المعيشة الفاخرة يمتد خارج المساحات الداخلية. برك اللانهاية والمطابخ الخارجية والحدائق المنسقة ومناطق الترفيه تخلق تجارب تشبه المنتجعات في المنزل.

اتجاهات السوق
السوق الفاخر يشهد طلباً متزايداً على العقارات التي توفر الخصوصية والمساحة والميزات المعمارية الفريدة. المشترون مستعدون لدفع أسعار مميزة للمنازل التي توفر تجارب استثنائية وقيمة طويلة الأمد.

منظور الاستثمار
العقارات الفاخرة في المواقع المميزة تستمر في الارتفاع في القيمة، مما يجعلها فرص استثمارية جذابة للمستثمرين المميزين الذين يسعون لمزايا نمط الحياة والعوائد المالية.`,
    author: "Sara Al-Zahra",
    authorAr: "سارة الزهراء",
    date: "January 10, 2024",
    dateAr: "10 يناير 2024",
    readTime: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    image: "https://images.unsplash.com/photo-1590560041498-ef79363d9f0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcm9wZXJ0eSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTcyNDg3OTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Architecture",
    categoryAr: "عمارة",
    views: "1.8k",
    icon: <Home className="w-4 h-4" />
  },
  {
    id: 3,
    title: "Smart Home Technology: The New Standard",
    titleAr: "تقنية المنزل الذكي: المعيار الجديد",
    excerpt: "How smart home features are becoming essential in modern real estate.",
    excerptAr: "كيف تصبح ميزات المنزل الذكي أساسية في العقارات الحديثة.",
    content: `Smart home technology has evolved from a luxury feature to an essential component of modern living. Today's homebuyers expect integrated technology solutions that enhance comfort, security, and efficiency.

Connected Living
The modern smart home is a seamlessly connected ecosystem where devices communicate with each other to create optimal living conditions. From smart thermostats that learn your preferences to lighting systems that adjust based on natural light levels, technology is making homes more responsive to our needs.

Security and Safety
Advanced security systems now include facial recognition, smart locks, and integrated camera systems that can be monitored remotely. Emergency detection systems can identify potential issues like water leaks or gas leaks and automatically shut off utilities while alerting homeowners.

Energy Efficiency
Smart homes significantly reduce energy consumption through intelligent management of heating, cooling, and lighting systems. Energy monitoring tools provide real-time insights into usage patterns, helping homeowners optimize their energy consumption and reduce costs.

Voice Control Integration
Voice assistants have become central hubs for home automation, allowing residents to control multiple systems through simple voice commands. This hands-free approach enhances accessibility and convenience for users of all ages.

Property Value Impact
Homes equipped with comprehensive smart home systems command higher prices and sell faster than traditional properties. The technology is viewed as a valuable investment that pays dividends in both daily convenience and resale value.

Future Developments
Emerging technologies like artificial intelligence and machine learning will make smart homes even more intuitive, predicting and responding to homeowner needs before they're even expressed.`,
    contentAr: `تقنية المنزل الذكي تطورت من كونها ميزة فاخرة إلى مكون أساسي للمعيشة الحديثة. مشتري المنازل اليوم يتوقعون حلول تقنية متكاملة تعزز الراحة والأمان والكفاءة.

المعيشة المتصلة
المنزل الذكي الحديث هو نظام بيئي متصل بسلاسة حيث تتواصل الأجهزة مع بعضها البعض لخلق ظروف معيشية مثلى. من منظمات الحرارة الذكية التي تتعلم تفضيلاتك إلى أنظمة الإضاءة التي تتكيف حسب مستويات الضو�� الطبيعي، التقنية تجعل المنازل أكثر استجابة لاحتياجاتنا.

الأمان والسلامة
أنظمة الأمان المتقدمة تشمل الآن التعرف على الوجوه والأقفال الذكية وأنظمة الكاميرات المتكاملة التي يمكن مراقبتها عن بُعد. أنظمة اكتشاف الطوارئ يمكنها تحديد المشاكل المحتملة مثل تسريبات المياه أو الغاز وإغلاق المرافق تلقائياً مع تنبيه أصحاب المنازل.

كفاءة الطاقة
المنازل الذكية تقلل بشكل كبير من استهلاك الطاقة من خلال الإدارة الذكية لأنظمة التدفئة والتبريد والإضاءة. أدوات مراقبة الطاقة توفر رؤى فورية لأنماط الاستخدام، مما يساعد أصحاب المنازل على تحسين استهلاك الطاقة وتقليل التكاليف.

تكامل التحكم الصوتي
المساعدات الصوتية أصبحت مراكز مركزية للأتمتة المنزلية، مما يتيح للمقيمين التحكم في أنظمة متعددة من خلال أوامر صوتية بسيطة. هذا النهج الخالي من الأيدي يعزز إمكانية الوصول والراحة للمستخدمين من جميع الأعمار.

تأثير قيمة العقار
المنازل المجهزة بأنظمة منزل ذكي شاملة تحصل على أسعار أعلى وتباع بشكل أسرع من العقارات التقليدية. التقنية تُنظر إليها كاستثمار قيم يدفع أرباحاً في الراحة اليومية وقيمة إعادة البيع.

التطورات المستقبلية
التقنيات الناشئة مثل الذكاء الاصطناعي والتعلم الآلي ستجعل المنازل الذكية أكثر بديهية، تتنبأ وتستجيب لاحتياجات أصحاب المنازل قبل حتى التعبير عنها.`,
    author: "Omar Al-Hashimi",
    authorAr: "عمر الهاشمي",
    date: "January 5, 2024",
    dateAr: "5 يناير 2024",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    image: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1NzI0ODgwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Technology",
    categoryAr: "تقنية",
    views: "3.1k",
    icon: <Zap className="w-4 h-4" />
  }
];

interface BlogCardProps {
  post: BlogPost;
  index: number;
  onClick: (e?: React.MouseEvent) => void;
}

function BlogCard({ post, index, onClick }: BlogCardProps) {
  const { language } = useLanguage();

  return (
    <ScrollAnimation 
      animationType="slideUp" 
      delay={index * 0.2}
      className="h-full"
    >
      <Card 
        className="group cursor-pointer overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col"
        onClick={(e) => onClick(e)}
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <ImageWithFallback
            src={post.image}
            alt={language === 'ar' ? post.titleAr : post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
              {post.icon}
              <span className="ml-1">{language === 'ar' ? post.categoryAr : post.category}</span>
            </Badge>
          </div>

          {/* Featured Badge */}
          {post.featured && (
            <div className="absolute top-3 right-3">
              <Badge className="bg-primary text-primary-foreground">
                <BookOpen className="w-3 h-3 mr-1" />
                {language === 'ar' ? 'مميز' : 'Featured'}
              </Badge>
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          {/* Meta Info */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span>{language === 'ar' ? post.authorAr : post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{language === 'ar' ? post.dateAr : post.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{language === 'ar' ? post.readTimeAr : post.readTime}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-semibold mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {language === 'ar' ? post.titleAr : post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1">
            {language === 'ar' ? post.excerptAr : post.excerpt}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Eye className="w-3 h-3" />
              <span>{post.views} {language === 'ar' ? 'مشاهدة' : 'views'}</span>
            </div>

            <ProfessionalButton 
              size="sm" 
              variant="ghost"
              className="group/btn"
              onClick={(e) => onClick(e)}
            >
              {language === 'ar' ? 'اقرأ المزيد' : 'Read More'}
              <ArrowRight className={`w-3 h-3 ml-1 transition-transform duration-300 group-hover/btn:translate-x-1 ${
                language === 'ar' ? 'rotate-180' : ''
              }`} />
            </ProfessionalButton>
          </div>
        </div>
      </Card>
    </ScrollAnimation>
  );
}

interface ArticleModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

function ArticleModal({ post, isOpen, onClose }: ArticleModalProps) {
  const { language } = useLanguage();

  if (!post) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
        <div className="flex flex-col h-full">
          {/* Header Image */}
          <div className="relative h-64 overflow-hidden">
            <ImageWithFallback
              src={post.image}
              alt={language === 'ar' ? post.titleAr : post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            
            {/* Header Content */}
            <div className="absolute bottom-4 left-6 right-6">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                  {post.icon}
                  <span className="ml-1">{language === 'ar' ? post.categoryAr : post.category}</span>
                </Badge>
                {post.featured && (
                  <Badge className="bg-primary text-primary-foreground">
                    <BookOpen className="w-3 h-3 mr-1" />
                    {language === 'ar' ? 'مميز' : 'Featured'}
                  </Badge>
                )}
              </div>
              
              <DialogHeader>
                <DialogTitle className="text-white text-left text-xl leading-tight">
                  {language === 'ar' ? post.titleAr : post.title}
                </DialogTitle>
                <DialogDescription className="text-white/80 text-left">
                  {language === 'ar' ? post.excerptAr : post.excerpt}
                </DialogDescription>
              </DialogHeader>
            </div>
          </div>

          {/* Article Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Meta Info */}
            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6 pb-4 border-b border-border">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{language === 'ar' ? post.authorAr : post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{language === 'ar' ? post.dateAr : post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{language === 'ar' ? post.readTimeAr : post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                <span>{post.views} {language === 'ar' ? 'مشاهدة' : 'views'}</span>
              </div>
            </div>

            {/* Article Body */}
            <div className="prose prose-gray max-w-none dark:prose-invert">
              <div className="whitespace-pre-line leading-relaxed">
                {language === 'ar' ? post.contentAr : post.content}
              </div>
            </div>

            {/* Share Section */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'شارك هذا المقال' : 'Share this article'}
                  </span>
                </div>
                
                <ProfessionalButton size="sm" variant="outline">
                  <Share2 className="w-3 h-3 mr-1" />
                  {language === 'ar' ? 'مشاركة' : 'Share'}
                </ProfessionalButton>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function BlogSection() {
  const { language } = useLanguage();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePostClick = (post: BlogPost, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
  };

  return (
    <section id="blog" className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <ScrollAnimation animationType="fadeIn" className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          
          <h1 className="mb-6 text-[48px]">
            {language === 'ar' ? 'مدونة العقارات' : 'Real Estate Blog'}
          </h1>
          
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {language === 'ar'
              ? 'اكتشف أحدث الاتجاهات والنصائح الخبيرة في عالم العقارات من خلال مقالاتنا المتخصصة'
              : 'Discover the latest trends and expert insights in the real estate world through our specialized articles'
            }
          </p>
        </ScrollAnimation>

        {/* Blog Posts Grid - Show 2 cards on mobile instead of 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {(isMobile ? blogPosts.slice(0, 2) : blogPosts).map((post, index) => (
            <BlogCard
              key={post.id}
              post={post}
              index={index}
              onClick={(e) => handlePostClick(post, e)}
            />
          ))}
        </div>

        {/* View All Button */}
        <ScrollAnimation animationType="fadeIn" delay={0.6} className="text-center">
          <ProfessionalButton size="lg" variant="outline" className="px-8">
            <BookOpen className="w-4 h-4 mr-2" />
            {language === 'ar' ? 'عرض جميع المقالات' : 'View All Articles'}
            <ArrowRight className={`w-4 h-4 ml-2 transition-transform duration-300 hover:translate-x-1 ${
              language === 'ar' ? 'rotate-180' : ''
            }`} />
          </ProfessionalButton>
        </ScrollAnimation>
      </div>

      {/* Article Modal */}
      <ArticleModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}