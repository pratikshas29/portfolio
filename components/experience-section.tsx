'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Building2, Calendar, TrendingUp, Users, Zap, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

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
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const experiences = [
  {
    role: 'Front-End Developer',
    company: 'Shekru Labs Pvt Ltd.',
    location: 'Pune',
    period: 'Jan 2024 - May 2025',
    type: 'Full-time',
    achievements: [
      'Led development of interactive web applications using React.js, increasing platform adoption by 15%',
      'Implemented responsive, accessible designs reducing user drop-off rates by 20%',
      'Collaborated with cross-functional teams to launch data-driven dashboards',
      'Developed role-specific mobile apps using React Native, boosting operational efficiency by 25%',
      'Launched desktop POS system using Electron.js, improving transaction speed by 30%',
      'Achieved 40% reduction in average load times and 35% decrease in software bugs',
      'Reduced customer support tickets by 15% through iterative improvements'
    ],
    technologies: ['React.js', 'Redux', 'TypeScript', 'React Native', 'Electron.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  }
];

const metrics = [
  { icon: TrendingUp, label: 'Platform Adoption', value: '+15%', color: 'text-green-600' },
  { icon: Users, label: 'User Drop-off Reduction', value: '-20%', color: 'text-blue-600' },
  { icon: Zap, label: 'Operational Efficiency', value: '+25%', color: 'text-purple-600' },
  { icon: Target, label: 'Load Time Improvement', value: '-40%', color: 'text-orange-600' },
];

export function ExperienceSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Professional <span className="text-primary">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Proven track record of creating user-centered digital experiences that solve real problems and drive business results
            </p>
          </motion.div>

          {/* Metrics Overview */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-card rounded-lg border border-border hover:shadow-lg transition-all"
              >
                <div className={`inline-flex p-3 rounded-full bg-opacity-10 mb-4 ${metric.color.replace('text-', 'bg-')}`}>
                  <metric.icon className={`h-6 w-6 ${metric.color}`} />
                </div>
                <div className={`text-2xl font-bold mb-2 ${metric.color}`}>{metric.value}</div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Experience Timeline */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.01 }}
                className="relative"
              >
                <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary">
                  <CardHeader>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div>
                        <CardTitle className="text-2xl text-primary mb-2">{exp.role}</CardTitle>
                        <div className="flex items-center space-x-4 text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Building2 className="h-4 w-4" />
                            <span>{exp.company}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{exp.type}</Badge>
                        <Badge variant="outline">{exp.location}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-4 text-lg">Key Achievements</h4>
                        <ul className="space-y-3">
                          {exp.achievements.map((achievement, achIndex) => (
                            <motion.li
                              key={achIndex}
                              initial={{ opacity: 0, x: -20 }}
                              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                              transition={{ delay: achIndex * 0.1 }}
                              className="flex items-start space-x-3"
                            >
                              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-muted-foreground">{achievement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-4">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, techIndex) => (
                            <motion.div
                              key={techIndex}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                              transition={{ delay: 0.5 + techIndex * 0.05 }}
                            >
                              <Badge variant="outline" className="hover:bg-primary hover:text-white transition-colors">
                                {tech}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}