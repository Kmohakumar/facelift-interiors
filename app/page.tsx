'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'motion/react';
import {
  Menu, X, Phone, Mail, MapPin, Clock,
  Instagram, Facebook, Youtube, Linkedin,
  ArrowRight, ChevronRight, CheckCircle2,
  Home, Layout, Sofa, Utensils, Bed, Building2,
  MessageCircle
} from 'lucide-react';

// --- Types ---
interface PortfolioItem {
  id: number;
  title: string;
  category: 'Residential' | 'Commercial';
  location: string;
  image: string;
}

// --- Data ---
const SERVICES = [
  { icon: Sofa, title: 'Living Room', desc: 'Elegant spaces designed for comfort and conversation.' },
  { icon: Utensils, title: 'Kitchen', desc: 'Modern modular kitchens with ergonomic excellence.' },
  { icon: Building2, title: 'Office/Commercial', desc: 'Productive environments that reflect your brand identity.' },
  { icon: Bed, title: 'Bedroom', desc: 'Serene sanctuaries tailored for rest and rejuvenation.' },
  { icon: Layout, title: 'False Ceiling', desc: 'Architectural lighting and ceiling designs that elevate rooms.' },
  { icon: Home, title: 'Modular Furniture', desc: 'Smart, space-saving solutions for contemporary living.' },
];

