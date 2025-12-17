import { AiHighlight } from "@/types/content";
import styles from "./ai-showcase.module.scss";

type AiShowcaseProps = {
  highlights: AiHighlight[];
};

const AiShowcase = ({ highlights }: AiShowcaseProps) => (
  <section className={`${styles.section} ${styles.aiSection}`} id="ai-sunum">
    <div className={styles.intro}>
      <p className={styles.eyebrow}>ChatGPT görsel desteği</p>
      <h2>Yapılacak işin görselini yapay zekâ ile sunuyoruz</h2>
      <p>
        Keşif notlarınıza göre ChatGPT&apos;den mekan eskizi, renk önerisi ve render alıp müşteriye
        paylaşılabilir link gönderiyoruz. Böylece teklif aşamasında bile mekânı gözlerinde
        canlandırabiliyorlar.
      </p>
      <ul>
        <li>Brifing → ChatGPT promptu → render onayı</li>
        <li>Instagram / YouTube linki ile tek panelde saklama</li>
        <li>PDF ön izleme + QR kodlu paylaşım</li>
      </ul>
    </div>
    <div className={styles.cards}>
      {highlights.map((highlight) => (
        <article key={highlight.title}>
          <span>{highlight.detail}</span>
          <h3>{highlight.title}</h3>
          <p>{highlight.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default AiShowcase;
