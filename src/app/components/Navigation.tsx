import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/navigation-menu';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
    setExpandedSection(null);
    window.scrollTo(0, 0);
  };

  const services = [
    { name: 'Cloud Services', page: 'cloud-services' },
    { name: 'Digital Transformation', page: 'digital-transformation' },
    { name: 'Data & Analytics', page: 'data-analytics' },
    { name: 'Cybersecurity', page: 'cybersecurity' },
    { name: 'AI & Automation', page: 'ai-automation' },
    { name: 'Website Development', page: 'website-development' },
    { name: 'Mobile App Development', page: 'mobile-app-development' },
    { name: 'IT Staffing', page: 'it-staffing' },
  ];

  const industries = [
    { name: 'Healthcare', page: 'healthcare' },
    { name: 'Financial Services', page: 'financial-services' },
    { name: 'Retail & E-commerce', page: 'retail' },
    { name: 'Manufacturing', page: 'manufacturing' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div
            className="cursor-pointer flex items-center"
            onClick={() => handleNavigation('home')}
          >
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded-lg shadow-lg">
              <span>TechVista</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <button
                    onClick={() => handleNavigation('home')}
                    className={`px-4 py-2 transition-colors ${
                      currentPage === 'home'
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    Home
                  </button>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600">
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                      {services.map((service) => (
                        <li key={service.page}>
                          <NavigationMenuLink asChild>
                            <button
                              onClick={() => handleNavigation(service.page)}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground text-left w-full"
                            >
                              <div className="text-sm leading-none">
                                {service.name}
                              </div>
                            </button>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600">
                    Industries
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4">
                      {industries.map((industry) => (
                        <li key={industry.page}>
                          <NavigationMenuLink asChild>
                            <button
                              onClick={() => handleNavigation(industry.page)}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground text-left w-full"
                            >
                              <div className="text-sm leading-none">
                                {industry.name}
                              </div>
                            </button>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <button
                    onClick={() => handleNavigation('about')}
                    className={`px-4 py-2 transition-colors ${
                      currentPage === 'about'
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    About Us
                  </button>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <button
                    onClick={() => handleNavigation('careers')}
                    className={`px-4 py-2 transition-colors ${
                      currentPage === 'careers'
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    Careers
                  </button>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <button
                    onClick={() => handleNavigation('contact')}
                    className={`px-4 py-2 transition-colors ${
                      currentPage === 'contact'
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    Contact
                  </button>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Button
              onClick={() => handleNavigation('client-onboarding')}
              className="ml-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button with Glassy Design */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="relative overflow-hidden backdrop-blur-sm bg-white/50 hover:bg-white/70 border border-white/30 shadow-lg"
              >
                <Menu className="h-6 w-6 text-blue-600" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[85vw] sm:w-[400px] bg-gradient-to-br from-blue-50/95 via-white/95 to-purple-50/95 backdrop-blur-xl border-l border-white/40 shadow-2xl p-0"
            >
              <nav className="flex flex-col h-full pt-16 pb-6">
                {/* Mobile Menu Header */}
                <div className="px-6 mb-6">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-xl shadow-lg backdrop-blur-sm">
                    <h3 className="text-lg">Navigation</h3>
                  </div>
                </div>

                {/* Scrollable Menu Items */}
                <div className="flex-1 overflow-y-auto px-4 space-y-2">
                  {/* Home */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigation('home')}
                    className="w-full text-left px-4 py-3 bg-white/60 backdrop-blur-md hover:bg-white/80 rounded-xl transition-all shadow-sm border border-white/30 group"
                  >
                    <span className="text-gray-800 group-hover:text-blue-600 transition-colors">Home</span>
                  </motion.button>

                  {/* Services Section */}
                  <div className="space-y-2">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setExpandedSection(expandedSection === 'services' ? null : 'services')}
                      className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-500/20 to-blue-600/20 backdrop-blur-md hover:from-blue-500/30 hover:to-blue-600/30 rounded-xl transition-all shadow-sm border border-blue-200/40"
                    >
                      <span className="text-blue-700">Services</span>
                      <motion.div
                        animate={{ rotate: expandedSection === 'services' ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="h-5 w-5 text-blue-600" />
                      </motion.div>
                    </motion.button>

                    <AnimatePresence>
                      {expandedSection === 'services' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-1.5 pl-2 overflow-hidden"
                        >
                          {services.map((service, index) => (
                            <motion.button
                              key={service.page}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              transition={{ delay: index * 0.05 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleNavigation(service.page)}
                              className="w-full text-left pl-6 pr-4 py-2.5 bg-white/50 backdrop-blur-sm hover:bg-white/70 rounded-lg transition-all text-sm border border-white/20 group"
                            >
                              <span className="text-gray-700 group-hover:text-blue-600 transition-colors">{service.name}</span>
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Industries Section */}
                  <div className="space-y-2">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setExpandedSection(expandedSection === 'industries' ? null : 'industries')}
                      className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-purple-500/20 to-purple-600/20 backdrop-blur-md hover:from-purple-500/30 hover:to-purple-600/30 rounded-xl transition-all shadow-sm border border-purple-200/40"
                    >
                      <span className="text-purple-700">Industries</span>
                      <motion.div
                        animate={{ rotate: expandedSection === 'industries' ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="h-5 w-5 text-purple-600" />
                      </motion.div>
                    </motion.button>

                    <AnimatePresence>
                      {expandedSection === 'industries' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-1.5 pl-2 overflow-hidden"
                        >
                          {industries.map((industry, index) => (
                            <motion.button
                              key={industry.page}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              transition={{ delay: index * 0.05 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleNavigation(industry.page)}
                              className="w-full text-left pl-6 pr-4 py-2.5 bg-white/50 backdrop-blur-sm hover:bg-white/70 rounded-lg transition-all text-sm border border-white/20 group"
                            >
                              <span className="text-gray-700 group-hover:text-purple-600 transition-colors">{industry.name}</span>
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* About */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigation('about')}
                    className="w-full text-left px-4 py-3 bg-white/60 backdrop-blur-md hover:bg-white/80 rounded-xl transition-all shadow-sm border border-white/30 group"
                  >
                    <span className="text-gray-800 group-hover:text-blue-600 transition-colors">About Us</span>
                  </motion.button>

                  {/* Careers */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigation('careers')}
                    className="w-full text-left px-4 py-3 bg-white/60 backdrop-blur-md hover:bg-white/80 rounded-xl transition-all shadow-sm border border-white/30 group"
                  >
                    <span className="text-gray-800 group-hover:text-blue-600 transition-colors">Careers</span>
                  </motion.button>

                  {/* Contact */}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigation('contact')}
                    className="w-full text-left px-4 py-3 bg-white/60 backdrop-blur-md hover:bg-white/80 rounded-xl transition-all shadow-sm border border-white/30 group"
                  >
                    <span className="text-gray-800 group-hover:text-blue-600 transition-colors">Contact</span>
                  </motion.button>
                </div>

                {/* CTA Button */}
                <div className="px-4 pt-4 mt-auto">
                  <motion.div
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={() => handleNavigation('client-onboarding')}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg text-white py-6 rounded-xl"
                    >
                      Get Started
                    </Button>
                  </motion.div>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}