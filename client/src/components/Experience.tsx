import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      company: 'Angodigital Technologies Pvt. Ltd',
      role: 'Automation Test Engineer',
      duration: 'Dec 2024 - Present',
      description: 'Currently working on automation testing projects',
      current: true,
    },
    {
      company: 'Global Quest Technologies',
      role: 'Java Full Stack Web Development',
      duration: 'Jun 2024 - Dec 2024',
      description: 'Worked on Java Full Stack Web Development projects',
      current: false,
    },
    {
      company: 'Nano Robotics and Embed Technologies',
      role: 'Intern',
      duration: 'Aug 2023 - Sept 2023',
      description: 'Training and focus priority on learning & developing new skills and gaining deeper understanding of concepts through hands-on applications.',
      current: false,
    },
    {
      company: 'Aqmenz Automation Pvt. Ltd',
      role: 'Full Stack Development Intern',
      duration: 'Jul 2023 - Sept 2023',
      description: 'Acquired valuable practical skills in data analysis, model implementation, and web application development. Full Stack Web Development - An end-to-end Application Development',
      current: false,
    },
  ];

  return (
    <section id="experience" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-experience-heading">
            Experience
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-primary/30"></div>
            
            {/* Experience items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-12 md:pl-20"
                  data-testid={`card-experience-${index}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 md:left-6.5 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                  
                  <Card className="hover-elevate transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Briefcase className="h-5 w-5 text-primary flex-shrink-0" />
                          <CardTitle className="text-lg">{exp.role}</CardTitle>
                        </div>
                        {exp.current && (
                          <Badge variant="default" className="text-xs">Current</Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="font-semibold text-primary">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.duration}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
