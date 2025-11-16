import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import testimonial4 from "@/assets/testimonial-4.jpg";
import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";

export const Testimonials = () => {
  const { t } = useTranslation();
  const items = t('testimonials.items', { returnObjects: true }) as { name: string; age: string; text: string; days: string }[];
  const images = [testimonial1, testimonial2, testimonial3, testimonial4];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-12">
            {t('testimonials.subtitle')}
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {items.map((testimonial, index) => (
              <div 
                key={index}
                className="p-8 bg-card rounded-2xl border border-border shadow-[var(--shadow-soft)] hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={images[index]} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-accent"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground">{testimonial.age}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                </div>
                
                <p className="text-lg leading-relaxed mb-4 italic">
                  "{testimonial.text}"
                </p>
                
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-success">
                    {t('testimonials.daysPrefix')} {testimonial.days}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-muted-foreground">
              {t('testimonials.disclaimer')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
