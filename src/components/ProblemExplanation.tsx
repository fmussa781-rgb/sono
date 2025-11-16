import { useTranslation } from "react-i18next";

export const ProblemExplanation = () => {
  const { t } = useTranslation();
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8">
            {t('problemExplanation.title')}
          </h2>
          <div className="space-y-6 text-lg md:text-xl leading-relaxed">
            <p>{t('problemExplanation.p1')}</p>
            <p>{t('problemExplanation.p2')}</p>
            <p>{t('problemExplanation.p3')}</p>
            <p className="text-2xl font-semibold text-center py-6 text-primary">
              {t('problemExplanation.highlight1')}
            </p>
            <p>{t('problemExplanation.p4')}</p>
            <p>{t('problemExplanation.p5')}</p>
            <p className="text-2xl font-bold text-center py-8 text-accent">
              {t('problemExplanation.highlight2')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
