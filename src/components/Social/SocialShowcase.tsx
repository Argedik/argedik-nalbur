import { SocialShowcase as SocialShowcaseType } from "@/types/content";
import styles from "./social.module.scss";

type SocialShowcaseProps = {
  platforms: SocialShowcaseType[];
};

const SocialShowcase = ({ platforms }: SocialShowcaseProps) => (
  <section className={styles.section} id="sosyal">
    <header>
      <p className={styles.eyebrow}>Dijital sunum</p>
      <h2>Instagram · YouTube · Pinterest</h2>
      <p>Yapılan işleri URL olarak saklayın ve müşterinizle bir tıkla paylaşın.</p>
    </header>
    <div className={styles.grid}>
      {platforms.map((platform) => (
        <a
          key={platform.platform}
          href={platform.url}
          className={`${styles.card} ${styles[platform.accent]}`}
          target="_blank"
          rel="noreferrer"
        >
          <div>
            <span>{platform.platform}</span>
            <h3>{platform.handle}</h3>
          </div>
          <p>{platform.description}</p>
        </a>
      ))}
    </div>
  </section>
);

export default SocialShowcase;
