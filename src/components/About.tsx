import { Leaf, Users, Award, Heart } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Leaf,
      title: "Naturaleza Exuberante",
      description: "Espacios verdes perfectamente cuidados",
    },
    {
      icon: Users,
      title: "Capacidad Flexible",
      description: "Espacios adaptables desde 20 hasta 200 personas para tu evento ideal",
    },
    {
      icon: Award,
      title: "Experiencia Inolvidable",
      description: "Más de 2 años creando eventos memorables con servicios de calidad",
    },
    {
      icon: Heart,
      title: "Atención Personalizada",
      description: "Equipo dedicado para hacer realidad cada detalle de tu celebración",
    },
  ];

  return (
    <section id="nosotros" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Sobre Nosotros
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto mb-8" />
          <p className="font-inter text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Jardín León es más que un espacio para eventos, es el lugar donde los sueños se hacen realidad.
            Nuestro jardin combinado con instalaciones de calidad crean el ambiente perfecto
            para celebrar los momentos más importantes de tu vida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-lg hover:shadow-elegant transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-4">
                {feature.title}
              </h3>
              <p className="font-inter text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
