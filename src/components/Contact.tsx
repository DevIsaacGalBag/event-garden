import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "¡Mensaje enviado!",
      description: "Nos pondremos en contacto contigo pronto.",
    });
    setFormData({ name: "", email: "", phone: "", eventType: "", message: "" });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Ubicación",
      content: "Av. Principal 123, Ciudad, País",
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+52 777 232 6226, +52 777 550 2153 ",
    },
    {
      icon: Mail,
      title: "Email",
      content: "eventos-elLeon@gmail.com, adrianabag1977@gmail.com",
    },
    {
      icon: Clock,
      title: "Horario",
      content: "Lun - Dom: 8:00 AM - 10:00 PM",
    },
  ];

  return (
    <section id="contacto" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Contacto
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto mb-8" />
          <p className="font-inter text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            ¿Listo para hacer realidad tu evento? Contáctanos y te ayudaremos a planificar cada detalle
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8 lg:p-10">
            <h3 className="font-playfair text-3xl font-semibold text-foreground mb-6">
              Envíanos un mensaje
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-inter text-sm font-medium text-foreground mb-2 block">
                  Nombre completo
                </label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Juan Pérez"
                  className="h-12"
                />
              </div>
              <div>
                <label className="font-inter text-sm font-medium text-foreground mb-2 block">
                  Email
                </label>
                <Input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="tu@email.com"
                  className="h-12"
                />
              </div>
              <div>
                <label className="font-inter text-sm font-medium text-foreground mb-2 block">
                  Teléfono
                </label>
                <Input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+52 (55) 1234-5678"
                  className="h-12"
                />
              </div>
              <div>
                <label className="font-inter text-sm font-medium text-foreground mb-2 block">
                  Tipo de evento
                </label>
                <Input
                  required
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  placeholder="Ej: Boda, XV Años, Corporativo..."
                  className="h-12"
                />
              </div>
              <div>
                <label className="font-inter text-sm font-medium text-foreground mb-2 block">
                  Mensaje
                </label>
                <Textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Cuéntanos sobre tu evento..."
                  className="min-h-32 resize-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Enviar mensaje
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="font-playfair text-3xl font-semibold text-foreground mb-6">
                Información de contacto
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-inter font-semibold text-foreground mb-1">
                        {info.title}
                      </h4>
                      <p className="font-inter text-muted-foreground">{info.content}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <Card className="p-6">
              <h4 className="font-inter font-semibold text-foreground mb-4">Encuéntranos</h4>
              <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="font-inter text-muted-foreground">
                    Mapa interactivo próximamente
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
