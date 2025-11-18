import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import avatarImage from '@assets/generated_images/my-new-avatar.jpg';
import Bubbles from '@/components/Bubbles';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20 pt-16">
      <Bubbles />
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center gap-8 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* square image container only — no mixed circle/rectangle */}
            <div className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 aspect-square rounded-lg overflow-hidden border-4 border-primary shadow-lg">
              <img
                src={avatarImage}
                alt="Shivasharanappa"
                className="w-full h-full object-cover object-center"
                data-testid="img-hero-avatar"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-foreground" data-testid="text-hero-name">
              Hi, I'm <span className="text-primary">Shivasharanappa</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium" data-testid="text-hero-role">
              Software Developer & Automation Engineer
            </p>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              Focused on developing robust applications and engineering smart automation to improve performance and user experience.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('projects')}
              data-testid="button-view-projects"
            >
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('contact')}
              data-testid="button-contact"
            >
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown className="h-6 w-6 text-primary" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
