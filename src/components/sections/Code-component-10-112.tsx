'use client';

import React, { useState } from 'react';
import { useLanguage } from '../../contexts/language-context';
import { ScrollAnimation } from '../scroll-animation';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ProfessionalButton } from '../ui/professional-button';
import { OptimizedImage } from '../ui/optimized-image';
import { 
  Calendar, 
  Clock, 
  User, 
  Eye, 
  ArrowRight,
  BookOpen,
  TrendingUp,
  MessageCircle,
  Share2,
  Heart,
  Filter,
  Search,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  image: string;
  category: string;
  categoryAr: string;
  author: string;
  authorAr: string;
  authorImage: string;
  date: string;
  dateAr: string;
  readTime: string;
  readTimeAr: string;
  views: number;
  likes: number;
  comments: number;
  isFeatured: boolean;
  isRecent: boolean;
  tags: string[];
  tagsAr: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "2024 Real Estate Market Trends: What Investors Should Know",
    titleAr: "اتجاهات السوق العقاري 2024: ما يجب أن يعرفه المستثمرون",
    excerpt: "Comprehensive analysis of the current market conditions, emerging opportunities, and strategic insights for successful real estate investments in 2024.",
    excerptAr: "تحليل شامل للظروف الحالية للسوق والفرص الناشئة والرؤى الاستراتيجية للاستثمارات العقارية الناجحة في 2024.",
    content: "Full detailed content...",
    contentAr: "المحتوى المفصل الكامل...",
    image: "https://images.unsplash.com/photo-1717957566742-fd92d32e01d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwaW52ZXN0bWVudCUyMGFuYWx5c2lzJTIwY2hhcnRzfGVufDF8fHx8MTc1NzI0NzU1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Market Analysis",
    categoryAr: "تحليل السوق",
    author: "Sarah Johnson",
    authorAr: "سارة جونسون",
    authorImage: "https://images.unsplash.com/photo-1698047682129-c3e217ac08b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtZWV0aW5nJTIwZGlzY3Vzc2lvbnxlbnwxfHx8fDE3NTcyNDc1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    date: "March 15, 2024",
    dateAr: "15 مارس 2024",
    readTime: "8 min read",
    readTimeAr: "8 دقائق قراءة",
    views: 2450,
    likes: 156,
    comments: 23,
    isFeatured: true,
    isRecent: true,
    tags: ["Investment", "Market Trends", "Analysis"],
    tagsAr: ["استثمار", "اتجاهات السوق", "تحليل"]
  },
  {
    id: 2,
    title: "Sustainable Architecture: Building the Future",
    titleAr: "العمارة المستدامة: بناء المستقبل",
    excerpt: "Exploring innovative sustainable design principles and green building technologies that are reshaping the construction industry.",
    excerptAr: "استكشاف مبادئ التصميم المستدام المبتكرة وتقنيات البناء الأخضر التي تعيد تشكيل صناعة البناء.",
    content: "Full detailed content...",
    contentAr: "المحتوى المفصل الكامل...",
    image: "https://images.unsplash.com/photo-1637968892928-705abff0e1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBkZXNpZ24lMjBwbGFubmluZ3xlbnwxfHx8fDE3NTcyNDc1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Architecture",
    categoryAr: "العمارة",
    author: "Michael Chen",
    authorAr: "مايكل تشين",
    authorImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBwcm9qZWN0JTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NTcyMzA4Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    date: "March 10, 2024",
    dateAr: "10 مارس 2024",
    readTime: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    views: 1890,
    likes: 124,
    comments: 18,
    isFeatured: false,
    isRecent: true,
    tags: ["Sustainability", "Design", "Green Building"],
    tagsAr: ["استدامة", "تصميم", "بناء أخضر"]
  },
  {
    id: 3,
    title: "Luxury Interior Design Trends for Modern Homes",
    titleAr: "اتجاهات التصميم الداخلي الفاخر للمنازل العصرية",
    excerpt: "Discover the latest luxury interior design trends that are transforming modern homes into sophisticated living spaces.",
    excerptAr: "اكتشف أحدث اتجاهات التصميم الداخلي الفاخر التي تحول المنازل العصرية إلى مساحات معيشة متطورة.",
    content: "Full detailed content...",
    contentAr: "المحتوى المفصل الكامل...",
    image: "https://images.unsplash.com/photo-1716807335144-33e138f1858a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3MTgxODc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Interior Design",
    categoryAr: "التصميم الداخلي",
    author: "Emma Davis",
    authorAr: "إيما ديفيس",
    authorImage: "https://images.unsplash.com/photo-1698047682129-c3e217ac08b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtZWV0aW5nJTIwZGlzY3Vzc2lvbnxlbnwxfHx8fDE3NTcyNDc1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    date: "March 8, 2024",
    dateAr: "8 مارس 2024",
    readTime: "5 min read",
    readTimeAr: "5 دقائق قراءة",
    views: 1650,
    likes: 98,
    comments: 12,
    isFeatured: true,
    isRecent: true,
    tags: ["Interior Design", "Luxury", "Trends"],
    tagsAr: ["تصميم داخلي", "فخامة", "اتجاهات"]
  },
  {
    id: 4,
    title: "Project Management Best Practices in Construction",
    titleAr: "أفضل الممارسات في إدارة مشاريع البناء",
    excerpt: "Essential strategies and methodologies for successful construction project management, ensuring timely delivery and quality results.",
    excerptAr: "الاستراتيجيات والمنهجيات الأساسية لإدارة مشاريع البناء الناجحة، مما يضمن التسليم في الوقت المحدد ونتائج عالية الجودة.",
    content: "Full detailed content...",
    contentAr: "المحتوى المفصل الكامل...",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBwcm9qZWN0JTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NTcyMzA4Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Construction",
    categoryAr: "البناء",
    author: "David Wilson",
    authorAr: "ديفيد ويلسون",
    authorImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBwcm9qZWN0JTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NTcyMzA4Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    date: "March 5, 2024",
    dateAr: "5 مارس 2024",
    readTime: "7 min read",
    readTimeAr: "7 دقائق قراءة",
    views: 1320,
    likes: 87,
    comments: 15,
    isFeatured: false,
    isRecent: false,
    tags: ["Construction", "Project Management", "Best Practices"],
    tagsAr: ["بناء", "إدارة مشاريع", "أفضل الممارسات"]
  },
  {
    id: 5,
    title: "Investment Strategies for First-Time Property Buyers",
    titleAr: "استراتيجيات الاستثمار لمشتري العقارات الجدد",
    excerpt: "A comprehensive guide for newcomers to property investment, covering essential strategies and common pitfalls to avoid.",
    excerptAr: "دليل شامل للوافدين الجدد على استثمار العقارات، يغطي الاستراتيجيات الأساسية والأخطاء الشائعة التي يجب تجنبها.",
    content: "Full detailed content...",
    contentAr: "المحتوى المفصل الكامل...",
    image: "https://images.unsplash.com/photo-1717957566742-fd92d32e01d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9wZXJ0eSUyMG1hcmtldCUyMHRyZW5kcyUyMGdyYXBofGVufDF8fHx8MTc1NzI0NzU2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Investment",
    categoryAr: "الاستثمار",
    author: "Lisa Martinez",
    authorAr: "ليزا مارتينيز",
    authorImage: "https://images.unsplash.com/photo-1698047682129-c3e217ac08b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtZWV0aW5nJTIwZGlzY3Vzc2lvbnxlbnwxfHx8fDE3NTcyNDc1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    date: "March 1, 2024",
    dateAr: "1 مارس 2024",
    readTime: "9 min read",
    readTimeAr: "9 دقائق قراءة",
    views: 2180,
    likes: 143,
    comments: 28,
    isFeatured: false,
    isRecent: false,
    tags: ["Investment", "First Time Buyers", "Strategy"],
    tagsAr: ["استثمار", "المشترون الجدد", "استراتيجية"]
  },
  {
    id: 6,
    title: "Smart Home Technology Integration in Modern Properties",
    titleAr: "تكامل تقنيات المنزل الذكي في العقارات العصرية",
    excerpt: "Exploring the latest smart home technologies and their impact on property values and living experiences.",
    excerptAr: "استكشاف أحدث تقنيات المنزل الذكي وتأثيرها على قيم العقارات وتجارب المعيشة.",
    content: "Full detailed content...",
    contentAr: "المحتوى المفصل الكامل...",
    image: "https://images.unsplash.com/photo-1716807335144-33e138f1858a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3MTgxODc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Technology",
    categoryAr: "التكنولوجيا",
    author: "James Anderson",
    authorAr: "جيمس أندرسون",
    authorImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBwcm9qZWN0JTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NTcyMzA4Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    date: "February 28, 2024",
    dateAr: "28 فبراير 2024",
    readTime: "6 min read",
    readTimeAr: "6 دقائق قراءة",
    views: 1450,
    likes: 76,
    comments: 19,
    isFeatured: true,
    isRecent: false,
    tags: ["Smart Home", "Technology", "Modern Living"],
    tagsAr: ["منزل ذكي", "تكنولوجيا", "معيشة عصرية"]
  }
];

