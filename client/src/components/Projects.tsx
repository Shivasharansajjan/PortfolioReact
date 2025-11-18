import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Code } from 'lucide-react';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'AIKA IQ',
      description: 'AIKA IQ is an AI-powered support automation platform designed to help businesses deliver faster and more efficient assistance to customers and employees. The system integrates Chatbots, AI Agents, Voice Assistance, and Live Agent Support to ensure seamless communication and 24/7 availability.',
      technologies: ['Selenium', 'Java', 'Spring Boot','PostgreSQL', 'React Native'],
      features: [
        'Super Admin panel for full system control',
        'Client-specific customizable chatbot',
        'Intelligent AI Agent workflows',
        'Multi-organization access with secure authentication',
        'Live Agent Support integration',
      ],
    },
    {
      title: 'Poultry Market Space',
      description: 'A full-featured poultry business management system designed to streamline operations for both Admin and Business Owners. The platform handles customer records, billing cycles, weight tracking, and financial reporting with high accuracy and usability across web and mobile interfaces.',
      technologies: ['Selenium', 'Java', 'Spring Boot','PostgreSQL', 'React Native'],
      features: [
        'Admin & Business Owner dashboards',
        'Customer registration and profile management',
        'Pending/Cleared bill management',
        'Charts and analytics for business insights',
        'Smooth workflow handling for both web and mobile platforms',
      ],
      //isMajor: true,
    },
    {
      title: 'Multiple Disease Detection Prediction',
      description: 'A web-based application that predicts various diseases by analyzing patient symptoms using machine learning algorithms.',
      technologies: ['React', 'Python', 'Machine Learning', 'MySQL'],
      features: [
        'User registration and authentication',
        'Medical data input interface',
        'Disease prediction engine',
        'Chronic disease identification',
      ],
      
    },
    {
      title: 'Wholesale Database Management',
      description: 'A comprehensive system that acts as a middle person between buyers and sellers, managing stock buying and selling processes with secure data handling.',
      technologies: ['HTML', 'CSS', 'Bootstrap', 'Java', 'J2EE', 'MySQL'],
      features: [
        'MVC Architecture implementation',
        'Secure data management',
        'Stock tracking and management',
        'Buyer-seller transaction handling',
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-muted/20" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-projects-heading">
            Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              data-testid={`card-project-${index}`}
            >
              <Card className="h-full hover-elevate transition-all duration-300 group cursor-pointer">
                <CardHeader>
              <div className="flex items-start justify-between gap-2 mb-2">
                    <Code className="h-8 w-8 text-primary" />
                    {/* {project.isMajor && (
                      <Badge variant="default">Major Project</Badge>
                    )} */}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
