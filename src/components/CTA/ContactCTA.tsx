import { ContactLink } from "@/types/content";
import styles from "./contact-cta.module.scss";

type ContactCTAProps = {
  contacts: ContactLink[];
};

const ContactCTA = ({ contacts }: ContactCTAProps) => (
  <section className={styles.banner} id="iletisim">
    <div>
      <p className={styles.eyebrow}>İletişim ve sipariş</p>
      <h2>Projeni konuşalım</h2>
      <p>
        Keşif, uygulama veya nalbur alışverişi için bize ulaşın. Tüm kayıtları bu panelde tutun.
      </p>
    </div>
    <div className={styles.list}>
      {contacts.map((contact) => (
        <a key={contact.label} href={contact.href} target="_blank" rel="noreferrer">
          <span>{contact.label}</span>
          <p>{contact.value}</p>
        </a>
      ))}
    </div>
  </section>
);

export default ContactCTA;
