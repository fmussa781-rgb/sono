import { Brain, Moon, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";

export const BigIdea = () => {
  const { t } = useTranslation();
  const features = t('bigIdea.features', { returnObjects: true }) as { title: string; description: string }[];
  return (
    <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-full mb-6">
              <Moon className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {t('bigIdea.title')}
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground">
              {t('bigIdea.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Brain className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{features[0]?.title}</h3>
              <p className="text-muted-foreground">{features[0]?.description}</p>
            </div>

            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">{features[1]?.title}</h3>
              <p className="text-muted-foreground">{features[1]?.description}</p>
            </div>

            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mb-4">
                <Moon className="w-8 h-8 text-success" />
              </div>
              <h3 className="text-xl font-bold mb-3">{features[2]?.title}</h3>
              <p className="text-muted-foreground">{features[2]?.description}</p>
            </div>
          </div>

          <div className="mt-12 p-8 bg-card rounded-2xl border-2 border-accent/20">
            <p className="text-xl md:text-2xl text-center font-semibold">
              {t('bigIdea.analogy.title')}
              <span className="block mt-4 text-muted-foreground font-normal">
                {t('bigIdea.analogy.subtitle')}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
