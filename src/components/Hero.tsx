import heroImage from "@/assets/hero-sleep.jpg";
import { ArrowDown } from "lucide-react";
import { useTranslation } from "react-i18next";

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in">
          {t('hero.title')}
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 mb-4 max-w-4xl mx-auto">
          {t('hero.subtitle')}
        </p>
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-3xl mx-auto">
          {t('hero.description.part1')} <span className="font-semibold text-accent">{t('hero.description.highlight')}</span> {t('hero.description.part2')}
        </p>

        <div className="mt-12 animate-bounce">
          <ArrowDown className="w-8 h-8 text-primary-foreground/60 mx-auto" />
        </div>
      </div>
    </section>
  );
};
