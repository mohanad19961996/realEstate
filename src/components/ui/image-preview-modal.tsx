import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ChevronLeft, ChevronRight, MapPin, Square, Bed, Bath, Star, Heart, Share2, 
  Car, Shield, Wifi, TreePine, Zap, Eye, Calendar, User, Phone, Mail, Camera,
  Download, Maximize, Play, Info, Home
} from 'lucide-react';
import { OptimizedImage } from './optimized-image';
import { ProfessionalButton } from './professional-button';
import { useLanguage } from '../../contexts/language-context';

interface ImagePreviewModalProps {
  property: any;
  isOpen: boolean;
  onClose: () => void;
}

export const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({ 
  property, 
  isOpen, 
  onClose 
}) => {
  const { language, dir } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showImageInfo, setShowImageInfo] = useState(true);

  // Generate additional property images for preview (simulated)
  const propertyImages = [
    property?.image,
    `https://images.unsplash.com/photo-1720247520862-7e4b14176fa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzU3MjMzMjEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral`,
    `https://images.unsplash.com/photo-1639405069836-f82aa6dcb900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3MjMzMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral`,
    `https://images.unsplash.com/photo-1750420556288-d0e32a6f517b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3MTk1NjMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral`,
    `https://images.unsplash.com/photo-1638799869566-b17fa794c4de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXRocm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc1NzEzMTkzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral`,
    `https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80`,
    `https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80`,
    `https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80`
  ];

  const imageLabels = [
    language === 'ar' ? 'الواجهة الخارجية' : 'Exterior View',
    language === 'ar' ? 'غرفة المعيشة' : 'Living Room',
    language === 'ar' ? 'المطبخ' : 'Kitchen',
    language === 'ar' ? 'غرفة النوم الرئيسية' : 'Master Bedroom',
    language === 'ar' ? 'الحمام' : 'Bathroom',
    language === 'ar' ? 'الشرفة' : 'Balcony',
    language === 'ar' ? 'غرفة الطعام' : 'Dining Room',
    language === 'ar' ? 'إطلالة المدينة' : 'City View'
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % propertyImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length);
  };

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = propertyImages[currentImageIndex];
    link.download = `${property.title}-image-${currentImageIndex + 1}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const amenityIcons: { [key: string]: any } = {
    'WiFi': Wifi,
    'Parking': Car,
    'Security': Shield,
    'Garden': TreePine,
    'Gym': Zap,
    'Pool': Star,
    'Elevator': Home
  };

  if (!property) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`relative ${
              isFullscreen ? 'w-[98vw] h-[98vh]' : 'w-[95vw] max-w-[1400px] h-[92vh]'
            } bg-card rounded-2xl shadow-2xl border border-border/20 overflow-hidden mx-4 transition-all duration-300`}
          >
            {/* Enhanced Header */}
            <div className="absolute top-0 left-0 right-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border/30 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="bg-primary/10 text-primary px-3 py-1.5 rounded-xl text-sm font-medium border border-primary/20 hover:bg-primary/15 transition-colors cursor-pointer"
                  >
                    {property.type || property.propertyType}
                  </motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="bg-primary text-primary-foreground px-3 py-1.5 rounded-xl text-sm font-bold flex items-center gap-1 shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    <Star size={14} fill="currentColor" />
                    {language === 'ar' ? 'مميز' : 'Featured'}
                  </motion.div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye size={14} />
                    <span>{property.views?.toLocaleString() || '1,234'} {language === 'ar' ? 'مشاهدة' : 'views'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={downloadImage}
                    className="p-2 rounded-xl bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
                  >
                    <Download size={18} className="group-hover:text-primary transition-colors" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleFullscreen}
                    className="p-2 rounded-xl bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
                  >
                    <Maximize size={18} className="group-hover:text-primary transition-colors" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className={`p-2 rounded-xl border transition-all duration-200 ${
                      isLiked 
                        ? 'bg-red-500 text-white border-red-500 shadow-lg' 
                        : 'bg-card border-border hover:border-red-500 hover:bg-red-50 hover:text-red-500'
                    }`}
                  >
                    <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-xl bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
                  >
                    <Share2 size={18} className="group-hover:text-primary transition-colors" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClose}
                    className="p-2 rounded-xl bg-card border border-border hover:border-destructive hover:text-destructive hover:bg-destructive/5 transition-all duration-200"
                  >
                    <X size={18} />
                  </motion.button>
                </div>
              </div>
            </div>

            <div className="flex h-full pt-16">
              {/* Enhanced Image Gallery Section */}
              <div className={`${isFullscreen ? 'flex-1' : 'flex-[2]'} relative bg-black group`}>
                {/* Main Image */}
                <div className="relative h-full overflow-hidden">
                  <OptimizedImage
                    src={propertyImages[currentImageIndex]}
                    alt={`${property.title} - ${imageLabels[currentImageIndex]}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  {/* Image Info Overlay */}
                  <AnimatePresence>
                    {showImageInfo && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-xl"
                      >
                        <div className="flex items-center gap-2">
                          <Camera size={16} />
                          <span className="font-medium">{imageLabels[currentImageIndex]}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Enhanced Navigation Arrows */}
                  <motion.button
                    whileHover={{ scale: 1.1, x: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-4 rounded-full backdrop-blur-sm transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    <ChevronLeft size={24} />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1, x: 2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-4 rounded-full backdrop-blur-sm transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    <ChevronRight size={24} />
                  </motion.button>

                  {/* Enhanced Image Counter */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                    <Camera size={16} />
                    <span>{currentImageIndex + 1} / {propertyImages.length}</span>
                  </div>

                  {/* Image Controls */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowImageInfo(!showImageInfo)}
                      className="bg-black/60 hover:bg-black/80 text-white p-3 rounded-xl backdrop-blur-sm transition-all duration-200"
                    >
                      <Info size={16} />
                    </motion.button>
                  </div>
                </div>

                {/* Enhanced Thumbnail Strip */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6">
                  <div className="flex gap-3 justify-center overflow-x-auto scrollbar-hide">
                    {propertyImages.map((img, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`relative flex-shrink-0 w-20 h-16 rounded-xl overflow-hidden border-3 transition-all duration-300 ${
                          index === currentImageIndex 
                            ? 'border-primary shadow-lg shadow-primary/25 ring-2 ring-primary/30' 
                            : 'border-white/30 hover:border-white/60 hover:shadow-lg'
                        }`}
                      >
                        <OptimizedImage
                          src={img}
                          alt={`${imageLabels[index]} thumbnail`}
                          className="w-full h-full object-cover"
                        />
                        {index === currentImageIndex && (
                          <div className="absolute inset-0 bg-primary/20" />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enhanced Property Details Section */}
              {!isFullscreen && (
                <div className="flex-1 bg-card p-6 overflow-y-auto border-l border-border/30">
                  <div className="space-y-6">
                    {/* Enhanced Header */}
                    <div>
                      <h2 className="text-3xl font-bold text-primary mb-3 line-clamp-2">
                        {property.title}
                      </h2>
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <MapPin size={18} className="text-primary" />
                        <span className="text-lg">{property.location}</span>
                      </div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-4xl font-bold text-primary">
                          {property.price}
                        </div>
                        <div className="flex items-center gap-1 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                          <Calendar size={14} />
                          <span>{language === 'ar' ? 'متوفر الآن' : 'Available Now'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Metrics */}
                    <div className="grid grid-cols-3 gap-3">
                      <motion.div 
                        whileHover={{ scale: 1.02, y: -2 }}
                        className="text-center p-4 bg-accent/20 hover:bg-accent/30 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-200 cursor-pointer"
                      >
                        <div className="flex items-center justify-center gap-1 text-primary mb-2">
                          <Square size={20} />
                        </div>
                        <div className="text-xs text-muted-foreground font-medium mb-1">
                          {language === 'ar' ? 'المساحة' : 'Area'}
                        </div>
                        <div className="font-bold text-foreground text-lg">{property.area} {property.area?.includes('m²') ? '' : 'm²'}</div>
                      </motion.div>
                      
                      {property.bedrooms && (
                        <motion.div 
                          whileHover={{ scale: 1.02, y: -2 }}
                          className="text-center p-4 bg-accent/20 hover:bg-accent/30 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-200 cursor-pointer"
                        >
                          <div className="flex items-center justify-center gap-1 text-primary mb-2">
                            <Bed size={20} />
                          </div>
                          <div className="text-xs text-muted-foreground font-medium mb-1">
                            {language === 'ar' ? 'الغرف' : 'Bedrooms'}
                          </div>
                          <div className="font-bold text-foreground text-lg">
                            {typeof property.bedrooms === 'string' ? property.bedrooms.replace(/[^\d]/g, '') : property.bedrooms}
                          </div>
                        </motion.div>
                      )}
                      
                      {property.bathrooms && (
                        <motion.div 
                          whileHover={{ scale: 1.02, y: -2 }}
                          className="text-center p-4 bg-accent/20 hover:bg-accent/30 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-200 cursor-pointer"
                        >
                          <div className="flex items-center justify-center gap-1 text-primary mb-2">
                            <Bath size={20} />
                          </div>
                          <div className="text-xs text-muted-foreground font-medium mb-1">
                            {language === 'ar' ? 'الحمامات' : 'Bathrooms'}
                          </div>
                          <div className="font-bold text-foreground text-lg">
                            {typeof property.bathrooms === 'string' ? property.bathrooms.replace(/[^\d]/g, '') : property.bathrooms}
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Enhanced Description */}
                    <div>
                      <h3 className="font-semibold text-foreground mb-3 text-lg flex items-center gap-2">
                        <Info size={18} className="text-primary" />
                        {language === 'ar' ? 'الوصف' : 'Description'}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {property.description}
                      </p>
                    </div>

                    {/* Enhanced Features */}
                    <div>
                      <h3 className="font-semibold text-foreground mb-3 text-lg flex items-center gap-2">
                        <Star size={18} className="text-primary" />
                        {language === 'ar' ? 'المميزات' : 'Features'}
                      </h3>
                      <div className="grid grid-cols-1 gap-2">
                        {property.features?.map((feature: string, index: number) => (
                          <motion.div 
                            key={index}
                            whileHover={{ scale: 1.02, x: 4 }}
                            className="flex items-center gap-3 text-sm p-3 rounded-lg bg-accent/10 hover:bg-accent/20 border border-border/20 hover:border-primary/30 transition-all duration-200 cursor-pointer"
                          >
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-foreground font-medium">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Agent Information */}
                    {property.agent && (
                      <div className="p-4 bg-accent/10 rounded-xl border border-border/30">
                        <h3 className="font-semibold text-foreground mb-3 text-lg flex items-center gap-2">
                          <User size={18} className="text-primary" />
                          {language === 'ar' ? 'الوكيل' : 'Agent'}
                        </h3>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <User size={20} className="text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-foreground">{property.agent.name}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-4 mt-1">
                              <span>⭐ {property.agent.rating}</span>
                              <span>{property.agent.sales} {language === 'ar' ? 'مبيعات' : 'sales'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Enhanced Action Buttons */}
                    <div className="space-y-3 pt-4 border-t border-border/30">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <ProfessionalButton 
                          variant="primary" 
                          size="lg" 
                          className="w-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          <Calendar className="w-5 h-5 mr-2" />
                          {language === 'ar' ? 'حجز جولة' : 'Book a Tour'}
                        </ProfessionalButton>
                      </motion.div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <ProfessionalButton 
                            variant="outline" 
                            size="sm" 
                            className="w-full border-2 hover:border-primary hover:bg-primary/5 transition-all duration-300"
                          >
                            <Phone className="w-4 h-4 mr-2" />
                            {language === 'ar' ? 'اتصل بنا' : 'Call'}
                          </ProfessionalButton>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <ProfessionalButton 
                            variant="outline" 
                            size="sm" 
                            className="w-full border-2 hover:border-primary hover:bg-primary/5 transition-all duration-300"
                          >
                            <Mail className="w-4 h-4 mr-2" />
                            {language === 'ar' ? 'رسالة' : 'Email'}
                          </ProfessionalButton>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};