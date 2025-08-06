'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from './ui/button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const socialLinks = [
  { name: 'GitHub', icon: Github, href: 'https://github.com/pratikshas29' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/pratikshashitole' },
  { name: 'Email', icon: Mail, href: 'mailto:pratikshashitole2929@gmail.com' },
  { name: 'Phone', icon: Phone, href: 'tel:+919579078460' },
];

export function HeroSection() {
  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Modern Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Tech Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-100 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900"></div>
        
        {/* Binary Code Rain Effect */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-xs font-mono text-green-500/30 dark:text-cyan-400/30"
              style={{
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 12 + 8}px`,
              }}
              animate={{
                y: [0, window.innerHeight],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5,
              }}
            >
              {Math.random() > 0.5 ? '1' : '0'}
            </motion.div>
          ))}
        </div>
        
        {/* Floating Tech Elements */}
        <motion.div
          className="absolute top-20 left-20 w-3 h-3 bg-cyan-500 rounded-full opacity-60 dark:bg-cyan-400"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-32 w-2 h-2 bg-emerald-500 rounded-full opacity-60 dark:bg-emerald-400"
          animate={{
            y: [0, -15, 0],
            x: [0, -8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div
          className="absolute bottom-32 left-1/3 w-2.5 h-2.5 bg-indigo-500 rounded-full opacity-60 dark:bg-indigo-400"
          animate={{
            y: [0, -25, 0],
            x: [0, 12, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-teal-500 rounded-full opacity-60 dark:bg-teal-400"
          animate={{
            y: [0, -18, 0],
            x: [0, -6, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        
        {/* Code Syntax Elements */}
        <motion.div
          className="absolute top-1/3 left-10 text-xs font-mono text-cyan-600/40 dark:text-cyan-400/40"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          &lt;/&gt;
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 right-10 text-xs font-mono text-emerald-600/40 dark:text-emerald-400/40"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          { }
        </motion.div>
        <motion.div
          className="absolute top-1/2 left-1/4 text-xs font-mono text-indigo-600/40 dark:text-indigo-400/40"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, delay: 2 }}
        >
          ( )
        </motion.div>
        
        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-background/90 dark:to-background/95"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center flex flex-col items-center justify-center min-h-screen"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
         
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Pratiksha Shitole
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            UI/UX Frontend & Mobile App Developer passionate about creating{' '}
            <span className="text-primary font-semibold">seamless user experiences</span>,{' '}
            <span className="text-purple-600 font-semibold">intuitive designs</span>, and{' '}
            <span className="text-pink-600 font-semibold">innovative digital solutions</span>
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <Mail className="mr-2 h-5 w-5" />
              Let's Connect
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToNext}
              className="border-primary text-primary hover:bg-primary dark:hover:bg-primary dark:hover:text-black hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Explore My Projects
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-6 mb-8"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : '_self'}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-full bg-accent/50 hover:bg-primary dark:hover:bg-primary dark:hover:text-black hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl border border-border/50"
              >
                <link.icon className="h-6 w-6" />
                <span className="sr-only">{link.name}</span>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="text-muted-foreground cursor-pointer"
              onClick={scrollToNext}
            >
              <ArrowDown className="h-6 w-6" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}