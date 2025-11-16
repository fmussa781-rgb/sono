import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";

export const PainPoints = () => {
  const { t } = useTranslation();
  const pains = t('painPoints.pains', { returnObjects: true }) as string[];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4">
          {t('painPoints.title')}
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          {t('painPoints.subtitle')}
        </p>

        <div className="max-w-3xl mx-auto space-y-4">
          {pains.map((pain, index) => (
            <div 
              key={index}
              className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border shadow-[var(--shadow-soft)] hover:shadow-lg transition-all"
            >
              <Check className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
              <p className="text-lg text-card-foreground">{pain}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-xl font-semibold mt-12 text-foreground">
          {t('painPoints.conclusion')}
          <span className="block mt-2 text-destructive">
            {t('painPoints.problem')}
          </span>
        </p>
      </div>
    </section>
  );
};
