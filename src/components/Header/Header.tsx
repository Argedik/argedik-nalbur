"use client";

import Link from "next/link";
import { NavLink } from "@/types/content";
import { useHeaderCollapse } from "@/lib/hooks/useHeaderCollapse";
import styles from "./header.module.scss";

type HeaderProps = {
  navLinks: NavLink[];
};

const Header = ({ navLinks }: HeaderProps) => {
  const isCollapsed = useHeaderCollapse();

  return (
    <header className={`${styles.siteHeader} ${isCollapsed ? styles.siteHeaderCollapsed : ""}`}>
      <div className={styles.branding}>
        <span>Argedik</span>
        <strong>Nalbur & Dekorasyon</strong>
      </div>
      <nav className={styles.nav} aria-label="Ana navigasyon">
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link className={styles.headerCta} href="#iletisim">
        Randevu al
      </Link>
    </header>
  );
};

export default Header;
