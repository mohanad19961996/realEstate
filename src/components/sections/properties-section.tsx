import React, { useState, useCallback, memo, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/language-context';
import { ScrollAnimation } from '../scroll-animation';
import { ProfessionalButton } from '../ui/professional-button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { PropertyDetailsModal } from '../ui/property-details-modal';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Calendar,
  Eye,
  Heart,
  Share2,
  Phone,
  Star,
  TrendingUp,
  Building2,
  Users,
  Award,
  ArrowRight,
  Zap
} from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

interface Property {
  id: number;
  title: string;
  price: string;
  location: string;
  area: number;
  bedrooms?: number;
  bathrooms?: number;
  yearBuilt: number;
  image: string;
  images?: string[];
  description: string;
  features: string[];
  agent: {
    name: string;
    title?: string;
    phone?: string;
    email?: string;
    image: string;
    rating: number;
    sales: string;
  };
  status?: 'available' | 'sold' | 'pending';
  type?: string;
  propertyType?: string;
  views: number;
  isNew?: boolean;
  isFeatured?: boolean;
  parking?: number;
  furnished?: boolean;
  petFriendly?: boolean;
  amenities?: string[];
  neighborhood?: {
    schools: number;
    hospitals: number;
    restaurants: number;
    publicTransport: number;
  };
}

// Custom hook for modal state - isolated from main component
const usePropertyModal = () => {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openPropertyModal = useCallback((property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  }, []);

  const closePropertyModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedProperty(null);
  }, []);

  return {
    selectedProperty,
    isModalOpen,
    openPropertyModal,
    closePropertyModal,
    setIsModalOpen
  };
};

// Custom hook for favorites - isolated state
const useFavorites = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = useCallback((propertyId: number) => {
    setFavorites(prev => 
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  }, []);

  return { favorites, toggleFavorite };
};