const PORTFOLIO: PortfolioItem[] = [
  { id: 1, title: 'Luxury Living Lounge', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-02-10-12-28-36%202.jpg' },
  { id: 2, title: 'Modern Living Room', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-02-10-12-35-16.jpg' },
  { id: 3, title: 'Contemporary Interior', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-02-10-12-44-33%202.jpg' },
  { id: 4, title: 'Elegant Living Space', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-02-10-12-53-56%202.jpg' },
  { id: 5, title: 'Designer Living Area', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-02-10-15-02-16.jpg' },
  { id: 6, title: 'Premium Interior Design', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-02-10-15-25-44.jpg' },
  { id: 7, title: 'Sophisticated Home Space', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-02-10-15-35-19.jpg' },
  { id: 8, title: 'Grand Living Hall', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-10-39-57.jpg' },
  { id: 9, title: 'Stylish Home Interior', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-10-43-30.jpg' },
  { id: 10, title: 'Modern Bedroom Suite', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14%202.jpg' },
  { id: 11, title: 'Master Bedroom Retreat', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14%203.jpg' },
  { id: 12, title: 'Boutique Bedroom Design', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14%204.jpg' },
  { id: 13, title: 'Luxe Bedroom Interior', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14%205.jpg' },
  { id: 14, title: 'Urban Bedroom Retreat', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14%206.jpg' },
  { id: 15, title: 'Cozy Bedroom Sanctuary', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14%207.jpg' },
  { id: 16, title: 'Premium Bedroom Design', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14%208.jpg' },
  { id: 17, title: 'Contemporary Bedroom', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14%209.jpg' },
  { id: 18, title: 'Elegant Bedroom Suite', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-11-58-14.jpg' },
  { id: 19, title: 'Modular Kitchen Design', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-12-31-43.jpg' },
  { id: 20, title: 'Sage Green Kitchen', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-16-33-10%202.jpg' },
  { id: 21, title: 'Contemporary Kitchen', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-16-33-10.jpg' },
  { id: 22, title: 'Custom Wardrobe Design', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-22-36-27%202.jpg' },
  { id: 23, title: 'Modular Wardrobe Unit', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-22-36-27%203.jpg' },
  { id: 24, title: 'Built-in Wardrobe Design', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-22-36-27.jpg' },
  { id: 25, title: 'Modern TV Unit Design', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-22-36-28%202.jpg' },
  { id: 26, title: 'Spacious Living Room', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-22-36-28%203.jpg' },
  { id: 27, title: 'Designer TV Console', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-22-36-28.jpg' },
  { id: 28, title: 'Open Plan Living', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-22-36-29.jpg' },
  { id: 29, title: 'Premium Home Interior', category: 'Residential', location: 'Bangalore', image: '/rendered%20images%20/PHOTO-2026-04-01-22-36-30.jpg' },
  { id: 30, title: 'Finished Living Space', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_0583.jpg' },
  { id: 31, title: 'Completed Interior', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_0588.jpg' },
  { id: 32, title: 'Real Project Reveal', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_0593.jpg' },
  { id: 33, title: 'Handover Ready Home', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_0609.jpg' },
  { id: 34, title: 'Furnished Living Room', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_0621.jpg' },
  { id: 35, title: 'Styled Bedroom Interior', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_0636.jpg' },
  { id: 36, title: 'Complete Home Makeover', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_0640.jpg' },
  { id: 37, title: 'Contemporary Home Design', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_2075.jpg' },
  { id: 38, title: 'Modern Apartment Interior', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_2176.jpg' },
  { id: 39, title: 'Luxury Home Finish', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_2188.jpg' },
  { id: 40, title: 'Premium Residence', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_2191.jpg' },
  { id: 41, title: 'Elegant Home Space', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3305.jpg' },
  { id: 42, title: 'Refined Living Area', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3308.jpg' },
  { id: 43, title: 'Bespoke Interior', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3310.jpg' },
  { id: 44, title: 'Curated Home Design', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3311.jpg' },
  { id: 45, title: 'Artful Living Space', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3312.jpg' },
  { id: 46, title: 'Finished Bedroom Suite', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3316.jpg' },
  { id: 47, title: 'Tailored Interior', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3319.jpg' },
  { id: 48, title: 'Completed Kitchen Project', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3320.jpg' },
  { id: 49, title: 'Custom Home Interior', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_3322.jpg' },
  { id: 50, title: 'Delivered Home Design', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4227.jpg' },
  { id: 51, title: 'Residential Transformation', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4231.jpg' },
  { id: 52, title: 'Handcrafted Interior', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4235.jpg' },
  { id: 53, title: 'Luxury Apartment Finish', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4241.jpg' },
  { id: 54, title: 'Personalised Home Space', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4245.jpg' },
  { id: 55, title: 'Styled Family Home', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4246.jpg' },
  { id: 56, title: 'Premium Home Interiors', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4252.jpg' },
  { id: 57, title: 'Completed Living Project', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4253.jpg' },
  { id: 58, title: 'Modern Home Completion', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4255.jpg' },
  { id: 59, title: 'Signature Home Design', category: 'Residential', location: 'Bangalore', image: '/real-time-images/IMG_4264.jpg' },
];

const BRANDS = [
  'Century Ply', 'Greenply', 'Fevicol', 'Ebco',
  'Häfele', 'Hettich', 'Asian Paints', 'Saint-Gobain'
];

// --- Components ---

const Counter = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalMs = duration * 1000;
      const incrementTime = totalMs / end;

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function Page() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(15);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 100], ['rgba(5, 17, 42, 0)', 'rgba(5, 17, 42, 0.9)']);

  const visiblePortfolio = PORTFOLIO.slice(0, visibleCount);
  const hasMore = visibleCount < PORTFOLIO.length;

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const navHeight = 80;
        const elementTop = element.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: elementTop, behavior: 'smooth' });
      }
    }, 300);
  };

  return (
    <div className="min-h-screen selection:bg-gold selection:text-navy-900">
      {/* --- Navigation --- */}
      <motion.nav
        style={{ backgroundColor: navBg }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b border-white/5 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection('home')}
          >
            <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
              <span className="text-navy-900 font-bold text-xl">F</span>
            </div>
            <span className="text-2xl font-display font-bold tracking-tight text-white">
              Facelift <span className="text-gold">Interiors</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'About', 'Services', 'Portfolio', 'Brands', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-ice/70 hover:text-gold transition-colors uppercase tracking-widest"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2.5 bg-gold text-navy-900 font-semibold rounded-full hover:bg-gold-light transition-all transform hover:scale-105 active:scale-95"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-navy-800 border-b border-white/10 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {['Home', 'About', 'Services', 'Portfolio', 'Brands', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-lg font-medium text-ice/70 hover:text-gold transition-colors text-left"
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-4 bg-gold text-navy-900 font-bold rounded-xl"
                >
                  Get a Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* --- Hero Section --- */}
      <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#c8a84b 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-transparent to-navy-900 z-0"></div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest mb-6"
            >
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse"></span>
              Bangalore's Premier Interior Studio
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
              Transforming Spaces <br />
              <span className="text-gradient-gold italic">Redefining Living.</span>
            </h1>

            <p className="text-xl text-ice/70 mb-10 max-w-lg leading-relaxed">
              Quick Delivery. Complete Customisation. We bring luxury interior design to your doorstep with unmatched speed and precision.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button
                onClick={() => scrollToSection('portfolio')}
                className="px-8 py-4 bg-gold text-navy-900 font-bold rounded-xl flex items-center gap-2 hover:bg-gold-light transition-all group"
              >
                View Portfolio <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
              >
                Our Services
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-10">
              <div>
                <div className="text-3xl font-display font-bold text-gold mb-1"><Counter value={250} />+</div>
                <div className="text-xs text-ice/50 uppercase tracking-widest">Projects Done</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-gold mb-1"><Counter value={8} />+</div>
                <div className="text-xs text-ice/50 uppercase tracking-widest">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-gold mb-1"><Counter value={250} />+</div>
                <div className="text-xs text-ice/50 uppercase tracking-widest">Happy Clients</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-64 rounded-2xl overflow-hidden glass relative group">
                  <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop" alt="Hero 1" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
                </div>
                <div className="h-48 rounded-2xl overflow-hidden glass relative group">
                  <img src="https://images.unsplash.com/photo-1615876234886-fd9a39faa97f?q=80&w=600&auto=format&fit=crop" alt="Hero 2" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="h-48 rounded-2xl overflow-hidden glass relative group">
                  <img src="https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?q=80&w=600&auto=format&fit=crop" alt="Hero 3" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
                </div>
                <div className="h-64 rounded-2xl overflow-hidden glass relative group">
                  <img src="https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=600&auto=format&fit=crop" alt="Hero 4" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass-gold p-6 rounded-2xl max-w-[200px] z-20"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={16} className="text-gold" />
                </div>
                <span className="text-xs font-bold text-white">Quality Assured</span>
              </div>
              <p className="text-[10px] text-ice/60 leading-tight">
                Premium materials sourced from global leaders.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24 bg-navy-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4">What We Do</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white">Exquisite Design Services</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl glass hover:border-gold/30 transition-all group"
              >
                <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold transition-colors">
                  <service.icon size={28} className="text-gold group-hover:text-navy-900 transition-colors" />
                </div>
                <h4 className="text-xl font-display font-bold text-white mb-4">{service.title}</h4>
                <p className="text-ice/60 leading-relaxed mb-6">{service.desc}</p>
                <button className="flex items-center gap-2 text-gold text-sm font-bold group-hover:gap-3 transition-all">
                  Learn More <ChevronRight size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Portfolio Section --- */}
      <section id="portfolio" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4">Our Work</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white">Featured Projects</h3>
          </div>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {visiblePortfolio.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative rounded-3xl overflow-hidden glass aspect-[4/5]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {hasMore && (
            <div className="flex justify-center mt-12">
              <button
                onClick={() => setVisibleCount(c => c + 15)}
                className="px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-gold hover:text-navy-900 hover:border-gold transition-all"
              >
                Show More
              </button>
            </div>
          )}
        </div>
      </section>

      {/* --- Brands Marquee --- */}
      <section id="brands" className="py-20 bg-navy-800/30 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <h2 className="text-ice/40 font-bold uppercase tracking-[0.4em] text-xs">Trusted By Industry Leaders</h2>
        </div>

        <div className="relative flex overflow-x-hidden">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 md:gap-32 px-4">
            {[...BRANDS, ...BRANDS].map((brand, idx) => (
              <span key={idx} className="text-3xl md:text-5xl font-display font-black text-white/10 hover:text-gold/40 transition-colors cursor-default uppercase tracking-tighter">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden glass relative">
              <img src="https://picsum.photos/seed/about/800/800" alt="About Facelift" className="w-full h-full object-cover opacity-70" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-900/80 to-transparent"></div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-navy-700/50 rounded-full blur-3xl -z-10"></div>
          </div>

          <div>
            <h2 className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Crafting Excellence Since 2018</h3>
            <p className="text-lg text-ice/70 leading-relaxed mb-8">
              At Facelift Interiors, we believe that every space has a story to tell. Based in the heart of Bangalore, we've spent 8 years perfecting the art of "Quick Delivery" without compromising on "Complete Customisation."
            </p>

            <div className="space-y-6 mb-10">
              {[
                { title: 'Speed', desc: 'We deliver projects 30% faster than industry standards.' },
                { title: 'Customisation', desc: 'Every detail is tailored to your unique lifestyle.' },
                { title: 'Quality', desc: 'Premium materials with a 10-year warranty.' }
              ].map((value, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">{value.title}</h4>
                    <p className="text-ice/60 text-sm">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl glass-gold border-gold/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold">
                  <img src="https://picsum.photos/seed/founder/100/100" alt="Founder" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="text-white font-bold">Nikhil Davasam</div>
                  <div className="text-gold text-xs uppercase tracking-widest font-bold">Founder & Lead Designer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-24 bg-navy-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4">Get In Touch</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Let's Discuss Your Project</h3>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Our Office</h4>
                    <p className="text-ice/60">pearl surveyor street, 21/25 Maruthi, DV Gundappa Rd,<br />Gandhi Bazaar, Basavanagudi, Bengaluru, Karnataka 560004</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Call Us</h4>
                    <p className="text-ice/60">+91 9845514422</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Email Us</h4>
                    <p className="text-ice/60">facelifthomes2022@gmail.com</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Office Hours</h4>
                    <p className="text-ice/60">Mon - Sat: 10:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="h-64 rounded-3xl overflow-hidden glass relative">
                <div className="absolute inset-0 bg-navy-700/50 flex items-center justify-center flex-col gap-4">
                  <MapPin size={48} className="text-gold/50" />
                  <span className="text-ice/40 font-bold uppercase tracking-widest text-xs">Google Maps Placeholder</span>
                </div>
                <img src="https://picsum.photos/seed/map/800/400?grayscale" alt="Map" className="w-full h-full object-cover opacity-20" referrerPolicy="no-referrer" />
              </div>

              <div className="p-8 rounded-3xl glass border-white/5">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-gold text-white" />
                    <input type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-gold text-white" />
                  </div>
                  <input type="text" placeholder="Phone Number" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-gold text-white" />
                  <textarea placeholder="Tell us about your project" rows={4} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-gold text-white resize-none"></textarea>
                  <button className="w-full py-4 bg-gold text-navy-900 font-bold rounded-xl hover:bg-gold-light transition-all">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center">
                  <span className="text-navy-900 font-bold text-lg">F</span>
                </div>
                <span className="text-xl font-display font-bold text-white">Facelift Interiors</span>
              </div>
              <p className="text-ice/50 text-sm leading-relaxed mb-8">
                Bangalore's leading interior design studio specializing in luxury residential and commercial transformations.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Youtube, Linkedin].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-ice/60 hover:text-gold hover:border-gold transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                  <li key={item}>
                    <button onClick={() => scrollToSection(item.toLowerCase())} className="text-ice/50 hover:text-gold transition-colors text-sm">{item}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-4">
                {['Living Room', 'Kitchen', 'Office', 'Bedroom', 'False Ceiling'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-ice/50 hover:text-gold transition-colors text-sm">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-ice/30 text-xs">© 2026 Facelift Interiors. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="text-ice/30 hover:text-ice/50 text-xs">Privacy Policy</a>
              <a href="#" className="text-ice/30 hover:text-ice/50 text-xs">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Floating WhatsApp --- */}
      <a
        href="https://wa.me/919845514422"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 px-4 py-2 bg-white text-navy-900 text-sm font-bold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Chat with us!
        </span>
      </a>
    </div>
  );
}
