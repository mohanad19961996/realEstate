import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/language-context';
import { ProfessionalButton } from '../ui/professional-button';

import { ImageWithFallback } from '../figma/ImageWithFallback';

export const HeroSection: React.FC = () => {
  const { language, translations, dir } = useLanguage();

  const content = {
    ar: {
      title: "اكتشف منزل أحلامك مع أرقى منصة عقارية",
      subtitle: "خبرة تتجاوز التوقعات في عالم العقارات الفاخرة",
      description: "نقدم لك مجموعة استثنائية من أفخر العقارات المختارة بعناية فائقة، مع خدمات شخصية متطورة وتقنيات حديثة تضعك في المقدمة. استكشف عالماً من الفرص الاستثمارية والسكنية التي تلبي تطلعاتك وتحقق رؤيتك للمستقبل.",
      cta1: "استكشف العقارات",
      cta2: "احجز استشارة",
      imageAlt1: "فيلا فاخرة حديثة",
      imageAlt2: "شقة راقية ب��صميم عصري", 
      imageAlt3: "مبنى مكاتب تجاري متطور"
    },
    en: {
      title: "Discover Your Dream Home with the Premier Real Estate Platform",
      subtitle: "Experience Beyond Expectations in Luxury Real Estate",
      description: "We offer you an exceptional collection of the finest properties, carefully selected with outstanding care, along with advanced personal services and modern technologies that put you at the forefront. Explore a world of investment and residential opportunities that meet your aspirations and realize your vision for the future.",
      cta1: "Explore Properties",
      cta2: "Book Consultation", 
      imageAlt1: "Modern Luxury Villa",
      imageAlt2: "Elegant Contemporary Apartment",
      imageAlt3: "Modern Commercial Office Building"
    }
  };

  const currentContent = content[language];

  const images = [
    {
      src: "https://images.unsplash.com/photo-1706808849827-7366c098b317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc1NzEyNzM5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: currentContent.imageAlt1
    },
    {
      src: "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTcyMTQ2OTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: currentContent.imageAlt2
    },
    {
      src: "https://images.unsplash.com/photo-1683148669219-f279673db7ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTcyMjI5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: currentContent.imageAlt3
    }
  ];

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center bg-background py-8 px-4"
      dir={dir}
    >
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center"
             style={{
               gridTemplateAreas: dir === 'rtl' 
                 ? '"images content"' 
                 : '"content images"'
             }}>
          
          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className={`space-y-6 ${
              dir === 'rtl' ? 'text-right' : 'text-left'
            }`}
            style={{ gridArea: 'content' }}
          >
            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-primary/15 hover:border-primary/30 transition-all duration-300"
            >
              {currentContent.subtitle}
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="text-4xl lg:text-5xl font-extrabold leading-tight text-primary cursor-pointer group"
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
            >
              <motion.span
                className="block hover:drop-shadow-lg transition-all duration-300"
                whileHover={{
                  textShadow: "0 0 20px color-mix(in srgb, var(--primary) 40%, transparent)"
                }}
              >
                {currentContent.title}
              </motion.span>
            </motion.h1>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg lg:text-xl leading-relaxed max-w-2xl"
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                className="text-foreground cursor-pointer hover:text-primary/80 transition-all duration-300 p-2 rounded-lg hover:bg-primary/5"
                whileHover={{ 
                  scale: 1.01,
                  transition: { duration: 0.2 }
                }}
              >
                {currentContent.description}
              </motion.p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className={`flex flex-wrap gap-4 pt-4 ${
                dir === 'rtl' ? 'justify-end lg:justify-start' : 'justify-start'
              }`}
            >
              <ProfessionalButton variant="primary" size="lg">
                {currentContent.cta1}
              </ProfessionalButton>
              <ProfessionalButton variant="outline" size="lg">
                {currentContent.cta2}
              </ProfessionalButton>
            </motion.div>

            {/* Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="grid grid-cols-3 gap-6 pt-8 text-center"
            >
              {[
                { number: "500+", label: language === 'ar' ? "عقار مميز" : "Premium Properties" },
                { number: "15+", label: language === 'ar' ? "سنة خبرة" : "Years Experience" },
                { number: "1000+", label: language === 'ar' ? "عميل راضٍ" : "Happy Clients" }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="group relative p-4 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all duration-300 cursor-pointer"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: `0 10px 25px color-mix(in srgb, var(--primary) 15%, transparent)`
                  }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: `linear-gradient(135deg, color-mix(in srgb, var(--primary) 5%, transparent) 0%, color-mix(in srgb, var(--primary) 10%, transparent) 100%)`
                  }}
                >
                  <div className="relative z-10 space-y-1">
                    <div className="text-2xl lg:text-3xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                    <div className="text-sm text-foreground transition-colors duration-300">
                      {stat.label}
                    </div>
                  </div>
                  
                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at center, var(--primary) 0%, transparent 70%)`
                    }}
                  />
                  
                  {/* Border shine effect */}
                  <motion.div
                    className="absolute inset-0 rounded-xl border-2 border-primary/0 group-hover:border-primary/30 transition-all duration-300"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Images Section */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
            style={{ gridArea: 'images' }}
          >
            <div className="grid grid-cols-2 gap-4 h-[500px]">
              
              {/* Main Large Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative col-span-2 h-60 overflow-hidden rounded-xl border-[6px] border-primary/60 shadow-lg cursor-pointer"
                style={{
                  boxShadow: `0 10px 30px color-mix(in srgb, var(--primary) 30%, transparent)`
                }}
              >
                <ImageWithFallback
                  src={images[0].src}
                  alt={images[0].alt}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </motion.div>

              {/* Two Smaller Images */}
              {images.slice(1).map((image, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-56 overflow-hidden rounded-xl border-[5px] border-primary/60 shadow-lg cursor-pointer"
                  style={{
                    boxShadow: `0 10px 30px color-mix(in srgb, var(--primary) 30%, transparent)`
                  }}
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
                </motion.div>
              ))}
            </div>

            {/* Decorative Elements - RTL/LTR Responsive */}
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 2, -2, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className={`absolute -top-4 w-16 h-16 rounded-full bg-primary/20 blur-sm transition-all duration-500 ease-in-out ${
                dir === 'rtl' ? '-right-4' : '-left-4'
              }`}
            />
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, -3, 3, 0]
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: "reverse",
                delay: 2
              }}
              className={`absolute -bottom-4 w-20 h-20 rounded-full bg-primary/15 blur-sm transition-all duration-500 ease-in-out ${
                dir === 'rtl' ? '-left-4' : '-right-4'
              }`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};