// Memoized property data - prevents recreation on every render
const usePropertyData = (language: 'ar' | 'en') => {
  return useMemo(() => ({
    dubai: [
      {
        id: 1,
        title: language === 'ar' ? 'فيلا فاخرة في نخلة جميرا' : 'Luxury Villa in Palm Jumeirah',
        price: '$4.2M',
        location: language === 'ar' ? 'نخلة جميرا، دبي' : 'Palm Jumeirah, Dubai',
        area: 650,
        bedrooms: 5,
        bathrooms: 6,
        yearBuilt: 2023,
        image: 'https://images.unsplash.com/photo-1735320865438-2dda05da6d04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkdWJhaSUyMHZpbGxhJTIwcG9vbHxlbnwxfHx8fDE3NTcyMzUwNTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
        images: [
          'https://images.unsplash.com/photo-1735320865438-2dda05da6d04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkdWJhaSUyMHZpbGxhJTIwcG9vbHxlbnwxfHx8fDE3NTcyMzUwNTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80'
        ],
        description: language === 'ar' 
          ? 'فيلا استثنائية على جزيرة النخلة مع إطلالة خلابة على الخليج العربي. تتميز بتصميم معماري فريد وتشطيبات عالية الجودة، مع جميع وسائل الراحة الحديثة والمرافق الترفيهية الراقية.'
          : 'Exceptional villa on Palm Island with stunning Arabian Gulf views. Features unique architectural design and high-quality finishes, with all modern amenities and luxurious recreational facilities.',
        features: [
          language === 'ar' ? 'شاطئ خاص' : 'Private Beach',
          language === 'ar' ? 'مسبح لا متناهي' : 'Infinity Pool',
          language === 'ar' ? 'مهبط طائرة' : 'Helipad',
          language === 'ar' ? 'صالة ألعاب رياضية' : 'Home Gym',
          language === 'ar' ? 'سينما منزلية' : 'Home Cinema',
          language === 'ar' ? 'حديقة مناظر طبيعية' : 'Landscaped Garden'
        ],
        agent: {
          name: language === 'ar' ? 'أحمد العلي' : 'Ahmed Al-Ali',
          image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.9,
          sales: '127+'
        },
        propertyType: language === 'ar' ? 'فيلا' : 'Villa',
        views: 2847,
        isNew: true,
        isFeatured: true,
        parking: 4,
        furnished: true,
        petFriendly: true,
        amenities: ['Pool', 'Gym', 'Security', 'Garden', 'WiFi'],
        neighborhood: {
          schools: 8,
          hospitals: 5,
          restaurants: 25,
          publicTransport: 12
        }
      },
      {
        id: 2,
        title: language === 'ar' ? 'بنتهاوس في برج خليفة' : 'Penthouse in Burj Khalifa',
        price: '$8.5M',
        location: language === 'ar' ? 'وسط المدينة، دبي' : 'Downtown Dubai',
        area: 400,
        bedrooms: 3,
        bathrooms: 4,
        yearBuilt: 2022,
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'بنتهاوس راقي في أطول برج في العالم مع إطلالة لا مثيل لها'
          : 'Luxury penthouse in world\'s tallest tower with unmatched views',
        features: [
          language === 'ar' ? 'إطلالة 360 درجة' : '360° Views',
          language === 'ar' ? 'مصعد خاص' : 'Private Elevator',
          language === 'ar' ? 'خدمة كونسيرج' : 'Concierge Service'
        ],
        agent: {
          name: language === 'ar' ? 'فاطمة محمد' : 'Fatima Mohammed',
          image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.8,
          sales: '89+'
        },
        propertyType: language === 'ar' ? 'بنتهاوس' : 'Penthouse',
        views: 1934,
        isNew: false,
        isFeatured: true,
        parking: 2,
        furnished: true,
        petFriendly: false,
        amenities: ['Gym', 'Pool', 'Security', 'WiFi', 'Elevator'],
        neighborhood: {
          schools: 12,
          hospitals: 8,
          restaurants: 45,
          publicTransport: 8
        }
      },
      {
        id: 3,
        title: language === 'ar' ? 'شقة في مارينا دبي' : 'Apartment in Dubai Marina',
        price: '$1.8M',
        location: language === 'ar' ? 'مارينا دبي' : 'Dubai Marina',
        area: 180,
        bedrooms: 2,
        bathrooms: 3,
        yearBuilt: 2021,
        image: 'https://images.unsplash.com/photo-1533794939052-03f5ea84373b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBtYXJpbmElMjB2aWV3fGVufDF8fHx8MTc1NzIzNTA1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
        images: [
          'https://images.unsplash.com/photo-1533794939052-03f5ea84373b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBtYXJpbmElMjB2aWV3fGVufDF8fHx8MTc1NzIzNTA1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1610879485443-c472257793d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc1NzE5MTY4Nnww&ixlib=rb-4.1.0&q=80&w=1080'
        ],
        description: language === 'ar'
          ? 'شقة عصرية مع إطلالة على المارينا وناطحات السحاب'
          : 'Modern apartment with marina and skyscraper views',
        features: [
          language === 'ar' ? 'إطلالة مارينا' : 'Marina View',
          language === 'ar' ? 'بلكونة واسعة' : 'Spacious Balcony',
          language === 'ar' ? 'نادي صحي' : 'Gym Access'
        ],
        agent: {
          name: language === 'ar' ? 'محمد حسن' : 'Mohammed Hassan',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.7,
          sales: '156+'
        },
        propertyType: language === 'ar' ? 'شقة' : 'Apartment',
        views: 1234,
        isNew: false,
        isFeatured: false,
        parking: 1,
        furnished: true,
        petFriendly: true,
        amenities: ['Pool', 'Gym', 'Security', 'WiFi'],
        neighborhood: {
          schools: 10,
          hospitals: 6,
          restaurants: 35,
          publicTransport: 15
        }
      }
    ],
    london: [
      {
        id: 4,
        title: language === 'ar' ? 'تاون هاوس في كنزنغتون' : 'Townhouse in Kensington',
        price: '£12.5M',
        location: language === 'ar' ? 'كنزنغتون، لندن' : 'Kensington, London',
        area: 580,
        bedrooms: 6,
        bathrooms: 7,
        yearBuilt: 1890,
        image: 'https://images.unsplash.com/photo-1600673177438-d701180d5f5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb25kb24lMjB0b3duaG91c2UlMjBleHRlcmlvcnxlbnwxfHx8fDE3NTcyMzUwNjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        images: [
          'https://images.unsplash.com/photo-1600673177438-d701180d5f5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb25kb24lMjB0b3duaG91c2UlMjBleHRlcmlvcnxlbnwxfHx8fDE3NTcyMzUwNjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80'
        ],
        description: language === 'ar'
          ? 'منزل فيكتوري كلاسيكي في قلب لندن مع تجديدات حديثة'
          : 'Classic Victorian townhouse in heart of London with modern renovations',
        features: [
          language === 'ar' ? 'تصميم فيكتوري' : 'Victorian Design',
          language === 'ar' ? 'حديقة خاصة' : 'Private Garden',
          language === 'ar' ? 'موقف سيارات' : 'Parking Space'
        ],
        agent: {
          name: language === 'ar' ? 'جيمس سميث' : 'James Smith',
          image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.9,
          sales: '203+'
        },
        propertyType: language === 'ar' ? 'تاون هاوس' : 'Townhouse',
        views: 1567,
        isNew: false,
        isFeatured: true,
        parking: 2,
        furnished: false,
        petFriendly: true,
        amenities: ['Garden', 'Security', 'Parking', 'WiFi'],
        neighborhood: {
          schools: 15,
          hospitals: 12,
          restaurants: 50,
          publicTransport: 20
        }
      },
      {
        id: 5,
        title: language === 'ar' ? 'بنتهاوس في كناري وارف' : 'Penthouse in Canary Wharf',
        price: '£8.2M',
        location: language === 'ar' ? 'كناري وارف، لندن' : 'Canary Wharf, London',
        area: 320,
        bedrooms: 3,
        bathrooms: 4,
        yearBuilt: 2020,
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'بنتهاوس عصري في المركز المالي مع إطلالة على نهر التايمز'
          : 'Modern penthouse in financial district with Thames river views',
        features: [
          language === 'ar' ? 'إطلالة النهر' : 'River Views',
          language === 'ar' ? 'تراس كبير' : 'Large Terrace',
          language === 'ar' ? 'خدمات فندقية' : 'Hotel Services'
        ],
        agent: {
          name: language === 'ar' ? 'إيميلي جونسون' : 'Emily Johnson',
          title: language === 'ar' ? 'مستشارة عقارية' : 'Property Consultant',
          phone: '+44 20 7987 6543',
          email: 'emily@london-estates.co.uk',
          image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.8,
          sales: '145+'
        },
        status: 'available',
        type: language === 'ar' ? 'بنتهاوس' : 'Penthouse',
        views: 987,
        isNew: true,
        isFeatured: false,
        parking: 2,
        furnished: true,
        petFriendly: false,
        amenities: ['Gym', 'Pool', 'Security', 'WiFi', 'Elevator'],
        neighborhood: {
          schools: 12,
          hospitals: 8,
          restaurants: 45,
          publicTransport: 8
        }
      },
      {
        id: 6,
        title: language === 'ar' ? 'شقة في مايفير' : 'Apartment in Mayfair',
        price: '£4.8M',
        location: language === 'ar' ? 'مايفير، لندن' : 'Mayfair, London',
        area: 220,
        bedrooms: 2,
        bathrooms: 3,
        yearBuilt: 1920,
        image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'شقة أنيقة في أرقى أحياء لندن مع لمسات كلاسيكية'
          : 'Elegant apartment in London\'s most prestigious area with classic touches',
        features: [
          language === 'ar' ? 'موقع مركزي' : 'Central Location',
          language === 'ar' ? 'تشطيبات فاخرة' : 'Luxury Finishes',
          language === 'ar' ? 'كونسيرج 24/7' : '24/7 Concierge'
        ],
        agent: {
          name: language === 'ar' ? 'أوليفر براون' : 'Oliver Brown',
          title: language === 'ar' ? 'وسيط عقاري' : 'Estate Agent',
          phone: '+44 20 7456 7890',
          email: 'oliver@london-estates.co.uk',
          image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.6,
          sales: '178+'
        },
        status: 'available',
        type: language === 'ar' ? 'شقة' : 'Apartment',
        views: 1456,
        isNew: false,
        isFeatured: true,
        parking: 1,
        furnished: true,
        petFriendly: true,
        amenities: ['Pool', 'Gym', 'Security', 'WiFi'],
        neighborhood: {
          schools: 15,
          hospitals: 12,
          restaurants: 50,
          publicTransport: 20
        }
      }
    ],
    newyork: [
      {
        id: 7,
        title: language === 'ar' ? 'بنتهاوس في مانهاتن' : 'Manhattan Penthouse',
        price: '$25M',
        location: language === 'ar' ? 'الجانب الشرقي العلوي، نيويورك' : 'Upper East Side, NYC',
        area: 750,
        bedrooms: 4,
        bathrooms: 5,
        yearBuilt: 2019,
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'بنتهاوس فاخر في قلب مانهاتن مع إطلالة على سنترال بارك'
          : 'Luxury penthouse in heart of Manhattan with Central Park views',
        features: [
          language === 'ar' ? 'إطلالة سنترال بارك' : 'Central Park Views',
          language === 'ar' ? 'مصعد خاص' : 'Private Elevator',
          language === 'ar' ? 'تراس واسع' : 'Expansive Terrace'
        ],
        agent: {
          name: language === 'ar' ? 'مايكل دونوفان' : 'Michael Donovan',
          title: language === 'ar' ? 'خبير عقاري' : 'Real Estate Expert',
          phone: '+1 212 123 4567',
          email: 'michael@nyc-luxury.com',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.9,
          sales: '167+'
        },
        status: 'available',
        type: language === 'ar' ? 'بنتهاوس' : 'Penthouse',
        views: 3245,
        isNew: true,
        isFeatured: true,
        parking: 3,
        furnished: true,
        petFriendly: true,
        amenities: ['Pool', 'Gym', 'Security', 'Concierge', 'WiFi'],
        neighborhood: {
          schools: 20,
          hospitals: 15,
          restaurants: 80,
          publicTransport: 25
        }
      },
      {
        id: 8,
        title: language === 'ar' ? 'شقة في سوهو' : 'SoHo Loft',
        price: '$12M',
        location: language === 'ar' ? 'سوهو، نيويورك' : 'SoHo, NYC',
        area: 450,
        bedrooms: 3,
        bathrooms: 3,
        yearBuilt: 1900,
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'لوفت صناعي محول في حي سوهو الفني مع أسقف عالية'
          : 'Converted industrial loft in artistic SoHo with soaring ceilings',
        features: [
          language === 'ar' ? 'أسقف عالية' : 'High Ceilings',
          language === 'ar' ? 'نوافذ كبيرة' : 'Large Windows',
          language === 'ar' ? 'طابع صناعي' : 'Industrial Character'
        ],
        agent: {
          name: language === 'ar' ? 'سارة ويلسون' : 'Sarah Wilson',
          title: language === 'ar' ? 'مستشارة عقارية' : 'Property Consultant',
          phone: '+1 212 987 6543',
          email: 'sarah@nyc-luxury.com',
          image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.7,
          sales: '134+'
        },
        status: 'available',
        type: language === 'ar' ? 'لوفت' : 'Loft',
        views: 2156,
        isNew: false,
        isFeatured: false,
        parking: 1,
        furnished: false,
        petFriendly: true,
        amenities: ['Security', 'WiFi', 'Storage'],
        neighborhood: {
          schools: 18,
          hospitals: 10,
          restaurants: 60,
          publicTransport: 20
        }
      },
      {
        id: 9,
        title: language === 'ar' ? 'شقة في تريبيكا' : 'TriBeCa Residence',
        price: '$18M',
        location: language === 'ar' ? 'تريبيكا، نيويورك' : 'TriBeCa, NYC',
        area: 550,
        bedrooms: 3,
        bathrooms: 4,
        yearBuilt: 2021,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'شقة حديثة في تريبيكا الراقي مع تشطيبات استثنائية'
          : 'Modern residence in upscale TriBeCa with exceptional finishes',
        features: [
          language === 'ar' ? 'تشطيبات حديثة' : 'Modern Finishes',
          language === 'ar' ? 'شرفة خاصة' : 'Private Balcony',
          language === 'ar' ? 'مطبخ مفتوح' : 'Open Kitchen'
        ],
        agent: {
          name: language === 'ar' ? 'ديفيد تشانغ' : 'David Chang',
          title: language === 'ar' ? 'وسيط عقاري' : 'Real Estate Broker',
          phone: '+1 212 456 7890',
          email: 'david@nyc-luxury.com',
          image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.8,
          sales: '198+'
        },
        status: 'available',
        type: language === 'ar' ? 'شقة' : 'Residence',
        views: 1867,
        isNew: true,
        isFeatured: true,
        parking: 2,
        furnished: true,
        petFriendly: false,
        amenities: ['Pool', 'Gym', 'Security', 'Concierge', 'WiFi'],
        neighborhood: {
          schools: 22,
          hospitals: 12,
          restaurants: 70,
          publicTransport: 18
        }
      }
    ],
    tokyo: [
      {
        id: 10,
        title: language === 'ar' ? 'شقة في شيبويا' : 'Shibuya Apartment',
        price: '¥450M',
        location: language === 'ar' ? 'شيبويا، طوكيو' : 'Shibuya, Tokyo',
        area: 280,
        bedrooms: 3,
        bathrooms: 2,
        yearBuilt: 2022,
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'شقة عصرية في قلب طوكيو مع إطلالة على المدينة المتلألئة'
          : 'Modern apartment in heart of Tokyo with glittering city views',
        features: [
          language === 'ar' ? 'إطلالة المدينة' : 'City Views',
          language === 'ar' ? 'تصميم ياباني' : 'Japanese Design',
          language === 'ar' ? 'تقنيات ذكية' : 'Smart Technology'
        ],
        agent: {
          name: language === 'ar' ? 'تاكيشي ياماموتو' : 'Takeshi Yamamoto',
          title: language === 'ar' ? 'خبير عقاري' : 'Property Expert',
          phone: '+81 3 1234 5678',
          email: 'takeshi@tokyo-properties.jp',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.8,
          sales: '142+'
        },
        status: 'available',
        type: language === 'ar' ? 'شقة' : 'Apartment',
        views: 1789,
        isNew: true,
        isFeatured: true,
        parking: 1,
        furnished: true,
        petFriendly: false,
        amenities: ['Security', 'WiFi', 'Smart Home'],
        neighborhood: {
          schools: 16,
          hospitals: 8,
          restaurants: 55,
          publicTransport: 30
        }
      },
      {
        id: 11,
        title: language === 'ar' ? 'منزل في هاراجوكو' : 'Harajuku House',
        price: '¥320M',
        location: language === 'ar' ? 'هاراجوكو، طوكيو' : 'Harajuku, Tokyo',
        area: 180,
        bedrooms: 2,
        bathrooms: 2,
        yearBuilt: 2020,
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'منزل ياباني تقليدي مع لمسات عصرية في منطقة عصرية'
          : 'Traditional Japanese house with modern touches in trendy area',
        features: [
          language === 'ar' ? 'حديقة زين' : 'Zen Garden',
          language === 'ar' ? 'غرفة شاي' : 'Tea Room',
          language === 'ar' ? 'أرضيات تاتامي' : 'Tatami Floors'
        ],
        agent: {
          name: language === 'ar' ? 'يوكي ساتو' : 'Yuki Sato',
          title: language === 'ar' ? 'مستشارة عقارية' : 'Property Consultant',
          phone: '+81 3 9876 5432',
          email: 'yuki@tokyo-properties.jp',
          image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.9,
          sales: '98+'
        },
        status: 'available',
        type: language === 'ar' ? 'منزل' : 'House',
        views: 1234,
        isNew: false,
        isFeatured: false,
        parking: 1,
        furnished: false,
        petFriendly: true,
        amenities: ['Garden', 'Security', 'WiFi'],
        neighborhood: {
          schools: 14,
          hospitals: 6,
          restaurants: 40,
          publicTransport: 28
        }
      },
      {
        id: 12,
        title: language === 'ar' ? 'بنتهاوس في ريببونغي' : 'Roppongi Penthouse',
        price: '¥680M',
        location: language === 'ar' ? 'ريببونغي، طوكيو' : 'Roppongi, Tokyo',
        area: 350,
        bedrooms: 4,
        bathrooms: 3,
        yearBuilt: 2023,
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
        description: language === 'ar'
          ? 'بنتهاوس فاخر مع إطلالة على جبل فوجي وأفق طوكيو'
          : 'Luxury penthouse with Mount Fuji and Tokyo skyline views',
        features: [
          language === 'ar' ? 'إطلالة جبل فوجي' : 'Mount Fuji Views',
          language === 'ar' ? 'ساونا خاصة' : 'Private Sauna',
          language === 'ar' ? 'تراس ياباني' : 'Japanese Terrace'
        ],
        agent: {
          name: language === 'ar' ? 'هيروشي تاناكا' : 'Hiroshi Tanaka',
          title: language === 'ar' ? 'وسيط عقاري' : 'Real Estate Broker',
          phone: '+81 3 4567 8901',
          email: 'hiroshi@tokyo-properties.jp',
          image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=80',
          rating: 4.7,
          sales: '176+'
        },
        status: 'available',
        type: language === 'ar' ? 'بنتهاوس' : 'Penthouse',
        views: 2345,
        isNew: true,
        isFeatured: true,
        parking: 2,
        furnished: true,
        petFriendly: false,
        amenities: ['Pool', 'Gym', 'Security', 'Sauna', 'WiFi'],
        neighborhood: {
          schools: 18,
          hospitals: 10,
          restaurants: 65,
          publicTransport: 35
        }
      }
    ]
  }), [language]);
};

