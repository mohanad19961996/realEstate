import { motion, useWillChange } from 'motion/react';
import { ReactNode, memo } from 'react';

interface ScrollAnimationProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const ScrollAnimation = memo(function ScrollAnimation({ children, className = '', delay = 0 }: ScrollAnimationProps) {
  const willChange = useWillChange();
  
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px', amount: 0.1 }}
      transition={{ 
        duration: 0.4, 
        delay,
        ease: "easeOut"
      }}
      style={{ willChange }}
    >
      {children}
    </motion.div>
  );
});

export const StaggeredScrollAnimation = memo(function StaggeredScrollAnimation({ 
  children, 
  className = '', 
  staggerDelay = 0.1 
}: { 
  children: ReactNode[]; 
  className?: string; 
  staggerDelay?: number; 
}) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <ScrollAnimation key={index} delay={index * staggerDelay}>
          {child}
        </ScrollAnimation>
      ))}
    </div>
  );
});