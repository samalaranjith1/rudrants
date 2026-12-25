import { useState } from 'react';
import { Users, UserCircle, X, Sparkles, Briefcase, TrendingUp, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingPortalButtonsProps {
  onNavigate: (page: string) => void;
}

export function FloatingPortalButtons({ onNavigate }: FloatingPortalButtonsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handlePortalClick = (portal: string) => {
    onNavigate(portal);
    setIsOpen(false);
  };

  const portals = [
    {
      id: 'client-portal-login',
      label: 'Client Portal (Demo)',
      icon: UserCircle,
      gradient: 'from-blue-500/90 to-blue-600/90 hover:from-blue-600 hover:to-blue-700',
      glowColor: 'from-blue-500 to-blue-600',
    },
    {
      id: 'employee-portal-login',
      label: 'Employee Portal (Demo)',
      icon: Users,
      gradient: 'from-green-500/90 to-emerald-600/90 hover:from-green-600 hover:to-emerald-700',
      glowColor: 'from-green-500 to-emerald-600',
    },
    {
      id: 'jobseeker-portal-login',
      label: 'Job Seeker Portal (Demo)',
      icon: Briefcase,
      gradient: 'from-orange-500/90 to-orange-600/90 hover:from-orange-600 hover:to-orange-700',
      glowColor: 'from-orange-500 to-orange-600',
    },
    {
      id: 'investor-portal-login',
      label: 'Investor Portal (Demo)',
      icon: TrendingUp,
      gradient: 'from-purple-500/90 to-purple-600/90 hover:from-purple-600 hover:to-purple-700',
      glowColor: 'from-purple-500 to-purple-600',
    },
    {
      id: 'hr-portal-login',
      label: 'HR Portal (Demo)',
      icon: Users,
      gradient: 'from-teal-500/90 to-cyan-600/90 hover:from-teal-600 hover:to-cyan-700',
      glowColor: 'from-teal-500 to-cyan-600',
    },
    {
      id: 'company-portal-login',
      label: 'Company Portal (Demo)',
      icon: Shield,
      gradient: 'from-slate-700/90 to-slate-800/90 hover:from-slate-800 hover:to-slate-900',
      glowColor: 'from-amber-500 to-amber-600',
    },
  ];

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end gap-2 md:gap-3">
      <AnimatePresence>
        {isOpen && (
          <>
            {portals.map((portal, index) => {
              const Icon = portal.icon;
              return (
                <motion.div
                  key={portal.id}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="relative"
                >
                  <div className={`absolute -inset-1 bg-gradient-to-r ${portal.glowColor} rounded-2xl blur opacity-30`}></div>
                  <Button
                    onClick={() => handlePortalClick(portal.id)}
                    className={`relative bg-gradient-to-r ${portal.gradient} backdrop-blur-xl shadow-lg h-11 md:h-14 px-3 md:px-6 rounded-2xl border border-white/20 transition-all hover:shadow-xl hover:scale-105 text-white`}
                    size="lg"
                  >
                    <Icon className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                    <span className="text-xs md:text-base">{portal.label}</span>
                  </Button>
                </motion.div>
              );
            })}
          </>
        )}
      </AnimatePresence>

      {/* Main Toggle Button with Premium Glassy Design */}
      <motion.div
        animate={{ rotate: isOpen ? 135 : 0 }}
        transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
        className="relative"
      >
        {/* Animated gradient glow */}
        <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-lg opacity-40 animate-pulse"></div>
        
        <Button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close portal demos' : 'Open portal demos'}
          aria-expanded={isOpen}
          className="relative bg-gradient-to-br from-purple-600/90 via-pink-600/90 to-blue-600/90 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 backdrop-blur-xl shadow-2xl rounded-full h-14 w-14 md:h-16 md:w-16 p-0 border-2 border-white/30 transition-all hover:shadow-purple-500/50 hover:scale-110"
          size="lg"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-6 w-6 md:h-7 md:w-7" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center justify-center"
              >
                <Sparkles className="h-6 w-6 md:h-7 md:w-7" />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      {/* Tooltip for mobile */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          className="absolute -left-20 md:-left-24 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="bg-gradient-to-r from-purple-600/90 to-blue-600/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs shadow-lg border border-white/20">
            Portal demos
          </div>
        </motion.div>
      )}
    </div>
  );
}