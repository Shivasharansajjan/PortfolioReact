import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Linkedin, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'shivasharanbsajjan@gmail.com',
      link: 'mailto:shivasharanbsajjan@gmail.com',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Shivasharan Sajjan',
      link: 'https://www.linkedin.com/in/shivasharan-sajjan-743b62279/',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-8660835220',
      link: 'tel:+918660835220',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Karnataka, India',
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-contact-heading">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {contactInfo.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  data-testid={`card-contact-${contact.label.toLowerCase()}`}
                >
                  {contact.link ? (
                    <a href={contact.link} target={contact.link.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                      <Card className="hover-elevate transition-all duration-300 cursor-pointer h-full">
                        <CardContent className="flex items-center gap-4 p-6">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-muted-foreground">{contact.label}</p>
                            <p className="text-sm md:text-base font-semibold text-foreground truncate">{contact.value}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ) : (
                    <Card className="h-full">
                      <CardContent className="flex items-center gap-4 p-6">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-muted-foreground">{contact.label}</p>
                          <p className="text-sm md:text-base font-semibold text-foreground truncate">{contact.value}</p>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <Button
              size="lg"
              onClick={() => window.location.href = 'mailto:shivasharanbsajjan@gmail.com'}
              data-testid="button-send-email"
            >
              <Mail className="h-4 w-4 mr-2" />
              Send Email
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
