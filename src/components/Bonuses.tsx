import { Gift, Headphones, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

export const Bonuses = () => {
  const { t } = useTranslation();
  const bonuses = t('bonuses.items', { returnObjects: true }) as { icon: string; title: string; description: string; value: string }[];
  const iconsMap: Record<string, React.ComponentType<{ className?: string }>> = {
    headphones: Headphones,
    users: Users,
  };
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-full mb-6">
              <Gift className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {t('bonuses.title')}
            </h2>
            <p className="text-xl text-muted-foreground">
              {t('bonuses.subtitle')}
            </p>
          </div>
          <div className="space-y-6">
            {bonuses.map((bonus, index) => {
              const Icon = iconsMap[bonus.icon] || Headphones;
              return (
                <div key={index} className="relative p-8 bg-card rounded-2xl border-2 border-accent/30 shadow-lg">
                  <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold shadow-lg">
                    {t('bonuses.valueLabel')} {bonus.value}
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-accent" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">
                        {t('bonuses.itemPrefix', { index: index + 1 })} {bonus.title}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {bonus.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-6 bg-accent/10 rounded-xl text-center">
            <p className="text-xl font-semibold">
              {t('bonuses.totalPrefix')} <span className="text-accent text-2xl">{t('bonuses.totalValue')}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
