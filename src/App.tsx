/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Twitter, 
  Mail, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight,
  Palette,
  Camera,
  Share2
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "The Vestal's Silence",
    category: "Marble Sculpture",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&q=80&w=800",
    description: "An exploration of ancient Roman spirituality through Carrara marble."
  },
  {
    id: 2,
    title: "Eternal Echoes",
    category: "Bronze Casting",
    image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&q=80&w=800",
    description: "Modern interpretations of classical Roman busts."
  },
  {
    id: 3,
    title: "Forum Fragments",
    category: "Mixed Media",
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&q=80&w=800",
    description: "Reclaiming history through contemporary textures."
  }
];

const portfolioItems = [
  "https://images.unsplash.com/photo-1561839561-b13bcfe95249?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1544413647-ad6717a26f98?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1569437061241-a848be43cc82?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=600"
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen roman-bg selection:bg-stone-800 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'glass-card py-4 shadow-sm' : 'py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 border border-stone-800 rounded-full flex items-center justify-center">
              <span className="serif text-xl font-bold">I</span>
            </div>
            <span className="serif text-2xl font-light tracking-widest uppercase">Isabella</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-12">
            {['Projects', 'Portfolio', 'Contact', 'Social'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-xs uppercase tracking-[0.3em] font-medium hover:text-stone-500 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-stone-50 pt-32 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-8 items-center">
              {['Projects', 'Portfolio', 'Contact', 'Social'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="serif text-4xl font-light"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-xs uppercase tracking-[0.5em] text-stone-500 mb-6 block">Italian Sculptor & Visionary</span>
            <h1 className="serif text-7xl md:text-9xl font-light leading-tight mb-8">
              Eternal <br />
              <span className="italic pl-12 md:pl-24">Form</span>
            </h1>
            <p className="text-stone-600 max-w-md leading-relaxed mb-10">
              Isabella breathes new life into ancient Roman techniques, carving the whispers of history into modern masterpieces of marble and bronze.
            </p>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="group flex items-center space-x-4 text-xs uppercase tracking-[0.3em] font-bold"
            >
              <span>Explore Works</span>
              <div className="w-12 h-px bg-stone-800 group-hover:w-20 transition-all duration-500"></div>
              <ArrowRight size={16} />
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-[100px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1544413647-ad6717a26f98?auto=format&fit=crop&q=80&w=1200" 
                alt="Isabella working" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 glass-card p-8 rounded-3xl hidden lg:block">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-stone-800 rounded-full flex items-center justify-center text-white">
                  <Palette size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold">Next Exhibition</p>
                  <p className="serif text-lg">Rome, May 2026</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 bg-stone-900 text-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <span className="text-xs uppercase tracking-[0.5em] text-stone-500 mb-4 block">Current Series</span>
              <h2 className="serif text-5xl md:text-7xl font-light">Featured Projects</h2>
            </div>
            <p className="text-stone-400 max-w-xs mt-8 md:mt-0">
              Each piece is a dialogue between the raw stone and the spirit of the Roman Forum.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-stone-500 mb-2">{project.category}</p>
                <h3 className="serif text-2xl mb-3">{project.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{project.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section id="portfolio" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-xs uppercase tracking-[0.5em] text-stone-500 mb-4 block">The Gallery</span>
            <h2 className="serif text-5xl md:text-7xl font-light">Portfolio</h2>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="relative group overflow-hidden rounded-3xl"
              >
                <img 
                  src={item} 
                  alt={`Portfolio ${index}`} 
                  className="w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 border border-white rounded-full flex items-center justify-center text-white">
                    <Camera size={24} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <span className="text-xs uppercase tracking-[0.5em] text-stone-500 mb-4 block">Inquiries</span>
              <h2 className="serif text-5xl md:text-7xl font-light mb-12">Let's Create <br />Together</h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold mb-1">Studio</p>
                    <p className="text-stone-600">Via dei Fori Imperiali, 00186 Roma RM, Italy</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold mb-1">Email</p>
                    <p className="text-stone-600">studio@isabella-art.it</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 rounded-[40px]">
              <form className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-2 block">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-stone-800 transition-colors" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-2 block">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-stone-800 transition-colors" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold mb-2 block">Message</label>
                  <textarea rows={4} className="w-full bg-transparent border-b border-stone-300 py-3 focus:outline-none focus:border-stone-800 transition-colors resize-none"></textarea>
                </div>
                <button className="w-full bg-stone-800 text-white py-6 rounded-full text-xs uppercase tracking-[0.3em] font-bold hover:bg-stone-700 transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & Footer */}
      <footer id="social" className="py-20 bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center space-x-12 mb-16">
            <a href="#" className="group flex flex-col items-center space-y-4">
              <div className="w-16 h-16 border border-stone-200 rounded-full flex items-center justify-center group-hover:bg-stone-800 group-hover:text-white transition-all duration-500">
                <Instagram size={24} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">Instagram</span>
            </a>
            <a href="#" className="group flex flex-col items-center space-y-4">
              <div className="w-16 h-16 border border-stone-200 rounded-full flex items-center justify-center group-hover:bg-stone-800 group-hover:text-white transition-all duration-500">
                <Twitter size={24} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">Twitter</span>
            </a>
            <a href="#" className="group flex flex-col items-center space-y-4">
              <div className="w-16 h-16 border border-stone-200 rounded-full flex items-center justify-center group-hover:bg-stone-800 group-hover:text-white transition-all duration-500">
                <Share2 size={24} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">Pinterest</span>
            </a>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border border-stone-800 rounded-full flex items-center justify-center mb-6">
              <span className="serif text-2xl font-bold">I</span>
            </div>
            <p className="serif text-3xl font-light tracking-widest uppercase mb-8">Isabella</p>
            <p className="text-stone-400 text-xs tracking-widest">© 2026 ISABELLA ART STUDIO. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
