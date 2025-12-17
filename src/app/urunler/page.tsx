"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useColorContext } from "@/context/ColorContext";
import {
  complianceHighlights,
  footerLinks,
  inventoryProducts,
  navLinks,
} from "@/data/siteContent";
import styles from "./page.module.scss";

const ProductShelfPage = () => {
  const { colors } = useColorContext();
  const categories = useMemo(
    () => ["Hepsi", ...new Set(inventoryProducts.map((product) => product.category))],
    [],
  );
  const [activeCategory, setActiveCategory] = useState("Hepsi");

  const filteredProducts =
    activeCategory === "Hepsi"
      ? inventoryProducts
      : inventoryProducts.filter((product) => product.category === activeCategory);

  return (
    <div className={styles.page} style={{ background: colors.siteBackground ?? "var(--bg-primary)" }}>
      <div className={styles.backdrop} aria-hidden />
      <Header navLinks={navLinks} />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>Nalbur rafı</p>
            <h1>20 seçili ürünle usta rafı</h1>
            <p>
              Sanki mahalle nalburunun kokusunu alıyormuş gibi raf raf gez. Boya, koruma, aksesuar ve
              sunum kitleri aynı renk panelinden yönetiliyor.
            </p>
          </div>
          <div className={styles.heroBadge}>
            <span>Yeni stok</span>
            <strong>{inventoryProducts.length}</strong>
            <p>pro ürün</p>
          </div>
        </section>

        <section className={styles.filterRow}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.filterChip} ${
                activeCategory === category ? styles.filterChipActive : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </section>

        <section className={styles.grid}>
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className={styles.card}
              style={{ background: colors.cardSurface ?? "var(--surface)" }}
            >
              <div
                className={styles.cardImage}
                style={{ backgroundImage: `url(${product.image})` }}
                aria-hidden
              />
              <div className={styles.cardBody}>
                <div className={styles.cardHeader}>
                  <span>{product.category}</span>
                  {product.badge && <small>{product.badge}</small>}
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className={styles.meta}>
                  <strong>{product.price}</strong>
                  <span>{product.stock}</span>
                </div>
                <div className={styles.tags}>
                  {product.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer compliance={complianceHighlights} links={footerLinks} />
    </div>
  );
};

export default ProductShelfPage;
