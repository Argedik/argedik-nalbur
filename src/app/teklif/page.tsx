"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useColorContext } from "@/context/ColorContext";
import {
  complianceHighlights,
  footerLinks,
  navLinks,
  quoteBasePrice,
  quoteCombos,
  quoteFaqs,
} from "@/data/siteContent";
import styles from "./page.module.scss";

type ComboSelections = Record<string, string>;

export default function TeklifPage() {
  const initialSelections: ComboSelections = quoteCombos.reduce(
    (acc, combo) => ({ ...acc, [combo.id]: combo.options[0].value }),
    {},
  );
  const [selections, setSelections] = useState<ComboSelections>(initialSelections);
  const [customBrief, setCustomBrief] = useState("");
  const [projectName, setProjectName] = useState("");
  const [projectDistrict, setProjectDistrict] = useState("");
  const { colors } = useColorContext();

  const currentPrice = useMemo(() => {
    const extra = quoteCombos.reduce((sum, combo) => {
      const selectedValue = selections[combo.id];
      const selectedOption = combo.options.find((opt) => opt.value === selectedValue);
      return sum + (selectedOption?.priceImpact ?? 0);
    }, 0);
    return quoteBasePrice + extra;
  }, [selections]);

  const handleSelectChange = (comboId: string, value: string) => {
    setSelections((prev) => ({ ...prev, [comboId]: value }));
  };

  const handleWhatsapp = () => {
    const summary = quoteCombos
      .map((combo) => {
        const selectedValue = selections[combo.id];
        const selectedOption = combo.options.find((opt) => opt.value === selectedValue);
        return `${combo.label}: ${selectedOption?.label ?? ""}`;
      })
      .join(" | ");

    const message = encodeURIComponent(
      `Argedik Teklif Talebi\nProje: ${projectName || "Belirtilmedi"}\nLokasyon: ${
        projectDistrict || "Belirtilmedi"
      }\nSeçimler: ${summary}\nNot: ${customBrief}\nTahmini bütçe: ₺${currentPrice.toLocaleString("tr-TR")}`,
    );
    window.open(`https://wa.me/905313857296?text=${message}`, "_blank");
  };

  const canSendWhatsapp = customBrief.trim().length > 4;

  return (
    <div className={styles.page} style={{ background: colors.siteBackground ?? "var(--bg-primary)" }}>
      <div className={styles.backdrop} aria-hidden />
      <Header navLinks={navLinks} />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>Boya · Badana · Dekorasyon</p>
            <h1>3 adımda teklif al, WhatsApp&apos;tan gönder</h1>
            <p>
              Ustanın en çok sorduğu soruları basit combobox alanlarına indirdik. Seçilen her seçenek
              fiyat kutusunu anında güncelliyor. Ek notlarını yazıp WhatsApp üzerinden müşterinle paylaş.
            </p>
          </div>
          <div className={styles.priceCard}>
            <span>Güncel tahmin</span>
            <strong>₺{currentPrice.toLocaleString("tr-TR")}</strong>
            <p>Seçimlerinize göre otomatik güncellenir. Keşifte netleştiriyoruz.</p>
          </div>
        </section>

        <section className={styles.formGrid}>
          <div className={styles.comboColumn}>
            {quoteCombos.map((combo) => (
              <div key={combo.id} className={styles.comboCard}>
                <label htmlFor={combo.id}>{combo.label}</label>
                <p>{combo.helper}</p>
                <select
                  id={combo.id}
                  value={selections[combo.id]}
                  onChange={(event) => handleSelectChange(combo.id, event.target.value)}
                >
                  {combo.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label} (+₺{option.priceImpact.toLocaleString("tr-TR")})
                    </option>
                  ))}
                </select>
                {combo.options.map(
                  (option) =>
                    option.value === selections[combo.id] &&
                    option.description && <small key={option.value}>{option.description}</small>,
                )}
              </div>
            ))}
          </div>

          <div className={styles.customColumn}>
            <div className={styles.inputGroup}>
              <label htmlFor="projectName">Proje adı / müşteri</label>
              <input
                id="projectName"
                type="text"
                placeholder="Ör: Bahçeşehir dubleks salon"
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="projectDistrict">Semt / ilçe</label>
              <input
                id="projectDistrict"
                type="text"
                placeholder="Kadıköy, Nişantaşı, vb."
                value={projectDistrict}
                onChange={(event) => setProjectDistrict(event.target.value)}
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="customBrief">Özel notlarını yaz</label>
              <textarea
                id="customBrief"
                placeholder="Duvar yüksekliği, iskele ihtiyacı, özel efekt vb."
                rows={6}
                value={customBrief}
                onChange={(event) => setCustomBrief(event.target.value)}
              />
              <small>Not girildiğinde WhatsApp üzerinden tek tıkla paylaşabilirsin.</small>
            </div>
            <button
              type="button"
              className={styles.whatsappButton}
              onClick={handleWhatsapp}
              disabled={!canSendWhatsapp}
            >
              WhatsApp&apos;tan gönder
            </button>
          </div>
        </section>

        <section className={styles.faqSection}>
          <div>
            <p className={styles.eyebrow}>Sık sorulanlar</p>
            <h2>Boyacı ustalarının müşteriye sorduğu sorular</h2>
          </div>
          <div className={styles.faqGrid}>
            {quoteFaqs.map((faq) => (
              <article key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.metaSection}>
          <div>
            <h3>Hazırsan nalbur rafına göz at</h3>
            <p>
              Eksik malzemeleri Ürün Reyonu sayfasından seç, sepeti müşterinle paylaş. Kullandığın
              renkleri aynı panelden yönetmeye devam et.
            </p>
          </div>
          <a className={styles.reyonLink} href="/urunler">
            Ürün reyonuna git
          </a>
        </section>
      </main>
      <Footer compliance={complianceHighlights} links={footerLinks} />
    </div>
  );
}
