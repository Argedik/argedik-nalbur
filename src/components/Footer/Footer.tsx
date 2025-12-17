import { ComplianceHighlight, FooterLink } from "@/types/content";
import styles from "./footer.module.scss";

type FooterProps = {
  compliance: ComplianceHighlight[];
  links: FooterLink[];
};

const Footer = ({ compliance, links }: FooterProps) => (
  <footer className={styles.footer}>
    <div>
      <h3>Argedik Nalbur & Dekorasyon</h3>
      <p>
        Vergi No: 1234567890 · Ticaret Sicil: İstanbul / Kadıköy · Açık adres ve Google İşletme
        profili doğrulaması güncel tutulur.
      </p>
    </div>
    <div className={styles.compliance}>
      {compliance.map((item) => (
        <article key={item.title}>
          <h4>{item.title}</h4>
          <p>{item.detail}</p>
        </article>
      ))}
    </div>
    <div className={styles.links}>
      {links.map((link) => (
        <a key={link.label} href={link.href}>
          {link.label}
        </a>
      ))}
    </div>
    <small>© {new Date().getFullYear()} Argedik. Tüm hakları saklıdır.</small>
  </footer>
);

export default Footer;
