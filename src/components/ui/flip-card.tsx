import React, { useState, memo, useMemo, useCallback, useEffect } from 'react';
import { motion, useWillChange } from 'motion/react';
import { OptimizedImage } from './optimized-image';
import { ProfessionalButton } from './professional-button';
import { useLanguage } from '../../contexts/language-context';
import { Eye, RotateCcw } from 'lucide-react';

interface FlipCardProps {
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
  };
  delay?: number;
  onViewDetails?: (property: any) => void;
}

export const FlipCard: React.FC<FlipCardProps> = memo(({ property, delay = 0, onViewDetails }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { dir, language } = useLanguage();
  const willChange = useWillChange();

  // Detect if device is mobile/tablet
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Memoize handlers to prevent unnecessary re-renders
  const handleMouseEnter = useCallback(() => {
    if (!isMobile) setIsFlipped(true);
  }, [isMobile]);
  
  const handleMouseLeave = useCallback(() => {
    if (!isMobile) setIsFlipped(false);
  }, [isMobile]);

  const handleFlipClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isMobile) {
      setIsFlipped(!isFlipped);
    }
  }, [isMobile, isFlipped]);

  const handleViewDetails = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onViewDetails?.(property);
  }, [property, onViewDetails]);

  // Memoize feature tags
  const featureTags = useMemo(() => 
    property.features.slice(0, 3).map((feature, index) => (
      <span
        key={index}
        className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium cursor-pointer hover:bg-primary/20 transition-colors border border-primary/20"
      >
        {feature}
      </span>
    )),
    [property.features]
  );

  // Memoize back features
  const backFeatures = useMemo(() => 
    property.features.slice(0, 4).map((feature, index) => (
      <span
        key={index}
        className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs"
      >
        {feature}
      </span>
    )),
    [property.features]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ 
        duration: 0.4, 
        delay,
        ease: "easeOut"
      }}
      className="group perspective-1000 w-full h-[520px] cursor-pointer flip-card-optimized"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ willChange }}
    >
      <motion.div
        className="relative w-full h-full preserve-3d cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ 
          duration: 0.6, 
          ease: "easeInOut"
        }}
        style={{ 
          transformStyle: "preserve-3d",
          willChange: "transform"
        }}
      >
        {/* Front Side */}
        <div
          className="absolute inset-0 w-full h-full backface-hidden rounded-2xl overflow-hidden border-2 border-primary/20 bg-card shadow-xl"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <div className="relative w-full h-full flex flex-col">
            {/* Image Container */}
            <div className="relative h-56 overflow-hidden cursor-pointer flex-shrink-0">
              <OptimizedImage
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 gpu-accelerated"
                loading="lazy"
                decoding="async"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              {/* Price Badge */}
              <div
                className={`absolute top-4 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-bold shadow-lg cursor-pointer backdrop-blur-sm transition-transform duration-200 hover:scale-105 ${
                  dir === 'rtl' ? 'right-4' : 'left-4'
                }`}
              >
                {property.price}
              </div>
              
              {/* Type Badge */}
              <div className={`absolute top-4 bg-card/95 text-foreground px-3 py-1 rounded-xl text-sm font-medium shadow-md backdrop-blur-sm cursor-pointer border border-white/20 ${
                dir === 'rtl' ? 'left-4' : 'right-4'
              }`}>
                {property.type}
              </div>

              {/* Mobile Flip Button - Only visible on mobile */}
              {isMobile && (
                <motion.button
                  onClick={handleFlipClick}
                  className="absolute bottom-4 right-4 bg-primary/90 text-primary-foreground p-3 rounded-full shadow-lg backdrop-blur-sm border border-white/20 hover:bg-primary transition-colors"
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Eye className="w-5 h-5" />
                </motion.button>
              )}

              {/* Image Overlay Info */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-bold text-xl text-white line-clamp-2 cursor-pointer hover:text-white/80 transition-colors mb-2 drop-shadow-lg">
                  {property.title}
                </h3>
                <div className="flex items-center text-white/90 text-sm">
                  <span className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors">
                    📍 {property.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 p-5 space-y-4 cursor-pointer">
              {/* Property Specs */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-accent/30 p-3 rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
                  <div className="text-xs text-muted-foreground font-medium mb-1">
                    {language === 'ar' ? 'المساحة' : 'Area'}
                  </div>
                  <div className="font-bold text-foreground">{property.area}</div>
                </div>
                
                {property.bedrooms && (
                  <div className="bg-accent/30 p-3 rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
                    <div className="text-xs text-muted-foreground font-medium mb-1">
                      {language === 'ar' ? 'الغرف' : 'Rooms'}
                    </div>
                    <div className="font-bold text-foreground">
                      {property.bedrooms} • {property.bathrooms}
                    </div>
                  </div>
                )}
              </div>

              {/* Key Features */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-primary">
                  {language === 'ar' ? 'المميزات الرئيسية:' : 'Key Features:'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {featureTags}
                  {property.features.length > 3 && (
                    <span className="bg-muted text-muted-foreground px-2 py-1 rounded-md text-xs font-medium cursor-pointer hover:bg-muted/80 transition-colors">
                      +{property.features.length - 3} {language === 'ar' ? 'المزيد' : 'more'}
                    </span>
                  )}
                </div>
              </div>

              {/* Property Description Preview */}
              <div className="space-y-2">
                <p className="text-sm text-muted-background line-clamp-2 cursor-pointer hover:text-foreground transition-colors">
                  {property.description}
                </p>
              </div>

              {/* Action Row */}
              <div className="flex items-center justify-between pt-2 border-t border-border/50">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-xs font-medium text-primary cursor-pointer hover:text-primary/80 transition-colors">
                    {language === 'ar' ? 'متوفر الآن' : 'Available Now'}
                  </span>
                </div>
                
                {/* Flip Indicator */}
                {isMobile ? (
                  <motion.button
                    onClick={handleFlipClick}
                    className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium cursor-pointer hover:bg-primary/20 transition-colors border border-primary/20 flex items-center gap-1"
                    whileTap={{ scale: 0.95 }}
                  >
                    <Eye className="w-3 h-3" />
                    {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                  </motion.button>
                ) : (
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium cursor-pointer hover:bg-primary/20 transition-colors border border-primary/20">
                    {language === 'ar' ? 'اقلب للتفاصيل' : 'Hover for details'}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div
          className="absolute inset-0 w-full h-full backface-hidden rounded-2xl overflow-hidden border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 shadow-xl"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="p-6 h-full flex flex-col">
            <div className="flex-1 space-y-4">
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-lg text-primary line-clamp-2 flex-1">
                    {property.title}
                  </h3>
                  {/* Mobile Back Button */}
                  {isMobile && (
                    <motion.button
                      onClick={handleFlipClick}
                      className="ml-2 p-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors flex-shrink-0"
                      whileTap={{ scale: 0.95 }}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </motion.button>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">
                    {property.price}
                  </span>
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-sm">
                    {property.type}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-foreground/80 line-clamp-3">
                {property.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                <h4 className="font-semibold text-primary text-sm">
                  {language === 'ar' ? 'المميزات:' : 'Features:'}
                </h4>
                <div className="flex flex-wrap gap-1">
                  {backFeatures}
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-card/50 p-2 rounded">
                  <span className="text-muted-foreground">
                    {language === 'ar' ? 'الموقع:' : 'Location:'}
                  </span>
                  <div className="font-medium text-foreground">{property.location}</div>
                </div>
                <div className="bg-card/50 p-2 rounded">
                  <span className="text-muted-foreground">
                    {language === 'ar' ? 'المساحة:' : 'Area:'}
                  </span>
                  <div className="font-medium text-foreground">{property.area}</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 space-y-2">
              <ProfessionalButton 
                variant="primary" 
                size="sm" 
                className="w-full"
                onClick={handleViewDetails}
              >
                {language === 'ar' ? 'عرض التفاصيل الكاملة' : 'View Full Details'}
              </ProfessionalButton>
              <ProfessionalButton variant="outline" size="sm" className="w-full">
                {language === 'ar' ? 'حجز جولة' : 'Book Tour'}
              </ProfessionalButton>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

FlipCard.displayName = 'FlipCard';