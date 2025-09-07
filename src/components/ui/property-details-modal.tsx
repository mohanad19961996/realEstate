import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogClose,
  DialogTitle,
  DialogDescription
} from './dialog';
import { Badge } from './badge';
import { Button } from './button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useLanguage } from '../../contexts/language-context';
import { 
  X,
  MapPin, 
  Eye,
  Heart,
  Share2,
  Star,
  Bed,
  Bath,
  Square,
  Car,
  ChevronLeft,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

export interface PropertyDetailsModalProps {
  property: {
    id: number;
    title: string;
    price: string;
    location: string;
    image: string;
    images?: string[];
    bedrooms?: number;
    bathrooms?: number;
    area: number;
    yearBuilt?: number;
    description: string;
    features: string[];
    views: number;
    isNew?: boolean;
    isFeatured?: boolean;
    agent: {
      name: string;
      image: string;
      rating: number;
      sales: string;
      phone?: string;
      email?: string;
    };
    propertyType?: string;
    status?: string;
    parking?: number;
    furnished?: boolean;
    petFriendly?: boolean;
    amenities?: string[];
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  favorites: number[];
  toggleFavorite: (id: number) => void;
}

export const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({
  property,
  open,
  onOpenChange,
  favorites,
  toggleFavorite
}) => {
  const { language } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);



  if (!property) return null;

  // Create array of exactly 5 images for the layout
  const baseImages = [
    property.image,
    `https://images.unsplash.com/photo-1720247520862-7e4b14176fa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzU3MjMzMjEzfDA&ixlib=rb-4.1.0&q=80&w=1080`,
    `https://images.unsplash.com/photo-1639405069836-f82aa6dcb900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3MjMzMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080`,
    `https://images.unsplash.com/photo-1750420556288-d0e32a6f517b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3MTk1NjMxfDA&ixlib=rb-4.1.0&q=80&w=1080`,
    `https://images.unsplash.com/photo-1638799869566-b17fa794c4de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXRocm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc1NzI0MDM1OHww&ixlib=rb-4.1.0&q=80&w=1080`,
    `https://images.unsplash.com/photo-1665150200731-fecf2b2b4160?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYWxjb255JTIwdmlld3xlbnwxfHx8fDE3NTcyNDAzNjF8MA&ixlib=rb-4.1.0&q=80&w=1080`,
    `https://images.unsplash.com/photo-1704383014609-747c5afc2bc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkaW5pbmclMjByb29tfGVufDF8fHx8MTc1NzI0MDM2NHww&ixlib=rb-4.1.0&q=80&w=1080`,
    `https://images.unsplash.com/photo-1651602855717-9f79c72893cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob21lJTIwb2ZmaWNlfGVufDF8fHx8MTc1NzI0MDM2N3ww&ixlib=rb-4.1.0&q=80&w=1080`
  ];

  const images = baseImages.slice(0, 8); // Show 8 images total
  const isLiked = favorites.includes(property.id);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="p-0 overflow-hidden bg-white rounded-2xl shadow-2xl border-0"
        style={{
          maxWidth: '1200px',
          width: '95vw',
          height: '85vh',
          minWidth: '1000px',
          minHeight: '700px'
        }}

      >
        {/* Hidden accessibility titles */}
        <DialogTitle className="sr-only">
          {property.title} - {language === 'ar' ? 'تفاصيل العقار' : 'Property Details'}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {language === 'ar' 
            ? `عقار ${property.propertyType || ''} في ${property.location} بسعر ${property.price}` 
            : `${property.propertyType || 'Property'} in ${property.location} for ${property.price}`
          }
        </DialogDescription>
        
        <div className="flex h-full">
          
          {/* Left Panel - Property Information */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            
            {/* Header - Compact Design */}
            <div className="mb-3 bg-white p-3 rounded-lg shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary text-primary-foreground px-2 py-1 text-xs font-medium">
                    {property.propertyType || 'Premium'}
                  </Badge>
                  {property.isFeatured && (
                    <Badge className="bg-blue-500 text-white px-2 py-1 text-xs font-medium flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      {language === 'ar' ? 'مميز' : 'Featured'}
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center gap-1">
                  <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                    <Share2 className="w-4 h-4 text-gray-600" />
                  </button>
                  
                  <button
                    onClick={() => toggleFavorite(property.id)}
                    className={`p-2 rounded-lg transition-all ${
                      isLiked 
                        ? 'bg-red-500 hover:bg-red-600 text-white' 
                        : 'bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  </button>
                  
                  <DialogClose asChild>
                    <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                      <X className="w-4 h-4 text-gray-600" />
                    </button>
                  </DialogClose>
                </div>
              </div>
              
              {/* Title, Location and Price in one compact section */}
              <div className="space-y-2">
                <h1 className="text-xl font-bold text-gray-900 leading-tight">
                  {property.title}
                </h1>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                  
                  <div className="text-2xl font-bold text-primary">
                    {property.price}
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{property.views.toLocaleString()} views</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="w-3 h-3" />
                    <span className="font-semibold">+32%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Property Stats - Compact Grid */}
            <div className="bg-white p-3 rounded-lg shadow-sm mb-3">
              <div className="grid grid-cols-4 gap-3 mb-4">
                {property.bedrooms && (
                  <div className="text-center">
                    <Bed className="w-5 h-5 text-primary mx-auto mb-1" />
                    <div className="font-bold text-gray-900">{property.bedrooms}</div>
                    <div className="text-xs text-gray-500">Bedrooms</div>
                  </div>
                )}
                
                {property.bathrooms && (
                  <div className="text-center">
                    <Bath className="w-5 h-5 text-primary mx-auto mb-1" />
                    <div className="font-bold text-gray-900">{property.bathrooms}</div>
                    <div className="text-xs text-gray-500">Bathrooms</div>
                  </div>
                )}
                
                <div className="text-center">
                  <Square className="w-5 h-5 text-primary mx-auto mb-1" />
                  <div className="font-bold text-gray-900">{property.area}</div>
                  <div className="text-xs text-gray-500">sqm</div>
                </div>
                
                {property.parking && (
                  <div className="text-center">
                    <Car className="w-5 h-5 text-primary mx-auto mb-1" />
                    <div className="font-bold text-gray-900">{property.parking}</div>
                    <div className="text-xs text-gray-500">Parking</div>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-3 rounded-lg shadow-sm mb-3">
              <h3 className="font-semibold text-gray-900 mb-2 text-sm">Description</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Property Features */}
            <div className="bg-white p-3 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">Property Features</h3>
              <div className="grid grid-cols-2 gap-2">
                {property.features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-2 p-2 bg-primary/5 rounded-lg border border-primary/10"
                  >
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span className="text-sm text-gray-800 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Large Image Gallery */}
          <div className="w-[500px] bg-white border-l border-gray-200 p-4 flex flex-col">
            
            {/* Main Large Image */}
            <div className="relative mb-3">
              <div className="w-full h-[250px] rounded-lg overflow-hidden bg-white shadow-sm border border-gray-100">
                <ImageWithFallback
                  src={images[currentImageIndex]}
                  alt={`${property.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover cursor-pointer"
                />
                
                {/* Navigation Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex(currentImageIndex > 0 ? currentImageIndex - 1 : images.length - 1)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4 text-gray-700" />
                    </button>
                    
                    <button
                      onClick={() => setCurrentImageIndex(currentImageIndex < images.length - 1 ? currentImageIndex + 1 : 0)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-700" />
                    </button>
                  </>
                )}
                
                {/* Image Counter */}
                <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded-md text-xs font-medium">
                  {currentImageIndex + 1} of {images.length}
                </div>
                
                {/* View Counter */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {property.views.toLocaleString()}
                </div>
              </div>
            </div>

            {/* 7 Thumbnail Images in 2 rows */}
            <div className="space-y-2">
              {/* First row - 4 images */}
              <div className="grid grid-cols-4 gap-2">
                {images.slice(1, 5).map((image, index) => (
                  <button
                    key={index + 1}
                    onClick={() => setCurrentImageIndex(index + 1)}
                    className={`relative h-[70px] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      index + 1 === currentImageIndex 
                        ? 'border-primary shadow-md ring-2 ring-primary/20' 
                        : 'border-gray-200 hover:border-primary/50 hover:shadow-sm'
                    }`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${property.title} - Thumbnail ${index + 2}`}
                      className="w-full h-full object-cover"
                    />
                    {index + 1 === currentImageIndex && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
              
              {/* Second row - 3 images */}
              <div className="grid grid-cols-3 gap-2">
                {images.slice(5, 8).map((image, index) => (
                  <button
                    key={index + 5}
                    onClick={() => setCurrentImageIndex(index + 5)}
                    className={`relative h-[70px] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      index + 5 === currentImageIndex 
                        ? 'border-primary shadow-md ring-2 ring-primary/20' 
                        : 'border-gray-200 hover:border-primary/50 hover:shadow-sm'
                    }`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${property.title} - Thumbnail ${index + 6}`}
                      className="w-full h-full object-cover"
                    />
                    {index + 5 === currentImageIndex && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};