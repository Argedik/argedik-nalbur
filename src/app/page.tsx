import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Services from "@/components/Services/Services";
import Products from "@/components/Products/Products";
import Timeline from "@/components/Timeline/Timeline";
import AiShowcase from "@/components/AiShowcase/AiShowcase";
import Gallery from "@/components/Gallery/Gallery";
import SocialShowcase from "@/components/Social/SocialShowcase";
import ContactCTA from "@/components/CTA/ContactCTA";
import Footer from "@/components/Footer/Footer";
import {
  HERO_BASE_IMAGE,
  MAX_GALLERY_ITEMS,
  aiVisualHighlights,
  colorPalette,
  complianceHighlights,
  contactLinks,
  galleryImages,
  heroStats,
  navLinks,
  productHighlights,
  serviceCatalog,
  socialShowcases,
  craftsmanshipTimeline,
  footerLinks,
} from "@/data/siteContent";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.backdrop} aria-hidden />
      <Header navLinks={navLinks} />
      <main className={styles.main}>
        <Hero stats={heroStats} palette={colorPalette} baseImage={HERO_BASE_IMAGE} />
        <Services services={serviceCatalog} />
        <Products products={productHighlights} />
        <Timeline steps={craftsmanshipTimeline} />
        <AiShowcase highlights={aiVisualHighlights} />
        <Gallery shots={galleryImages} capacity={MAX_GALLERY_ITEMS} />
        <SocialShowcase platforms={socialShowcases} />
        <ContactCTA contacts={contactLinks} />
      </main>
      <Footer compliance={complianceHighlights} links={footerLinks} />
    </div>
  );
}
