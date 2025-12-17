import { ServiceOffering } from "@/types/content";
import styles from "./services.module.scss";

type ServicesProps = {
  services: ServiceOffering[];
};

const Services = ({ services }: ServicesProps) => (
  <section className={styles.section} id="hizmetler">
    <header>
      <p className={styles.eyebrow}>Hizmet karması</p>
      <h2>Ustalığın her adımı platformda</h2>
      <p>Ürün satışı, keşif planlama ve sunum linklerini tek sayfada toplayın.</p>
    </header>
    <div className={styles.cards}>
      {services.map((service) => (
        <article key={service.title} className={styles.card}>
          <span className={styles.badge}>{service.badge}</span>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <ul>
            {service.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Services;
