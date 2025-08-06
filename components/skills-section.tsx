'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Smartphone, Database, Settings, Users, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Code,
    color: 'text-blue-600',
    bgColor: 'bg-blue-600/10',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'JavaScript (ES6+)', level: 92 },
      { name: 'HTML5 & CSS3', level: 95 },
      { name: 'Redux', level: 88 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Bootstrap', level: 85 },
    ],
  },
  {
    title: 'Mobile & Desktop',
    icon: Smartphone,
    color: 'text-green-600',
    bgColor: 'bg-green-600/10',
    skills: [
      { name: 'React Native', level: 85 },
      { name: 'Electron.js', level: 82 },
    ],
  },
  {
    title: 'Backend & Database',
    icon: Database,
    color: 'text-purple-600',
    bgColor: 'bg-purple-600/10',
    skills: [
      { name: 'Firebase', level: 80 },
      { name: 'MongoDB', level: 75 },
      { name: 'MySQL', level: 78 },
      { name: 'SQLite', level: 80 },
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: Settings,
    color: 'text-orange-600',
    bgColor: 'bg-orange-600/10',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Jira', level: 85 },
      { name: 'Figma', level: 82 },
      { name: 'Google Workspace', level: 88 },
    ],
  },
  {
    title: 'Product Management',
    icon: Users,
    color: 'text-pink-600',
    bgColor: 'bg-pink-600/10',
    skills: [
      { name: 'Product Roadmapping', level: 85 },
      { name: 'Feature Prioritization', level: 88 },
      { name: 'Agile Methodologies', level: 90 },
      { name: 'Cross-Functional Collaboration', level: 92 },
      { name: 'Stakeholder Management', level: 87 },
    ],
  },
  {
    title: 'Soft Skills',
    icon: Lightbulb,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-600/10',
    skills: [
      { name: 'Team Leadership', level: 88 },
      { name: 'Problem Solving', level: 95 },
      { name: 'Effective Communication', level: 90 },
      { name: 'Customer-Centric Approach', level: 92 },
    ],
  },
];

export function SkillsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Skills & <span className="text-primary">Expertise</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Technical expertise combined with design thinking to create exceptional user experiences across all platforms
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-card to-card/50">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-lg ${category.bgColor}`}>
                        <category.icon className={`h-6 w-6 ${category.color}`} />
                      </div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{ delay: 0.5 + skillIndex * 0.1 }}
                          className="space-y-2"
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{skill.name}</span>
                            <span className="text-xs text-muted-foreground">{skill.level}%</span>
                          </div>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={inView ? { width: '100%' } : { width: 0 }}
                            transition={{ delay: 0.7 + skillIndex * 0.1, duration: 1 }}
                          >
                            <Progress value={skill.level} className="h-2" />
                          </motion.div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Quick Stats */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-3xl font-bold text-primary mb-2">2+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-3xl font-bold text-green-600 mb-2">10+</div>
                <div className="text-sm text-muted-foreground">Technologies</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-3xl font-bold text-purple-600 mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Major Projects</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-3xl font-bold text-orange-600 mb-2">40%</div>
                <div className="text-sm text-muted-foreground">Performance Improvement</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}