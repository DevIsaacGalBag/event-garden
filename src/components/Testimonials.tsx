import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "María y Carlos Rodríguez",
      event: "Boda",
      text: "Nuestro día especial fue perfecto gracias a Jardín El León. El lugar es hermoso y el equipo hizo que todo fluyera sin problemas. ¡Altamente recomendado!",
      rating: 5,
    },
    /*{
      name: "Sofía Martínez",
      event: "XV Años",
      text: "Celebrar mis quince años en este jardín fue un sueño hecho realidad. La decoración quedó hermosa y todos mis invitados quedaron encantados con el lugar.",
      rating: 5,
    },
    {
      name: "Empresas GlobalTech",
      event: "Evento Corporativo",
      text: "Excelente lugar para nuestro evento anual. Las instalaciones son de primera y el servicio fue impecable. Definitivamente volveremos.",
      rating: 5,
    },
    {
      name: "Ana Gutiérrez",
      event: "Aniversario",
      text: "Celebramos nuestro 25 aniversario aquí y fue mágico. El jardín de noche con las luces es espectacular. Gracias por hacer de nuestra celebración algo memorable.",
      rating: 5,
    },*/
  ];

  return (
    <section id="testimonios" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Testimonios
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto mb-8" />
          <p className="font-inter text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Lo que nuestros clientes dicen sobre su experiencia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 hover:shadow-elegant transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="font-inter text-foreground leading-relaxed mb-6 text-lg italic">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-playfair font-semibold text-foreground text-lg">
                  {testimonial.name}
                </p>
                <p className="font-inter text-sm text-muted-foreground">{testimonial.event}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