export function BlogSection() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const categories = [
    { id: 'all', label: language === 'ar' ? 'جميع المقالات' : 'All Articles' },
    { id: 'Market Analysis', label: language === 'ar' ? 'تحليل السوق' : 'Market Analysis' },
    { id: 'Architecture', label: language === 'ar' ? 'العمارة' : 'Architecture' },
    { id: 'Interior Design', label: language === 'ar' ? 'التصميم الداخلي' : 'Interior Design' },
    { id: 'Construction', label: language === 'ar' ? 'البناء' : 'Construction' },
    { id: 'Investment', label: language === 'ar' ? 'الاستثمار' : 'Investment' },
    { id: 'Technology', label: language === 'ar' ? 'التكنولوجيا' : 'Technology' }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  const featuredPosts = blogPosts.filter(post => post.isFeatured).slice(0, 3);

  const toggleLike = (postId: number) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return num.toString();
  };

  const BlogCard = ({ post, index, featured = false }: { post: BlogPost; index: number; featured?: boolean }) => {
    const isLiked = likedPosts.has(post.id);

    return (
      <ScrollAnimation 
        animationType="slideIn" 
        direction={index % 2 === 0 ? 'left' : 'right'}
        delay={index * 0.1}
        className="group h-full"
      >
        <Card className={`relative overflow-hidden bg-card border-2 border-border/20 hover:border-primary/30 transition-all duration-500 transform hover:scale-[1.02] hover:shadow-2xl h-full flex flex-col ${
          featured ? 'ring-2 ring-primary/20 md:col-span-2' : ''
        }`}>
          {/* Featured Badge */}
          {post.isFeatured && (
            <div className="absolute top-4 right-4 z-20">
              <Badge className="bg-primary text-primary-foreground border-0 flex items-center gap-1 px-3 py-1">
                <BookOpen className="w-3 h-3" />
                {language === 'ar' ? 'مقال مميز' : 'Featured'}
              </Badge>
            </div>
          )}

          {/* Recent Badge */}
          {post.isRecent && (
            <div className="absolute top-4 left-4 z-20">
              <Badge variant="outline" className="bg-green-500/10 border-green-500/30 text-green-600 border-0 flex items-center gap-1 px-3 py-1">
                <TrendingUp className="w-3 h-3" />
                {language === 'ar' ? 'جديد' : 'New'}
              </Badge>
            </div>
          )}

          {/* Image Container */}
          <div className={`relative overflow-hidden ${featured ? 'h-80' : 'h-64'}`}>
            <OptimizedImage
              src={post.image}
              alt={language === 'ar' ? post.titleAr : post.title}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Category Tag */}
            <div className="absolute bottom-4 left-4">
              <Badge className="bg-primary/90 text-white border-0">
                {language === 'ar' ? post.categoryAr : post.category}
              </Badge>
            </div>

            {/* Engagement Stats */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-white flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {formatNumber(post.views)}
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(post.id);
                }}
                className={`bg-white/10 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-white flex items-center gap-1 transition-colors duration-200 hover:bg-white/20 ${
                  isLiked ? 'text-red-400' : ''
                }`}
              >
                <Heart className={`w-3 h-3 ${isLiked ? 'fill-current' : ''}`} />
                {formatNumber(post.likes + (isLiked ? 1 : 0))}
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-1">
            {/* Author and Date */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <OptimizedImage
                    src={post.authorImage}
                    alt={language === 'ar' ? post.authorAr : post.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm text-muted-foreground">
                  {language === 'ar' ? post.authorAr : post.author}
                </span>
              </div>
              
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {language === 'ar' ? post.dateAr : post.date}
              </div>
              
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {language === 'ar' ? post.readTimeAr : post.readTime}
              </div>
            </div>

            {/* Title and Excerpt */}
            <div className="space-y-3 mb-6 flex-1">
              <h3 className={`font-semibold text-foreground line-clamp-2 ${
                featured ? 'text-2xl leading-tight' : 'text-lg'
              }`}>
                {language === 'ar' ? post.titleAr : post.title}
              </h3>
              
              <p className={`text-muted-foreground leading-relaxed ${
                featured ? 'line-clamp-3' : 'line-clamp-2'
              }`}>
                {language === 'ar' ? post.excerptAr : post.excerpt}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {(language === 'ar' ? post.tagsAr : post.tags).slice(0, 3).map((tag, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs bg-primary/5 text-primary border-primary/20">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-border/30 mt-auto">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MessageCircle className="w-3 h-3" />
                  {post.comments}
                </div>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                  <Share2 className="w-3 h-3" />
                  {language === 'ar' ? 'مشاركة' : 'Share'}
                </button>
              </div>

              <ProfessionalButton size="sm" variant="ghost" className="text-primary hover:bg-primary/5">
                {language === 'ar' ? 'قراءة المزيد' : 'Read More'}
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ${
                  language === 'ar' ? 'rotate-180' : ''
                }`} />
              </ProfessionalButton>
            </div>
          </div>
        </Card>
      </ScrollAnimation>
    );
  };

  return (
    <section id="blog" className="py-20 bg-accent/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, transparent 25%, currentColor 25%), linear-gradient(-45deg, transparent 25%, currentColor 25%), linear-gradient(45deg, currentColor 75%, transparent 75%), linear-gradient(-45deg, currentColor 75%, transparent 75%)`,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <ScrollAnimation animationType="fadeIn" className="text-center mb-16">
          <div className="space-y-6">
            <Badge variant="outline" className="mx-auto border-primary/30 text-primary">
              <BookOpen className="w-4 h-4 mr-2" />
              {language === 'ar' ? 'مدونتنا العقارية' : 'Real Estate Blog'}
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-bold max-w-4xl mx-auto">
              {language === 'ar' 
                ? 'رؤى وأفكار عقارية حصرية' 
                : 'Exclusive Real Estate Insights'
              }
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {language === 'ar' 
                ? 'اكتشف أحدث الاتجاهات والنصائح المهنية والتحليلات المتعمقة من خبراء الصناعة لتبقى دائماً في المقدمة'
                : 'Discover the latest trends, professional tips, and in-depth analysis from industry experts to stay ahead of the curve'
              }
            </p>
          </div>
        </ScrollAnimation>

        {/* Featured Posts */}
        <ScrollAnimation animationType="fadeIn" delay={0.2} className="mb-20">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-primary" />
              {language === 'ar' ? 'المقالات المميزة' : 'Featured Articles'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} featured={index === 0} />
            ))}
          </div>
        </ScrollAnimation>

        {/* Category Filter */}
        <ScrollAnimation animationType="fadeIn" delay={0.3} className="mb-12">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <ProfessionalButton
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedCategory(category.id);
                  setCurrentPage(1);
                }}
                className="transition-all duration-300"
              >
                <Filter className="w-4 h-4 mr-2" />
                {category.label}
              </ProfessionalButton>
            ))}
          </div>
        </ScrollAnimation>

        {/* All Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <ScrollAnimation animationType="fadeIn" delay={0.4} className="flex justify-center gap-4">
            <ProfessionalButton
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              {language === 'ar' ? 'السابق' : 'Previous'}
            </ProfessionalButton>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <ProfessionalButton
                  key={i + 1}
                  variant={currentPage === i + 1 ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(i + 1)}
                  className="w-10 h-10 p-0"
                >
                  {i + 1}
                </ProfessionalButton>
              ))}
            </div>

            <ProfessionalButton
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              {language === 'ar' ? 'التالي' : 'Next'}
              <ChevronRight className="w-4 h-4 ml-2" />
            </ProfessionalButton>
          </ScrollAnimation>
        )}

        {/* Newsletter Subscription */}
        <ScrollAnimation animationType="fadeIn" delay={0.5} className="mt-20 text-center">
          <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-primary/20 p-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              
              <h2 className="text-3xl font-bold">
                {language === 'ar' 
                  ? 'اشترك في نشرتنا الإخبارية' 
                  : 'Subscribe to Our Newsletter'
                }
              </h2>
              
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'احصل على أحدث المقالات والتحليلات العقارية مباشرة في بريدك الإلكتروني'
                  : 'Get the latest articles and real estate insights delivered directly to your inbox'
                }
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <div className="flex-1">
                  <input
                    type="email"
                    placeholder={language === 'ar' ? 'البريد الإلكتروني' : 'Email address'}
                    className="w-full px-4 py-3 rounded-lg border border-border/30 bg-background focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <ProfessionalButton size="lg" className="px-8">
                  {language === 'ar' ? 'اشتراك' : 'Subscribe'}
                </ProfessionalButton>
              </div>
            </div>
          </Card>
        </ScrollAnimation>
      </div>
    </section>
  );
}