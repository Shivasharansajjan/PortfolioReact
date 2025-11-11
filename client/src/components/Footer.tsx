import { Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-muted/30 border-t py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © 2024 Shivasharanappa. Built with <Heart className="inline h-4 w-4 text-red-500 fill-red-500" /> using React & Bootstrap
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            data-testid="button-back-to-top"
            className="gap-2"
          >
            Back to Top
            <ArrowUp className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
