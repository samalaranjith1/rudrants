import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GlassyCardProps {
  children: ReactNode;
  className?: string;
  gradient?: 'blue' | 'purple' | 'green' | 'pink' | 'orange' | 'yellow' | 'teal' | 'neutral';
  hover?: boolean;
  delay?: number;
  onClick?: () => void;
}

export function GlassyCard({ 
  children, 
  className = '', 
  gradient = 'neutral',
  hover = true,
  delay = 0,
  onClick,
}: GlassyCardProps) {
  const gradients = {
    blue: 'from-blue-500/10 to-blue-600/5',
    purple: 'from-purple-500/10 to-purple-600/5',
    green: 'from-green-500/10 to-green-600/5',
    pink: 'from-pink-500/10 to-pink-600/5',
    orange: 'from-orange-500/10 to-orange-600/5',
    yellow: 'from-yellow-500/10 to-yellow-600/5',
    teal: 'from-teal-500/10 to-teal-600/5',
    neutral: 'from-white/60 to-white/40',
  };

  const borderGradients = {
    blue: 'border-blue-200/40',
    purple: 'border-purple-200/40',
    green: 'border-green-200/40',
    pink: 'border-pink-200/40',
    orange: 'border-orange-200/40',
    yellow: 'border-yellow-200/40',
    teal: 'border-teal-200/40',
    neutral: 'border-white/30',
  };

  const cardClassName = `
        relative overflow-hidden rounded-2xl 
        bg-gradient-to-br ${gradients[gradient]}
        backdrop-blur-xl border ${borderGradients[gradient]}
        shadow-lg hover:shadow-xl
        transition-all duration-300
        ${className}
      `;
  const cardContent = (
    <>
      {/* Glass effect overlay */}
      <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </>
  );

  if (onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay }}
        whileHover={hover ? { scale: 1.02, y: -4 } : undefined}
        className={`${cardClassName} w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2`}
      >
        {cardContent}
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={hover ? { scale: 1.02, y: -4 } : undefined}
      className={cardClassName}
    >
      {cardContent}
    </motion.div>
  );
}
