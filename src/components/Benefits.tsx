import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export const Benefits = () => {
  const { t } = useTranslation();
  const benefits = t('benefits.items', { returnObjects: true }) as { title: string; description: string }[];
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6">
            {t('benefits.title')}
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-12">
            {t('benefits.subtitle')}
          </p>

          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-6 bg-gradient-to-r from-card to-card/50 rounded-xl border border-border shadow-[var(--shadow-soft)] hover:shadow-lg transition-all"
              >
                <CheckCircle2 className="w-8 h-8 text-success flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-lg text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-accent/10 rounded-2xl border-2 border-accent/30 text-center">
            <p className="text-xl md:text-2xl font-semibold mb-4">
              {t('benefits.callout.title')}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-accent">
              {t('benefits.callout.highlight')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
