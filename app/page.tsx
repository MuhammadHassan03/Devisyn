import { home } from "@/content/home";
import { CtaBand } from "@/components/layout/CtaBand";
import { ProductDemos } from "@/components/demos/ProductDemos";
import { Hero } from "@/components/home/Hero";
import { Problems } from "@/components/home/Problems";
import { Systems } from "@/components/home/Systems";
import { IndustryList } from "@/components/shared/IndustryList";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { TextLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Systems />

      <section id="demos" className="section on-ink" data-theme="ink" aria-labelledby="demos-title">
        <div className="container">
          <SectionHead index="03" label={home.demos.label} title={home.demos.title} intro={home.demos.intro} id="demos-title" />
          <ProductDemos />
        </div>
      </section>

      <section className="section" aria-labelledby="industries-title">
        <div className="container">
          <SectionHead index="04" label={home.industries.label} title={home.industries.title} intro={home.industries.intro} id="industries-title" />
          <IndustryList />
          <div className={styles.more}>
            <TextLink href="/industries">All industries</TextLink>
          </div>
        </div>
      </section>

      <section className="section rule" aria-labelledby="process-title">
        <div className="container">
          <SectionHead index="05" label={home.process.label} title={home.process.title} intro={home.process.intro} id="process-title" />
          <ProcessSteps />
          <div className={styles.more}>
            <TextLink href="/how-we-work">How we work, in detail</TextLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
