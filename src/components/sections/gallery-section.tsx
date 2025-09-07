import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/language-context';
import { ScrollAnimation } from '../scroll-animation';
import { ProfessionalButton } from '../ui/professional-button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '../ui/dialog';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Camera, Filter, Eye, Heart, Download, Share2, Grid, X } from 'lucide-react';
import Masonry from 'react-responsive-masonry';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  altAr: string;
  category: 'exterior' | 'interior' | 'luxury' | 'commercial';
  height: number;
  likes: number;
  views: string;
}

export function GallerySection() {
  const { language, t, dir } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [likedImages, setLikedImages] = useState<number[]>([]);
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

  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1622015663381-d2e05ae91b72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yfGVufDF8fHx8MTc1NzIzMDQ0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Luxury Modern Villa Exterior",
      altAr: "فيلا عصرية فاخرة - المظهر الخارجي",
      category: "luxury",
      height: 350,
      likes: 142,
      views: "2.1k"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1663756915301-2ba688e078cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzU3MjIzNDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Modern Apartment Living Room",
      altAr: "غرفة معيشة شقة عصرية",
      category: "interior",
      height: 280,
      likes: 98,
      views: "1.5k"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1519380400109-9ef80d934359?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjB0ZXJyYWNlfGVufDF8fHx8MTc1NzI1MDU2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Luxury Penthouse Terrace",
      altAr: "تراس بنتهاوس فاخر",
      category: "luxury",
      height: 320,
      likes: 203,
      views: "3.2k"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1580742432710-d3c3703559a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwb2ZmaWNlJTIwYnVpbGRpbmclMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzU3MjUwNTY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Commercial Office Building",
      altAr: "مبنى مكاتب تجاري",
      category: "commercial",
      height: 400,
      likes: 87,
      views: "1.8k"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1639405069836-f82aa6dcb900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3MjMzMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Luxury Kitchen Interior",
      altAr: "مطبخ فاخر",
      category: "interior",
      height: 280,
      likes: 156,
      views: "2.4k"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1750420556288-d0e32a6f517b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3MTk1NjMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Modern Bedroom Interior",
      altAr: "غرفة نوم عصرية",
      category: "interior",
      height: 350,
      likes: 124,
      views: "1.9k"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1545874588-d14ff94cd8d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzU3MjUwNTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Residential Building Exterior",
      altAr: "مبنى سكني - المظهر الخارجي",
      category: "exterior",
      height: 300,
      likes: 76,
      views: "1.2k"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1638799869566-b17fa794c4de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXRocm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc1NzI0MDM1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Luxury Bathroom Interior",
      altAr: "حمام فاخر",
      category: "interior",
      height: 380,
      likes: 167,
      views: "2.7k"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1706043890009-9aae000532cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMHN3aW1taW5nJTIwcG9vbHxlbnwxfHx8fDE3NTcyNTA1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Modern House Swimming Pool",
      altAr: "مسبح منزل عصري",
      category: "luxury",
      height: 320,
      likes: 245,
      views: "4.1k"
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1751104901730-df63a9cad133?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwYmFsY29ueSUyMHZpZXd8ZW58MXx8fHwxNzU3MjUwNTg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Luxury Real Estate Balcony View",
      altAr: "إطلالة شرفة عقار فاخر",
      category: "luxury",
      height: 290,
      likes: 189,
      views: "3.5k"
    },
    {
      id: 11,
      src: "https://images.unsplash.com/photo-1593136596203-7212b076f4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkaW5pbmclMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3MjUwNTg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Modern Dining Room Interior",
      altAr: "غرفة طعام عصرية",
      category: "interior",
      height: 330,
      likes: 112,
      views: "1.7k"
    },
    {
      id: 12,
      src: "https://images.unsplash.com/photo-1733474896454-5dbf514cd05d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBlc3RhdGUlMjBnYXJkZW4lMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU3MjUwNTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Luxury Estate Garden Landscape",
      altAr: "حديقة عقار فاخر",
      category: "exterior",
      height: 360,
      likes: 198,
      views: "3.8k"
    }
  ];

  const filterCategories = [
    { key: 'all', label: t('gallery.filter.all') },
    { key: 'exterior', label: t('gallery.filter.exterior') },
    { key: 'interior', label: t('gallery.filter.interior') },
    { key: 'luxury', label: t('gallery.filter.luxury') },
    { key: 'commercial', label: t('gallery.filter.commercial') }
  ];

  // Filter images based on mobile screen and active filter
  const getFilteredImages = () => {
    let filtered = activeFilter === 'all' 
      ? galleryImages 
      : galleryImages.filter(img => img.category === activeFilter);
    
    // Show fewer images on mobile (8 instead of 12)
    return isMobile ? filtered.slice(0, 8) : filtered;
  };

  const filteredImages = getFilteredImages();

  const toggleLike = (imageId: number) => {
    setLikedImages(prev => 
      prev.includes(imageId) 
        ? prev.filter(id => id !== imageId)
        : [...prev, imageId]
    );
  };

  const GalleryImageCard = ({ image, index }: { image: GalleryImage; index: number }) => (
    <ScrollAnimation 
      animationType="fadeIn" 
      delay={index * 0.1}
      className="group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      <div 
        className="relative cursor-pointer"
        style={{ height: `${image.height}px` }}
        onClick={() => setSelectedImage(image)}
      >
        <ImageWithFallback
          src={image.src}
          alt={language === 'ar' ? image.altAr : image.alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              toggleLike(image.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-all duration-300 ${
              likedImages.includes(image.id)
                ? 'bg-red-500 text-white'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Heart className={`w-4 h-4 ${likedImages.includes(image.id) ? 'fill-current' : ''}`} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 backdrop-blur-md transition-all duration-300"
          >
            <Share2 className="w-4 h-4" />
          </motion.button>
        </div>
        
        {/* Image Info */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="text-white">
            <p className="font-medium mb-1">
              {language === 'ar' ? image.altAr : image.alt}
            </p>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                <span>{image.likes}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                <span>{image.views}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
            {t(`gallery.filter.${image.category}`)}
          </Badge>
        </div>
      </div>
    </ScrollAnimation>
  );

  return (
    <section 
      id="gallery" 
      className="py-20 bg-accent/20 relative overflow-hidden"
      dir={dir}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-primary rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-primary rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-primary rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <ScrollAnimation>
          <div className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
              <Camera className="w-6 h-6 text-primary" />
            </div>
            
            <div className="space-y-4">
              <Badge variant="outline" className="border-primary/30 text-primary px-4 py-2">
                {t('gallery.subtitle')}
              </Badge>
              
              <h1 className="text-primary">
                {t('gallery.title')}
              </h1>
              
              <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                {t('gallery.description')}
              </p>
            </div>
          </div>
        </ScrollAnimation>

        {/* Filter Buttons */}
        <ScrollAnimation delay={0.2}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filterCategories.map((category) => (
              <ProfessionalButton
                key={category.key}
                variant={activeFilter === category.key ? "primary" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(category.key)}
                className="transition-all duration-300"
              >
                <Filter className="w-3 h-3 mr-2" />
                {category.label}
              </ProfessionalButton>
            ))}
          </div>
        </ScrollAnimation>

        {/* Gallery Grid */}
        <ScrollAnimation delay={0.4}>
          <div className="mb-12">
            <Masonry
              columnsCount={isMobile ? 2 : 4}
              gutter="16px"
              className="flex gap-4"
            >
              {filteredImages.map((image, index) => (
                <GalleryImageCard key={image.id} image={image} index={index} />
              ))}
            </Masonry>
          </div>
        </ScrollAnimation>

        {/* View All Button */}
        <ScrollAnimation delay={0.6}>
          <div className="text-center">
            <ProfessionalButton size="lg" variant="outline" className="px-8">
              <Grid className="w-4 h-4 mr-2" />
              {t('gallery.viewAll')}
            </ProfessionalButton>
          </div>
        </ScrollAnimation>
      </div>

      {/* Single Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-6xl w-[95vw] h-[90vh] p-0 border-0">
          <DialogTitle className="sr-only">
            {selectedImage ? (language === 'ar' ? selectedImage.altAr : selectedImage.alt) : ''}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {selectedImage 
              ? `${language === 'ar' ? 'عرض صورة عقار من فئة' : 'View property image from category'} ${t(`gallery.filter.${selectedImage.category}`)}`
              : ''
            }
          </DialogDescription>
          {selectedImage && (
            <div className="relative w-full h-full bg-black rounded-lg overflow-hidden">
              <ImageWithFallback
                src={selectedImage.src}
                alt={language === 'ar' ? selectedImage.altAr : selectedImage.alt}
                className="w-full h-full object-contain"
              />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-10"
                aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
              
              {/* Image Details */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="text-white">
                  <h3 className="text-xl mb-2">
                    {language === 'ar' ? selectedImage.altAr : selectedImage.alt}
                  </h3>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4" />
                      <span>{selectedImage.likes} {language === 'ar' ? 'إعجاب' : 'likes'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      <span>{selectedImage.views} {language === 'ar' ? 'مشاهدة' : 'views'}</span>
                    </div>
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      {t(`gallery.filter.${selectedImage.category}`)}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}