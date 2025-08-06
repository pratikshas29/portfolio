'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Smartphone, Monitor, TrendingUp, Users, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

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

const projects = [
  {
    title: 'Menumitra',
    company: 'Shekru Labs Pvt Ltd.',
    period: 'Dec 2024 - May 2025',
    description: 'Comprehensive restaurant management app with responsive, cross-platform interfaces for streamlined operations.',
    features: [
      'Responsive web interface with React.js and TypeScript',
      'Cross-platform mobile app using React Native',
      'Desktop POS system built with Electron.js',
      'Real-time order management and tracking',
      'Role-based access for different user types',
      'Improved user engagement and reduced drop-off rates'
    ],
    technologies: ['React.js', 'Redux', 'TypeScript', 'React Native', 'Electron.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
    metrics: [
      { icon: Users, label: 'User Engagement', value: 'Increased', color: 'text-green-600' },
      { icon: TrendingUp, label: 'Drop-off Rates', value: 'Reduced', color: 'text-blue-600' },
      { icon: Monitor, label: 'Platforms', value: 'Multi-platform', color: 'text-purple-600' },
    ],
    platforms: ['Web', 'Mobile', 'Desktop'],
    image: 'https://images.pexels.com/photos/3186654/pexels-photo-3186654.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Autoprofito',
    company: 'Shekru Labs Pvt Ltd.',
    period: 'Jun 2024 - Nov 2024',
    description: 'Advanced copy trading application with real-time data visualization and intuitive user interface for enhanced trading experience.',
    features: [
      'Real-time trading data visualization',
      'Copy trading functionality with advanced algorithms',
      'Intuitive UI design reducing onboarding time by 20%',
      'Responsive design for all device types',
      'Integration with trading APIs',
      'Performance analytics and reporting'
    ],
    technologies: ['React.js', 'Redux', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
    metrics: [
      { icon: Clock, label: 'Onboarding Time', value: '-20%', color: 'text-green-600' },
      { icon: TrendingUp, label: 'Trading Visibility', value: 'Enhanced', color: 'text-blue-600' },
      { icon: Users, label: 'User Experience', value: 'Improved', color: 'text-purple-600' },
    ],
    platforms: ['Web'],
    image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export function ProjectsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Real-world projects showcasing my ability to transform user needs into intuitive, high-performing digital solutions
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-1 gap-12">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-card to-card/50">
                  <div className="lg:flex">
                    <div className="lg:w-1/3">
                      <div className="h-64 lg:h-full relative overflow-hidden">
                        <motion.img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-600/20"></div>
                        <div className="absolute top-4 left-4 flex gap-2">
                          {project.platforms.map((platform, pIndex) => (
                            <Badge key={pIndex} variant="secondary" className="bg-white/90 text-black">
                              {platform === 'Mobile' && <Smartphone className="h-3 w-3 mr-1" />}
                              {platform === 'Desktop' && <Monitor className="h-3 w-3 mr-1" />}
                              {platform}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="lg:w-2/3">
                      <CardHeader>
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                          <div>
                            <CardTitle className="text-2xl text-primary mb-2">{project.title}</CardTitle>
                            <p className="text-muted-foreground">{project.company} • {project.period}</p>
                          </div>
                          {/* <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Github className="h-4 w-4 mr-2" />
                              Code
                            </Button>
                            <Button size="sm">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Demo
                            </Button>
                          </div> */}
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-6">
                        <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                        
                        {/* Metrics */}
                        <div className="grid grid-cols-3 gap-4">
                          {project.metrics.map((metric, mIndex) => (
                            <div key={mIndex} className="text-center p-3 bg-muted/50 rounded-lg">
                              <metric.icon className={`h-5 w-5 mx-auto mb-2 ${metric.color}`} />
                              <div className={`font-semibold text-sm ${metric.color}`}>{metric.value}</div>
                              <div className="text-xs text-muted-foreground">{metric.label}</div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Key Features */}
                        <div>
                          <h4 className="font-semibold mb-3">Key Features</h4>
                          <div className="grid md:grid-cols-2 gap-2">
                            {project.features.map((feature, fIndex) => (
                              <motion.div
                                key={fIndex}
                                initial={{ opacity: 0, x: -20 }}
                                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                                transition={{ delay: 0.5 + fIndex * 0.1 }}
                                className="flex items-start space-x-2"
                              >
                                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-muted-foreground">{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Technologies */}
                        <div>
                          <h4 className="font-semibold mb-3">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, tIndex) => (
                              <motion.div
                                key={tIndex}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                transition={{ delay: 0.7 + tIndex * 0.05 }}
                              >
                                <Badge variant="outline" className="hover:bg-primary hover:text-white transition-colors">
                                  {tech}
                                </Badge>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}