// Memoized content - prevents recreation on every render
const useContent = (language: 'ar' | 'en') => {
  return useMemo(() => ({
    ar: {
      title: "عقارات مميزة حول العالم",
      subtitle: "استكشف أفضل العقارات",
      description: "اكتشف مجموعة من أرقى العقارات في أشهر المدن العالمية",
      viewAll: "عرض جميع العقارات",
      contactAgent: "تواصل مع الوسيط",
      share: "مشاركة",
      viewDetails: "عرض التفاصيل",
      available: "متوفر",
      new: "جديد",
      featured: "مميز",
      bedrooms: "غرف",
      bathrooms: "حمامات",
      sqm: "م²",
      built: "بُني",
      views: "مشاهدة",
      sales: "صفقة",
      dubai: "دبي",
      london: "لندن",
      newyork: "نيويورك",
      tokyo: "طوكيو",
      totalProperties: "إجمالي العقارات",
      happyClients: "عميل راضٍ",
      successRate: "معدل النجاح",
      yearsExperience: "سنة خبرة"
    },
    en: {
      title: "Premium Properties Worldwide",
      subtitle: "Explore Our Finest Properties",
      description: "Discover a collection of the finest properties in the world's most prestigious cities",
      viewAll: "View All Properties",
      contactAgent: "Contact Agent",
      share: "Share",
      viewDetails: "View Details",
      available: "Available",
      new: "New",
      featured: "Featured",
      bedrooms: "Bedrooms",
      bathrooms: "Bathrooms",
      sqm: "sqm",
      built: "Built",
      views: "views",
      sales: "sales",
      dubai: "Dubai",
      london: "London",
      newyork: "New York",
      tokyo: "Tokyo",
      totalProperties: "Total Properties",
      happyClients: "Happy Clients",
      successRate: "Success Rate",
      yearsExperience: "Years Experience"
    }
  })[language], [language]);
};

