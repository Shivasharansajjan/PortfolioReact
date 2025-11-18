import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Linkedin, Phone, MapPin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Contact information list
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shivasharanbsajjan@gmail.com",
      link: "mailto:shivasharanbsajjan@gmail.com",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Shivasharan Sajjan",
      link: "https://www.linkedin.com/in/shivasharan-sajjan-743b62279/",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-8660835220",
      link: "tel:+918660835220",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Karnataka, India",
      link: null,
    },
  ];

  // Resume download function
  const handleDownloadResume = () => {
    const resumeUrl = "/resume/SHIVASHARNAPPA.pdf"; // Your path
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Shivasharan-Sajjan.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or 
            opportunities to be part of your vision.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {contactInfo.map((contact, index) => {
              const Icon = contact.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {contact.link ? (
                    <a
                      href={contact.link}
                      target={contact.link.startsWith("http") ? "_blank" : "_self"}
                      rel="noopener noreferrer"
                    >
                      <Card className="hover-elevate transition-all duration-300 cursor-pointer h-full">
                        <CardContent className="flex items-center gap-4 p-6">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-muted-foreground">{contact.label}</p>
                            <p className="text-sm md:text-base font-semibold text-foreground truncate">
                              {contact.value}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ) : (
                    <Card className="h-full">
                      <CardContent className="flex items-center gap-4 p-6">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-muted-foreground">{contact.label}</p>
                          <p className="text-sm md:text-base font-semibold text-foreground truncate">
                            {contact.value}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Email Button */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <Button
              size="lg"
              onClick={() => window.location.href = "mailto:shivasharanbsajjan@gmail.com"}
              data-testid="button-send-email"
            >
              <Mail className="h-4 w-4 mr-2" />
              Send Email
            </Button>
          </motion.div> */}

          {/* Resume Download Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="max-w-2xl mx-auto mt-16"
          >
            <Card className="hover-elevate transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Let's Connect</CardTitle>
              </CardHeader>

              <CardContent className="space-y-6 text-center">
                <p className="text-muted-foreground">
                  I'm always open to new opportunities and collaborations.  
                  Feel free to reach out!
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="flex items-center gap-2"
                    onClick={() => window.location.href = "mailto:shivasharanbsajjan@gmail.com"}
                  >
                    <Mail className="h-5 w-5" />
                    Send Mail
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="flex items-center gap-2"
                    onClick={handleDownloadResume}
                  >
                    <Download className="h-5 w-5" />
                    Download Resume
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground border-t pt-4">
                  Email:{" "}
                  <a href="mailto:shivasharanbsajjan@gmail.com" className="text-primary hover:underline">
                    shivasharanbsajjan@gmail.com
                  </a>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
