import weddingImage from "@/assets/wedding-ceremony.jpg";
import quinceaneraImage from "@/assets/quinceanera.jpg";
import corporateImage from "@/assets/corporate-event.jpg";
import socialImage from "@/assets/social-event.jpg";
import salon from "@/assets/fondo-salon.png";
import alberca from "@/assets/alberca.jpeg";

const Gallery = () => {
  const images = [
    { src: salon, alt: "Vista panorámica del jardín", span: "col-span-2 row-span-2" },
    { src: alberca, alt: "Alberca", span: "col-span-1 row-span-1" },
    /*{ src: quinceaneraImage, alt: "Fiesta de XV años", span: "col-span-1 row-span-1" },
    { src: corporateImage, alt: "Evento corporativo", span: "col-span-1 row-span-1" },
    { src: socialImage, alt: "Evento social", span: "col-span-1 row-span-1" },*/
  ];

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Galería
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto mb-8" />
          <p className="font-inter text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubre la belleza de nuestros espacios y la magia de los eventos que hemos creado
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((image, index) => (
            <div
              key={index}
              className={`${image.span} group relative overflow-hidden rounded-2xl cursor-pointer`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-inter text-sm md:text-base">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="font-inter text-muted-foreground mb-6">
            ¿Te gustaría ver más fotos de nuestros eventos?
          </p>
          <button
            onClick={() => {
              const element = document.getElementById("contacto");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-inter text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
          >
            Solicita nuestro portafolio completo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
