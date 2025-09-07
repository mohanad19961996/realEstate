import { motion } from 'motion/react';
import { ScrollAnimation } from '../scroll-animation';

interface EmptySectionProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
}

export function EmptySection({ id, title, description, icon, className = '' }: EmptySectionProps) {
  return (
    <section id={id} className={className}>
    </section>
  );
}