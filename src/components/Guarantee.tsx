import { Shield } from "lucide-react";
import { useTranslation } from "react-i18next";

export const Guarantee = () => {
  const { t } = useTranslation();
  return (
    <section className="py-20 bg-gradient-to-b from-success/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-success/10 rounded-full mb-6">
              <Shield className="w-12 h-12 text-success" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {t('guarantee.title')}
            </h2>
          </div>

          <div className="p-10 bg-card rounded-2xl border-4 border-success/30 shadow-xl">
            <div className="space-y-6 text-lg md:text-xl leading-relaxed text-center">
              <p className="text-2xl md:text-3xl font-bold text-success">
                {t('guarantee.headline')}
              </p>
              <p>{t('guarantee.lines.0')}</p>
              <p>{t('guarantee.lines.1')}</p>
              <p className="text-xl md:text-2xl font-bold">{t('guarantee.lines.2')}</p>
              <p className="text-muted-foreground">{t('guarantee.lines.3')}</p>
              <div className="pt-6 border-t-2 border-success/20 mt-8">
                <p className="font-semibold text-xl">{t('guarantee.bottomLine')}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-lg text-muted-foreground">{t('guarantee.footer')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