// Heavily optimized PropertyCard with proper memo dependencies
const PropertyCard: React.FC<{ 
  property: Property; 
  index: number; 
  favorites: number[];
  toggleFavorite: (id: number) => void;
  openPropertyModal: (property: Property) => void;
  currentContent: any;
  dir: string;
}> = memo(({ property, index, favorites, toggleFavorite, openPropertyModal, currentContent, dir }) => {
  // Memoize handlers to prevent re-renders
  const handleFavoriteClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(property.id);
  }, [property.id, toggleFavorite]);

  const handleViewDetails = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openPropertyModal(property);
  }, [property, openPropertyModal]);

  const isFavorited = favorites.includes(property.id);

  return (
    <ScrollAnimation delay={index * 0.1}>
      <Card className="group overflow-hidden bg-card hover:shadow-2xl transition-all duration-500 border-2 border-primary hover:border-primary/80 h-[320px]">
        <CardContent className="p-0 h-full">
          <div className={`flex ${dir === 'rtl' ? 'flex-row-reverse' : 'flex-row'} h-full`}>
            
            {/* Image Section */}
            <div className="relative w-2/5 h-full">
              <div className="relative h-full overflow-hidden rounded-l-lg">
                <ImageWithFallback
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Status Badges */}
                <div className={`absolute top-4 ${dir === 'rtl' ? 'right-4' : 'left-4'} flex flex-col gap-2`}>
                  {property.isNew && (
                    <Badge className="bg-green-500 text-white hover:bg-green-600 text-sm font-semibold px-3 py-1 shadow-lg">
                      <Zap className="w-4 h-4 mr-1" />
                      {currentContent.new}
                    </Badge>
                  )}
                  {property.isFeatured && (
                    <Badge className="bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 shadow-lg">
                      <Star className="w-4 h-4 mr-1" />
                      {currentContent.featured}
                    </Badge>
                  )}
                </div>

                {/* Action Buttons */}
                <div className={`absolute bottom-4 ${dir === 'rtl' ? 'right-4' : 'left-4'} flex gap-3`}>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleFavoriteClick}
                    className={`p-3 rounded-full backdrop-blur-md shadow-lg transition-all duration-300 ${
                      isFavorited
                        ? 'bg-red-500 text-white shadow-red-500/30'
                        : 'bg-white/25 text-white hover:bg-white/35 shadow-black/20'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 rounded-full bg-white/25 backdrop-blur-md text-white hover:bg-white/35 transition-all duration-300 shadow-lg shadow-black/20"
                  >
                    <Share2 className="w-4 h-4" />
                  </motion.button>
                </div>

                {/* Views Counter */}
                <div className={`absolute top-4 ${dir === 'rtl' ? 'left-4' : 'right-4'} flex items-center gap-2 bg-black/40 backdrop-blur-md rounded-full px-3 py-2 text-white font-medium shadow-lg`}>
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">{property.views.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="w-3/5 p-6 flex flex-col justify-between h-full">
              
              {/* Header Section */}
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold leading-tight mb-3 group-hover:text-primary transition-colors cursor-pointer text-foreground line-clamp-2">
                      {property.title}
                    </h3>
                    <div className="flex items-center gap-2 text-foreground mb-3">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-base font-medium truncate">{property.location}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-3xl font-bold text-primary mb-1">{property.price}</div>
                  </div>
                </div>

                {/* Property Details */}
                <div className="flex items-center gap-6 text-base text-foreground">
                  {property.bedrooms && (
                    <div className="flex items-center gap-2">
                      <Bed className="w-5 h-5 text-primary" />
                      <span className="font-medium">{property.bedrooms}</span>
                    </div>
                  )}
                  {property.bathrooms && (
                    <div className="flex items-center gap-2">
                      <Bath className="w-5 h-5 text-primary" />
                      <span className="font-medium">{property.bathrooms}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Square className="w-5 h-5 text-primary" />
                    <span className="font-medium">{property.area} {currentContent.sqm}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span className="font-medium">{property.yearBuilt}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-foreground line-clamp-2 text-base leading-relaxed font-normal">
                  {property.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {property.features.slice(0, 3).map((feature, idx) => (
                    <Badge key={idx} variant="secondary" className="text-sm px-3 py-1 font-medium bg-primary/10 text-primary border border-primary/20">
                      {feature}
                    </Badge>
                  ))}
                  {property.features.length > 3 && (
                    <Badge variant="outline" className="text-sm px-3 py-1 font-medium border-primary/30 text-primary">
                      +{property.features.length - 3}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Agent & Actions Section */}
              <div className="pt-4 border-t-2 border-primary/20">
                <div className="flex items-center justify-between gap-4">
                  
                  {/* Agent Info */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <Avatar className="h-12 w-12 border-2 border-primary/30 shrink-0">
                      <AvatarImage src={property.agent.image} alt={property.agent.name} />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">{property.agent.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-base text-foreground truncate">{property.agent.name}</div>
                      <div className="flex items-center gap-2 text-sm text-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{property.agent.rating}</span>
                        </div>
                        <span>•</span>
                        <span className="font-medium">{property.agent.sales} {currentContent.sales}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 shrink-0">
                    <ProfessionalButton
                      variant="outline"
                      size="default"
                      className="text-sm px-4 py-2 font-semibold border-2 border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      {currentContent.contactAgent}
                    </ProfessionalButton>
                    
                    <ProfessionalButton
                      variant="primary"
                      size="default"
                      className="text-sm px-4 py-2 font-semibold bg-primary hover:bg-primary/90"
                      onClick={handleViewDetails}
                      type="button"
                    >
                      {currentContent.viewDetails}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </ProfessionalButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ScrollAnimation>
  );
}, (prevProps, nextProps) => {
  // Custom comparison function for memo
  return (
    prevProps.property.id === nextProps.property.id &&
    prevProps.index === nextProps.index &&
    JSON.stringify(prevProps.favorites) === JSON.stringify(nextProps.favorites) &&
    prevProps.currentContent === nextProps.currentContent &&
    prevProps.dir === nextProps.dir
  );
});

// Optimized PropertyList component to prevent tab switching re-renders
const PropertyList: React.FC<{
  properties: Property[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  openPropertyModal: (property: Property) => void;
  currentContent: any;
  dir: string;
}> = memo(({ properties, favorites, toggleFavorite, openPropertyModal, currentContent, dir }) => {
  return (
    <div className="space-y-8">
      {properties.map((property, index) => (
        <PropertyCard 
          key={property.id} 
          property={property} 
          index={index}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          openPropertyModal={openPropertyModal}
          currentContent={currentContent}
          dir={dir}
        />
      ))}
    </div>
  );
});

// Main component with isolated state
export const PropertiesSection: React.FC = () => {
  const { language, dir } = useLanguage();
  
  // Use custom hooks for isolated state management
  const { favorites, toggleFavorite } = useFavorites();
  const { selectedProperty, isModalOpen, openPropertyModal, setIsModalOpen } = usePropertyModal();
  
  // Memoized data
  const propertiesByCity = usePropertyData(language);
  const currentContent = useContent(language);

  // Memoized metrics to prevent recreation
  const metrics = useMemo(() => [
    {
      icon: Building2,
      number: '1,247',
      label: currentContent.totalProperties,
      growth: '+12%'
    },
    {
      icon: Users,
      number: '3,890',
      label: currentContent.happyClients,
      growth: '+25%'
    },
    {
      icon: TrendingUp,
      number: '98.5%',
      label: currentContent.successRate,
      growth: '+2.1%'
    },
    {
      icon: Award,
      number: '15+',
      label: currentContent.yearsExperience,
      growth: 'Since 2009'
    }
  ], [currentContent]);

  return (
    <section 
      id="properties" 
      className="py-20 bg-accent/30 relative overflow-hidden"
      dir={dir}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 -left-20 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-80 h-80 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header Section */}
        <ScrollAnimation>
          <div className="text-center mb-16 space-y-6">
            <div className="inline-block px-8 py-3 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15 hover:border-primary/30 transition-all duration-300 cursor-pointer">
              <Building2 className="w-5 h-5 inline-block mr-2" />
              {currentContent.subtitle}
            </div>
            
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-primary">
                {currentContent.title}
              </h2>
              <p className="text-xl text-foreground max-w-3xl mx-auto leading-relaxed">
                {currentContent.description}
              </p>
            </div>
          </div>
        </ScrollAnimation>

        {/* Properties Tabs */}
        <ScrollAnimation delay={0.4}>
          <Tabs defaultValue="dubai" className="w-full" dir={dir}>
            <div className="flex justify-center mb-12">
              <TabsList className="grid grid-cols-4 gap-2 bg-card/80 backdrop-blur-sm border-2 border-primary/20 rounded-2xl p-2 h-auto">
                <TabsTrigger 
                  value="dubai" 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-primary/10"
                >
                  {currentContent.dubai}
                </TabsTrigger>
                <TabsTrigger 
                  value="london" 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-primary/10"
                >
                  {currentContent.london}
                </TabsTrigger>
                <TabsTrigger 
                  value="newyork" 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-primary/10"
                >
                  {currentContent.newyork}
                </TabsTrigger>
                <TabsTrigger 
                  value="tokyo" 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-primary/10"
                >
                  {currentContent.tokyo}
                </TabsTrigger>
              </TabsList>
            </div>

            {Object.entries(propertiesByCity).map(([city, properties]) => (
              <TabsContent key={city} value={city} className="space-y-8">
                <PropertyList
                  properties={properties}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  openPropertyModal={openPropertyModal}
                  currentContent={currentContent}
                  dir={dir}
                />
              </TabsContent>
            ))}
          </Tabs>
        </ScrollAnimation>
      </div>

      {/* Property Details Modal - Rendered via Portal with isolated state */}
      {isModalOpen && createPortal(
        <PropertyDetailsModal
          property={selectedProperty}
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />,
        document.body
      )}
    </section>
  );
};