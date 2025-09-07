import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './dialog';
import { OptimizedImage } from './optimized-image';
import { ProfessionalButton } from './professional-button';
import { Badge } from './badge';
import { Avatar, AvatarImage, AvatarFallback } from './avatar';
import { useLanguage } from '../../contexts/language-context';
import { 
  X, 
  MapPin, 
  Home, 
  Bath, 
  Bed, 
  Square, 
  Calendar,
  Star,
  Phone,
  Mail,
  Heart,
  Share2,
  ArrowLeft,
  ArrowRight,
  Building2,
  Shield,
  Car,
  Wifi,
  Wind,
  Trees
} from 'lucide-react';

interface FlipCardModalProps {
  property: {
    id: string;
    image: string;
    title: string;
    type: string;
    price: string;
    location: string;
    area: string;
    bedrooms?: string;
    bathrooms?: string;
    features: string[];
    description: string;
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const FlipCardModal: React.FC<FlipCardModalProps> = ({
  property,
  open,
  onOpenChange,
}) => {
  const { language, dir } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  if (!property) return null;

  // Mock additional images for gallery
  const propertyImages = [
    property.image,
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1570129477492-45c003edd2be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
  ];

  // Mock agent data
  const agent = {
    name: language === 'ar' ? 'أحمد السالم' : 'Ahmed Al-Salem',
    title: language === 'ar' ? 'مستشار عقاري كبير' : 'Senior Real Estate Consultant',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    rating: '4.9',
    sales: '127',
    phone: '+966 50 123 4567',
    email: 'ahmed.salem@realestate.com'
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % propertyImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length);
  };

  const getFeatureIcon = (feature: string) => {
    const lowerFeature = feature.toLowerCase();
    if (lowerFeature.includes('pool') || lowerFeature.includes('مسبح')) return <Waves className="w-4 h-4" />;
    if (lowerFeature.includes('garden') || lowerFeature.includes('حديقة')) return <Trees className="w-4 h-4" />;
    if (lowerFeature.includes('parking') || lowerFeature.includes('موقف')) return <Car className="w-4 h-4" />;
    if (lowerFeature.includes('security') || lowerFeature.includes('أمان')) return <Shield className="w-4 h-4" />;
    if (lowerFeature.includes('wifi') || lowerFeature.includes('انترنت')) return <Wifi className="w-4 h-4" />;
    if (lowerFeature.includes('ac') || lowerFeature.includes('تكييف')) return <Wind className="w-4 h-4" />;
    return <Building2 className="w-4 h-4" />;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="property-modal-override p-0 overflow-hidden bg-card border-2 border-primary/20">
        <div className="flex flex-col h-full">
          {/* Header */}
          <DialogHeader className="px-4 md:px-6 py-4 border-b border-border/50 bg-card/50 backdrop-blur-sm flex-shrink-0">
            <DialogDescription className="sr-only">
              {language === 'ar' 
                ? `تفاصيل العقار ${property.title} في ${property.location}` 
                : `Property details for ${property.title} in ${property.location}`
              }
            </DialogDescription>
            <div className="flex items-center justify-between">
              <div className="flex items-start md:items-center gap-3 md:gap-4 flex-col md:flex-row flex-1 min-w-0">
                <DialogTitle className="text-lg md:text-2xl font-bold text-primary line-clamp-2 md:line-clamp-1">
                  {property.title}
                </DialogTitle>
                <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20 flex-shrink-0">
                  {property.type}
                </Badge>
              </div>
              
              <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
                    isLiked ? 'bg-red-50 text-red-500' : 'bg-accent hover:bg-accent/80'
                  }`}
                >
                  <Heart className={`w-4 h-4 md:w-5 md:h-5 ${isLiked ? 'fill-current' : ''}`} />
                </button>
                <button className="p-2 rounded-lg bg-accent hover:bg-accent/80 transition-all duration-200 hover:scale-105">
                  <Share2 className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <button
                  onClick={() => onOpenChange(false)}
                  className="p-2 rounded-lg bg-accent hover:bg-accent/80 transition-all duration-200 hover:scale-105"
                >
                  <X className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between flex-wrap gap-2 mt-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="text-sm md:text-base">{property.location}</span>
              </div>
              <div className="text-xl md:text-3xl font-bold text-primary">
                {property.price}
              </div>
            </div>
          </DialogHeader>

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
              {/* Left Side - Image Gallery */}
              <div className="relative bg-black/5 min-h-[300px] lg:min-h-full">
                <div className="relative h-full group">
                  <OptimizedImage
                    src={propertyImages[currentImageIndex]}
                    alt={`${property.title} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Image Navigation */}
                  <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={prevImage}
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-200 hover:scale-105"
                    >
                      <ArrowLeft className="w-6 h-6 text-white" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-200 hover:scale-105"
                    >
                      <ArrowRight className="w-6 h-6 text-white" />
                    </button>
                  </div>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1 text-white text-sm">
                    {currentImageIndex + 1} / {propertyImages.length}
                  </div>

