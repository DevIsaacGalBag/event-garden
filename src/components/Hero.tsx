import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-garden.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Jardín Esmeralda - Jardín de eventos"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center text-white">
        <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in">
          Jardín Esmeralda
        </h1>
        <p className="font-inter text-xl md:text-2xl lg:text-3xl mb-4 max-w-3xl mx-auto animate-fade-in opacity-95">
          El escenario perfecto para tus momentos más especiales
        </p>
        <p className="font-inter text-lg md:text-xl mb-12 max-w-2xl mx-auto animate-fade-in opacity-90">
          Un espacio natural para eventos familiares, corporativos y celebraciones únicas
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-inter font-semibold px-8 py-6 text-lg"
          >
            Reserva tu fecha
            <ArrowRight className="ml-2" size={20} />
          </Button>
          <Button
            onClick={() => {
              const element = document.getElementById("galeria");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            size="lg"
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-inter font-semibold px-8 py-6 text-lg backdrop-blur-sm"
          >
            Ver galería
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
