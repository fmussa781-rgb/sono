import { Button } from "@/components/ui/button";
import { Clock, TrendingDown, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export const CTASection = () => {
  const { t } = useTranslation();
  const PAYPAL_LINK = "https://www.paypal.com/ncp/payment/BRZQNT5JZY73E";

  return (
    <section className="py-20 bg-gradient-to-b from-primary/90 to-primary" id="oferta">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-8">
            {t('ctaSection.title')}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12 text-left">
            <div className="p-6 bg-destructive/20 rounded-xl border-2 border-destructive/40">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">
                {t('ctaSection.stay.title')}
              </h3>
              <ul className="space-y-3 text-primary-foreground/90">
                {(t('ctaSection.stay.items', { returnObjects: true }) as string[]).map((item, i) => (
                  <li key={i}>✗ {item}</li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-success/20 rounded-xl border-2 border-success/40">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">
                {t('ctaSection.start.title')}
              </h3>
              <ul className="space-y-3 text-primary-foreground/90">
                {(t('ctaSection.start.items', { returnObjects: true }) as string[]).map((item, i) => (
                  <li key={i}>✓ {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-10 bg-card rounded-2xl shadow-2xl mb-8">
            <div className="mb-6">
              <p className="text-lg text-muted-foreground mb-2">{t('ctaSection.pricing.de')}</p>
              <p className="text-3xl line-through text-muted-foreground">{t('ctaSection.pricing.original')}</p>
              <p className="text-lg text-accent font-semibold mt-2 mb-4">{t('ctaSection.pricing.todayOnly')}</p>
              <p className="text-5xl md:text-6xl font-bold text-accent mb-2">{t('ctaSection.pricing.current')}</p>
              <p className="text-sm text-muted-foreground">{t('ctaSection.pricing.singlePayment')}</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-center gap-3 text-destructive font-semibold">
                <Clock className="w-5 h-5" />
                <span>{t('ctaSection.pricing.urgency')}</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-muted-foreground">
                <TrendingDown className="w-5 h-5" />
                <span>{t('ctaSection.pricing.priceBackSoon')}</span>
              </div>
            </div>

            <Button 
              size="lg"
              onClick={() => window.open(PAYPAL_LINK, '_blank')}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xl py-8 rounded-full shadow-[var(--shadow-glow)] transition-all hover:scale-105"
            >
              {t('cta.button')} <ArrowRight className="ml-2 w-6 h-6" />
            </Button>

            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p>✓ {t('cta.guarantee')}</p>
              <p>✓ {t('cta.secure')}</p>
              <p>✓ {t('cta.warrantyBadge')}</p>
            </div>
          </div>

          <p className="text-primary-foreground/80 text-lg">
            {t('ctaSection.closing')}
          </p>
        </div>
      </div>
    </section>
  );
};
