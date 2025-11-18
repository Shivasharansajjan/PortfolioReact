import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaReact, 
  FaBootstrap, 
  FaJava, 
  FaGitAlt, 
  FaGithub,
  FaDatabase,
  FaNode,
  FaCode,
  FaPython
} from 'react-icons/fa';
import { 
  SiSpringboot, 
  SiMysql, 
  SiMongodb, 
  SiSelenium, 
  SiJenkins,
  SiIntellijidea,
  SiPostman,
  SiCucumber
} from 'react-icons/si';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      category: 'My Skills',
      skills: [
        { name: 'Java', icon: FaJava, color: '#007396' },
        { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
        { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
        { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
        { name: 'Node.js', icon: FaNode, color: '#339933' },
        { name: 'React', icon: FaReact, color: '#61DAFB' },
        { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
        { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
        { name: 'Selenium', icon: SiSelenium, color: '#43B02A' },
        { name: 'Cucumber', icon: SiCucumber, color: '#23D96C' },
        { name: 'Python', icon: FaPython, color: '#3776AB' },
      ],
    },
    {
      category: 'Tools',
      skills: [
        { name: 'Git', icon: FaGitAlt, color: '#F05032' },
        { name: 'GitHub', icon: FaGithub, color: '#181717' },
        { name: 'Jenkins', icon: SiJenkins, color: '#D24939' },
        { name: 'IntelliJ', icon: SiIntellijidea, color: '#000000' },
        { name: 'VS Code', icon: FaCode, color: '#007ACC' },
        { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-muted/20" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-skills-heading">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.category}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="text-xl font-semibold mb-4 text-foreground"
              >
                {category.category}
              </motion.h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: categoryIndex * 0.1 + skillIndex * 0.05 
                      }}
                      whileHover={{ y: -8, scale: 1.05 }}
                      data-testid={`card-skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <Card className="hover-elevate transition-all duration-300 cursor-pointer">
                        <CardContent className="flex flex-col items-center justify-center p-6 gap-3">
                          <Icon className="h-12 w-12 text-primary" style={{ color: skill.color }} />
                          <span className="text-sm font-medium text-center">{skill.name}</span>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
