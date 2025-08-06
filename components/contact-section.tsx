'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'pratikshashitole2929@gmail.com',
    href: 'mailto:pratikshashitole2929@gmail.com',
    color: 'text-blue-600',
    bgColor: 'bg-blue-600/10',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 9579078460',
    href: 'tel:+919579078460',
    color: 'text-green-600',
    bgColor: 'bg-green-600/10',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Pune, Maharashtra',
    href: '#',
    color: 'text-purple-600',
    bgColor: 'bg-purple-600/10',
  },
];

const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    href: '#',
    color: 'text-gray-600 hover:text-black dark:hover:text-white',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: '#',
    color: 'text-blue-600 hover:text-blue-700',
  },
];

export function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              I'm actively seeking new opportunities to contribute to innovative teams. Let's discuss how I can help bring your digital vision to life and solve real user problems together.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <motion.a
                      key={index}
                      href={info.href}
                      variants={itemVariants}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="flex items-center space-x-4 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-all group"
                    >
                      <div className={`p-3 rounded-lg ${info.bgColor} group-hover:scale-110 transition-transform`}>
                        <info.icon className={`h-6 w-6 ${info.color}`} />
                      </div>
                      <div>
                        <p className="font-medium">{info.title}</p>
                        <p className="text-muted-foreground">{info.value}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((link, index) => (
                    <motion.a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-4 rounded-full bg-card border border-border hover:shadow-lg transition-all ${link.color}`}
                    >
                      <link.icon className="h-6 w-6" />
                      <span className="sr-only">{link.name}</span>
                    </motion.a>
                  ))}
                </div>
              </div>

              <motion.div variants={itemVariants}>
                <Card className="bg-gradient-to-br from-primary/5 to-purple-600/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-primary">Ready to Join Your Team!</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      I'm eager to contribute to innovative teams and take on projects that challenge my creativity and technical skills. 
                      Whether you're looking for a UI/UX Frontend Developer, Mobile App Developer, or someone passionate about 
                      user-centered design, I'd love to discuss how I can add value to your organization.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <Card className="hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle>Send a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <motion.div variants={itemVariants}>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                          Name
                        </label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Your Name"
                          className="transition-all focus:scale-105"
                        />
                      </motion.div>
                      <motion.div variants={itemVariants}>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          className="transition-all focus:scale-105"
                        />
                      </motion.div>
                    </div>
                    
                    <motion.div variants={itemVariants}>
                      <label htmlFor="subject" className="block text-sm font-medium mb-2">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        type="text"
                        placeholder="Project Discussion"
                        className="transition-all focus:scale-105"
                      />
                    </motion.div>
                    
                    <motion.div variants={itemVariants}>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        rows={5}
                        placeholder="Tell me about your project or just say hello!"
                        className="transition-all focus:scale-105"
                      />
                    </motion.div>
                    
                    <motion.div
                      variants={itemVariants}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}