import { Hero } from "@/components/Hero";
import { PainPoints } from "@/components/PainPoints";
import { ProblemExplanation } from "@/components/ProblemExplanation";
import { BigIdea } from "@/components/BigIdea";
import { Benefits } from "@/components/Benefits";
import { Product } from "@/components/Product";
import { Bonuses } from "@/components/Bonuses";
import { Testimonials } from "@/components/Testimonials";
import { Guarantee } from "@/components/Guarantee";
import { CTASection } from "@/components/CTASection";
import { FAQ } from "@/components/FAQ";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useTranslation } from "react-i18next";

const Index = () => {
  const { t } = useTranslation();
  return (
    <main className="min-h-screen">
      <LanguageSelector />
      <Hero />
      <PainPoints />
      <ProblemExplanation />
      <BigIdea />
      <Benefits />
      <Product />
      <Bonuses />
      <Testimonials />
      <Guarantee />
      <CTASection />
      <FAQ />
      
      {/* Footer */}
      <footer className="py-8 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <p className="text-sm">{t('footer.copyright')}</p>
          <p className="text-xs mt-2 text-primary-foreground/70">{t('footer.disclaimer')}</p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
