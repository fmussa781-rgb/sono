import { Package, Headphones, Calendar, Brain, Map } from "lucide-react";
import { useTranslation } from "react-i18next";

export const Product = () => {
  const { t } = useTranslation();
  const modules = t('product.modules', { returnObjects: true }) as { icon: string; title: string; description: string }[];
  const iconsMap: Record<string, React.ComponentType<{ className?: string }>> = {
    headphones: Headphones,
    calendar: Calendar,
    brain: Brain,
    map: Map,
  };
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/20" id="produto">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
              <Package className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {t('product.title')}
            </h2>
            <p className="text-xl text-muted-foreground">
              {t('product.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {modules.map((module, index) => {
              const Icon = iconsMap[module.icon] || Headphones;
              return (
                <div 
                  key={index}
                  className="p-8 bg-card rounded-2xl border border-border shadow-[var(--shadow-soft)] hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                        <Icon className="w-7 h-7 text-accent" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3">{module.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {module.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-primary/5 rounded-2xl border-2 border-primary/20 text-center">
            <p className="text-xl md:text-2xl font-semibold mb-2">
              {t('product.callout.title')}
            </p>
            <p className="text-lg text-muted-foreground">
              {t('product.callout.subtitle')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
