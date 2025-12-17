import { GalleryShot } from "@/types/content";
import styles from "./gallery.module.scss";

type GalleryProps = {
  shots: GalleryShot[];
  capacity: number;
};

const Gallery = ({ shots, capacity }: GalleryProps) => {
  const visibleShots = shots.slice(0, capacity);
  const remainingSlots = capacity - visibleShots.length;

  return (
    <section className={styles.section} id="galeri">
      <div className={styles.headerRow}>
        <div>
          <p className={styles.eyebrow}>Fotoğraf arşivi</p>
          <h2>İşten kareler (maks. {capacity})</h2>
        </div>
        <div className={styles.meta}>
          <span>
            Kullanılan kapasite: {visibleShots.length} / {capacity}
          </span>
          <span>Instagram ve YouTube linklerini kartlara ekleyin.</span>
        </div>
      </div>
      <div className={styles.grid}>
        {visibleShots.map((shot) => (
          <article key={shot.title} className={styles.card}>
            <div
              className={styles.image}
              style={{ backgroundImage: `url(${shot.src})` }}
              role="img"
              aria-label={shot.title}
            />
            <div className={styles.info}>
              <span>{shot.category}</span>
              <p>{shot.title}</p>
            </div>
          </article>
        ))}
        {remainingSlots > 0 && (
          <article className={`${styles.card} ${styles.empty}`}>
            <div className={styles.info}>
              <span>Yeni slot</span>
              <p>Fotoğraf veya video linkini buraya ekleyin.</p>
              <small>{remainingSlots} boş alan kaldı</small>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};

export default Gallery;