                  {/* Thumbnail Strip */}
                  <div className="absolute bottom-4 right-4 hidden md:flex gap-2">
                    {propertyImages.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-10 h-10 lg:w-12 lg:h-12 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                          currentImageIndex === index 
                            ? 'border-white scale-105' 
                            : 'border-white/30 hover:border-white/60'
                        }`}
                      >
                        <OptimizedImage
                          src={img}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side - Property Details */}
              <div className="p-4 md:p-6 overflow-y-auto max-h-[calc(90vh-120px)] lg:max-h-full">
                <div className="space-y-6">
                  {/* Property Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {property.bedrooms && (
                      <div className="text-center p-3 bg-accent/30 rounded-lg">
                        <Bed className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="font-bold text-foreground">{property.bedrooms}</div>
                        <div className="text-xs text-muted-foreground">
                          {language === 'ar' ? 'غرف النوم' : 'Bedrooms'}
                        </div>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div className="text-center p-3 bg-accent/30 rounded-lg">
                        <Bath className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="font-bold text-foreground">{property.bathrooms}</div>
                        <div className="text-xs text-muted-foreground">
                          {language === 'ar' ? 'الحمامات' : 'Bathrooms'}
                        </div>
                      </div>
                    )}
                    <div className="text-center p-3 bg-accent/30 rounded-lg">
                      <Square className="w-6 h-6 mx-auto mb-2 text-primary" />
                      <div className="font-bold text-foreground">{property.area}</div>
                      <div className="text-xs text-muted-foreground">
                        {language === 'ar' ? 'المساحة' : 'Area'}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-accent/30 rounded-lg">
                      <Home className="w-6 h-6 mx-auto mb-2 text-primary" />
                      <div className="font-bold text-foreground">{property.type}</div>
                      <div className="text-xs text-muted-foreground">
                        {language === 'ar' ? 'النوع' : 'Type'}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-lg text-primary">
                      {language === 'ar' ? 'الوصف' : 'Description'}
                    </h3>
                    <p className="text-foreground/80 leading-relaxed">
                      {property.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-lg text-primary">
                      {language === 'ar' ? 'المميزات' : 'Features'}
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {property.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          {getFeatureIcon(feature)}
                          <span className="text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Agent Information */}
                  <div className="space-y-3 p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <h3 className="font-bold text-lg text-primary">
                      {language === 'ar' ? 'معلومات الوسيط' : 'Agent Information'}
                    </h3>
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16 border-2 border-primary/30">
                        <AvatarImage src={agent.image} alt={agent.name} />
                        <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                          {agent.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground">{agent.name}</h4>
                        <p className="text-sm text-muted-foreground">{agent.title}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium">{agent.rating}</span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {agent.sales} {language === 'ar' ? 'مبيعة' : 'sales'}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <ProfessionalButton variant="outline" size="sm" className="gap-2">
                        <Phone className="w-4 h-4" />
                        {language === 'ar' ? 'اتصال' : 'Call'}
                      </ProfessionalButton>
                      <ProfessionalButton variant="outline" size="sm" className="gap-2">
                        <Mail className="w-4 h-4" />
                        {language === 'ar' ? 'إيميل' : 'Email'}
                      </ProfessionalButton>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    <ProfessionalButton variant="primary" size="default" className="w-full">
                      {language === 'ar' ? 'حجز موعد معاينة' : 'Schedule Viewing'}
                    </ProfessionalButton>
                    <ProfessionalButton variant="outline" size="default" className="w-full">
                      {language === 'ar' ? 'طلب معلومات إضافية' : 'Request More Info'}
                    </ProfessionalButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Add Waves component for pool icon
const Waves: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M3 12C5.483 12 6.5 9 9 9C11.5 9 12.517 12 15 12C17.483 12 18.5 9 21 9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 16C5.483 16 6.5 13 9 13C11.5 13 12.517 16 15 16C17.483 16 18.5 13 21 13"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);