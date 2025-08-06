'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Mail, Phone, Calendar, GraduationCap } from 'lucide-react';
import { Card, CardContent } from './ui/card';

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

const educationData = [
  {
    degree: 'Bachelor of Engineering in Computer Engineering',
    institution: 'DATTAKALA COLLEGE OF ENGINEERING, SWAMI CHINCHOLI, DAUND',
    period: 'Aug 2021 - Jun 2024',
    grade: 'CGPA: 8.83/10',
    icon: GraduationCap,
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'DATTAKALA COLLEGE OF ENGINEERING, SWAMI CHINCHOLI, DAUND',
    period: 'Jun 2018 - Jun 2021',
    grade: 'Percentage: 87.60%',
    icon: GraduationCap,
  },
  {
    degree: '10th SSC',
    institution: 'NAGESHWAR VIDYALAYA, PATAS',
    period: 'Aug 2017 - Jun 2018',
    grade: 'Percentage: 83.40%',
    icon: GraduationCap,
  },
];

const personalInfo = [
  { icon: MapPin, label: 'Location', value: 'Pune, Maharashtra' },
  { icon: Mail, label: 'Email', value: 'pratikshashitole2929@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9579078460' },
  { icon: Calendar, label: 'Experience', value: '2+ Years' },
];

export function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              I am currently seeking opportunities as a UI/UX Frontend Developer and Mobile App Developer. 
              I'm passionate about creating seamless, user-centered designs and bringing them to life with clean, 
              responsive, and interactive code. My goal is to build intuitive digital experiences that not only look 
              great but also solve real user problems.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-semibold mb-6">Personal Information</h3>
              <div className="grid gap-4">
                {personalInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    variants={itemVariants}
                    className="flex items-center space-x-4 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-shadow"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={itemVariants} className="mt-8">
                <h4 className="text-xl font-semibold mb-4">What I Bring to Your Team</h4>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">User-centered design approach that increases engagement and reduces drop-off rates</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">Cross-platform expertise in web, mobile, and desktop application development</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">Strong collaboration skills with design, product, and engineering teams</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">Passion for solving complex user problems through innovative technical solutions</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">Eager to contribute to innovative teams and challenging creative projects</span>
                  </li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-semibold mb-6">Education</h3>
              <div className="space-y-6">
                {educationData.map((edu, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <edu.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-lg mb-2">{edu.degree}</h4>
                            <p className="text-muted-foreground mb-2">{edu.institution}</p>
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                              <span className="text-sm text-primary font-medium">{edu.period}</span>
                              <span className="text-sm font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">
                                {edu.grade}
                              </span>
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
        </motion.div>
      </div>
    </section>
  );
}