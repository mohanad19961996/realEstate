import React, { memo, useState } from 'react';
import { motion } from 'motion/react';
import { OptimizedImage } from './optimized-image';
import { ProfessionalButton } from './professional-button';
import { useLanguage } from '../../contexts/language-context';
import { MapPin, Square, Bed, Bath, Star } from 'lucide-react';

interface PropertyCardProps {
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

export const PropertyCard: React.FC<PropertyCardProps> = memo(({ 
  property, 
  delay = 0,
  onViewDetails 
}) => {
  const { dir, language } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(property);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: "easeOut"
      }}
      className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-primary/30"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <OptimizedImage
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          decoding="async"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
        
        {/* Price Badge */}
        <div className={`absolute top-4 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-bold shadow-lg backdrop-blur-sm ${
          dir === 'rtl' ? 'right-4' : 'left-4'
        }`}>
          {property.price}
        </div>
        
        {/* Type Badge */}
        <div className={`absolute top-4 bg-background/95 text-foreground px-3 py-1.5 rounded-xl text-sm font-medium shadow-lg backdrop-blur-sm border border-border/50 ${
          dir === 'rtl' ? 'left-4' : 'right-4'
        }`}>
          {property.type}
        </div>

        {/* Featured Badge */}
        <div className="absolute top-16 left-4 bg-yellow-500 text-black px-3 py-1 rounded-xl text-xs font-bold shadow-lg backdrop-blur-sm flex items-center gap-1">
          <Star size={12} fill="currentColor" />
          {language === 'ar' ? 'مميز' : 'Featured'}
        </div>

        {/* Image Overlay Content */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="font-bold text-xl mb-2 line-clamp-2 drop-shadow-lg">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 text-white/90 text-sm">
            <MapPin size={14} />
            <span>{property.location}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-4">
        {/* Description */}
        <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
          {property.description}
        </p>

        {/* Key Features */}
        <div className="space-y-2">
          <h4 className="font-semibold text-foreground text-sm">
            {language === 'ar' ? 'المميزات الرئيسية' : 'Key Features'}
          </h4>
          <div className="flex flex-wrap gap-2">
            {property.features.slice(0, 3).map((feature, index) => (
              <span
                key={index}
                className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium border border-primary/20 hover:bg-primary/20 transition-colors"
              >
                {feature}
              </span>
            ))}
            {property.features.length > 3 && (
              <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-medium">
                +{property.features.length - 3} {language === 'ar' ? 'المزيد' : 'more'}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <ProfessionalButton 
            variant="primary" 
            size="sm" 
            className="flex-1"
            onClick={handleViewDetails}
          >
            {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
          </ProfessionalButton>
          <ProfessionalButton 
            variant="outline" 
            size="sm" 
            className="flex-1"
          >
            {language === 'ar' ? 'حجز جولة' : 'Book Tour'}
          </ProfessionalButton>
        </div>

        {/* Metric Cards at Bottom */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border/50">
          <div className="text-center p-3 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors">
            <div className="flex items-center justify-center gap-1 text-primary mb-1">
              <Square size={14} />
            </div>
            <div className="text-xs text-muted-foreground font-medium mb-1">
              {language === 'ar' ? 'المساحة' : 'Area'}
            </div>
            <div className="font-bold text-foreground text-sm">{property.area}</div>
          </div>
          
          {property.bedrooms && (
            <div className="text-center p-3 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors">
              <div className="flex items-center justify-center gap-1 text-primary mb-1">
                <Bed size={14} />
              </div>
              <div className="text-xs text-muted-foreground font-medium mb-1">
                {language === 'ar' ? 'الغرف' : 'Beds'}
              </div>
              <div className="font-bold text-foreground text-sm">
                {property.bedrooms?.replace(/[^\d]/g, '')}
              </div>
            </div>
          )}
          
          {property.bathrooms && (
            <div className="text-center p-3 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors">
              <div className="flex items-center justify-center gap-1 text-primary mb-1">
                <Bath size={14} />
              </div>
              <div className="text-xs text-muted-foreground font-medium mb-1">
                {language === 'ar' ? 'الحمامات' : 'Baths'}
              </div>
              <div className="font-bold text-foreground text-sm">
                {property.bathrooms?.replace(/[^\d]/g, '')}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
});

PropertyCard.displayName = 'PropertyCard';