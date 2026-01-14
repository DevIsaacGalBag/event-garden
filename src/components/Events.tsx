import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import weddingImage from "@/assets/wedding-ceremony.jpg";
import quinceaneraImage from "@/assets/quinceanera.jpg";
import corporateImage from "@/assets/corporate-event.jpg";
import socialImage from "@/assets/social-event.jpg";

const Events = () => {
  const events = [
    {
      title: "Bodas",
      description: "El día más especial de tu vida merece un escenario mágico. Nuestros jardines ofrecen el ambiente romántico perfecto para tu ceremonia y recepción.",
      image: weddingImage,
      features: ["Ceremonia en jardín", "Salón de recepción", "Decoración incluida", "Coordinación profesional"],
    },
    {
      title: "XV Años",
      description: "Celebra esta importante tradición en un espacio elegante y memorable. Creamos la fiesta de tus sueños con todos los detalles especiales.",
      image: quinceaneraImage,
      features: ["Paquetes personalizados", "DJ y entretenimiento", "Ambientación temática", "Fotografía y video"],
    },
    {
      title: "Eventos Corporativos",
      description: "Espacios profesionales en ambiente natural para conferencias, seminarios, team building y celebraciones empresariales exitosas.",
      image: corporateImage,
      features: ["Equipos audiovisuales", "Espacios versátiles", "Catering ejecutivo", "Estacionamiento amplio"],
    },
    {
      title: "Eventos Sociales",
      description: "Aniversarios, graduaciones, bautizos y cualquier celebración especial. Hacemos que cada momento sea único e inolvidable.",
      image: socialImage,
      features: ["Versatilidad de espacios", "Menús personalizados", "Ambientación flexible", "Servicio completo"],
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="eventos" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Tipos de Eventos
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto mb-8" />
          <p className="font-inter text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Especialistas en crear experiencias únicas para cada tipo de celebración
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <Card
              key={index}
              className="overflow-hidden group hover:shadow-elegant transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-6 left-6 font-playfair text-3xl md:text-4xl font-bold text-white">
                  {event.title}
                </h3>
              </div>
              <div className="p-8">
                <p className="font-inter text-muted-foreground mb-6 leading-relaxed">
                  {event.description}
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {event.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="font-inter text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button onClick={scrollToContact} variant="outline" className="w-full">
                  Solicitar información
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
