import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="font-playfair text-2xl font-bold text-primary">
            Jardín Esmeralda
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="font-inter text-foreground hover:text-primary transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("nosotros")}
              className="font-inter text-foreground hover:text-primary transition-colors"
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection("eventos")}
              className="font-inter text-foreground hover:text-primary transition-colors"
            >
              Eventos
            </button>
            <button
              onClick={() => scrollToSection("galeria")}
              className="font-inter text-foreground hover:text-primary transition-colors"
            >
              Galería
            </button>
            <button
              onClick={() => scrollToSection("testimonios")}
              className="font-inter text-foreground hover:text-primary transition-colors"
            >
              Testimonios
            </button>
            <Button onClick={() => scrollToSection("contacto")} size="lg">
              Contacto
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button
              onClick={() => scrollToSection("inicio")}
              className="block w-full text-left py-2 font-inter text-foreground hover:text-primary transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("nosotros")}
              className="block w-full text-left py-2 font-inter text-foreground hover:text-primary transition-colors"
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection("eventos")}
              className="block w-full text-left py-2 font-inter text-foreground hover:text-primary transition-colors"
            >
              Eventos
            </button>
            <button
              onClick={() => scrollToSection("galeria")}
              className="block w-full text-left py-2 font-inter text-foreground hover:text-primary transition-colors"
            >
              Galería
            </button>
            <button
              onClick={() => scrollToSection("testimonios")}
              className="block w-full text-left py-2 font-inter text-foreground hover:text-primary transition-colors"
            >
              Testimonios
            </button>
            <Button
              onClick={() => scrollToSection("contacto")}
              className="w-full"
              size="lg"
            >
              Contacto
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
