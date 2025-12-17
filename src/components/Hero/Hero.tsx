"use client";

import { ChangeEvent, CSSProperties, useRef, useState } from "react";
import { HeroColor, HeroStat } from "@/types/content";
import { hexToRGBA } from "@/lib/utils/color";
import { DEFAULT_THEME_COLORS, useColorContext } from "@/context/ColorContext";
import styles from "./hero.module.scss";

type HeroProps = {
  stats: HeroStat[];
  palette: HeroColor[];
  baseImage: string;
};

const Hero = ({ stats, palette, baseImage }: HeroProps) => {
  const [activeColor, setActiveColor] = useState<HeroColor>(palette[0]);
  const heroBgInputRef = useRef<HTMLInputElement>(null);
  const heroBoardInputRef = useRef<HTMLInputElement>(null);
  const siteBgInputRef = useRef<HTMLInputElement>(null);
  const { colors, setHeroSurfaceColor, setCardSurfaceColor, setSiteBackgroundColor } =
    useColorContext();

  const heroBoardToneStyle: CSSProperties = {
    ["--hero-tone" as const]: activeColor.code,
  };

  const heroVisualStyle: CSSProperties = {
    backgroundImage: `linear-gradient(135deg, ${hexToRGBA(activeColor.code, 0.15)}, ${hexToRGBA(
      activeColor.code,
      0.85,
    )}), url(${activeColor.image || baseImage})`,
  };

  const heroSurfaceColor = colors.heroSurface ?? DEFAULT_THEME_COLORS.heroSurface;
  const heroBoardColor = colors.cardSurface ?? DEFAULT_THEME_COLORS.cardSurface;
  const siteBackgroundColor = colors.siteBackground ?? DEFAULT_THEME_COLORS.siteBackground;

  const heroBoardStyle: CSSProperties = {
    ...heroBoardToneStyle,
    background: `linear-gradient(150deg, rgba(255, 255, 255, 0.96), ${heroBoardColor})`,
  };

  const handlePaletteSelect = (color: HeroColor) => setActiveColor(color);
  const handleHeroBackgroundOpen = () => heroBgInputRef.current?.click();
  const handleHeroBoardOpen = () => heroBoardInputRef.current?.click();
  const handleSiteBackgroundOpen = () => siteBgInputRef.current?.click();

  const handleHeroBackgroundChange = (event: ChangeEvent<HTMLInputElement>) => {
    setHeroSurfaceColor(event.target.value);
  };

  const handleHeroBoardChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCardSurfaceColor(event.target.value);
  };

  const handleSiteBackgroundChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSiteBackgroundColor(event.target.value);
  };

  return (
    <section className={styles.hero} id="ana-sayfa" style={{ background: heroSurfaceColor }}>
      <div>
        <p className={styles.eyebrow}>Nalbur · Boya · Dekorasyon</p>
        <h1>
          Argedik ustalık <span>ve dijital vitrin</span>
        </h1>
        <p className={styles.lead}>
          Mahallenizin güvenilir nalburu ile profesyonel boya badana ekibini tek adreste topladık.
          Ürün stoklarınızı yönetirken yaptığınız işleri fotoğraf ve video linkleriyle anlatın.
        </p>
        <div className={styles.heroActions}>
          <a className={styles.primaryButton} href="#galeri">
            Teklif al
          </a>
          <a className={styles.secondaryButton} href="#urunler">
            Ürün kataloğu
          </a>
        </div>
        <div className={styles.heroStats}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <p>{stat.value}</p>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.heroBoard} style={heroBoardStyle}>
        <div className={styles.heroBoardTag}>Boyanan alan</div>
        <div key={activeColor.code} className={styles.heroBoardImage} style={heroVisualStyle}>
          <div className={styles.heroBoardBadge}>Dekor & Nalbur</div>
          <p>Her teslimatta önce-sonra görseli kaydedip müşterinizi dijitalde etkileyin.</p>
        </div>
        <div className={styles.colorPack}>
          <div className={styles.colorPackHeader}>
            <div>
              <span>Renk paketi</span>
              <strong>{activeColor.name}</strong>
            </div>
            <p>{activeColor.code.toUpperCase()}</p>
          </div>
          <div className={styles.colorSwatches}>
            {palette.map((color) => (
              <button
                key={color.code}
                type="button"
                className={`${styles.colorSwatch} ${
                  activeColor.code === color.code ? styles.colorSwatchActive : ""
                }`}
                style={{ background: color.code }}
                onClick={() => handlePaletteSelect(color)}
                aria-pressed={activeColor.code === color.code}
                aria-label={`${color.name} rengini uygula`}
              >
                <span>{color.name}</span>
              </button>
            ))}
          </div>
          <div className={styles.customSwatchRow}>
            <button
              type="button"
              className={`${styles.colorSwatch} ${styles.customTrigger}`}
              style={{ background: heroSurfaceColor }}
              onClick={handleHeroBackgroundOpen}
              aria-label="Ana sayfa arka plan rengini değiştir"
            />
            <button
              type="button"
              className={`${styles.colorSwatch} ${styles.customTriggerSecondary}`}
              style={{ background: heroBoardColor }}
              onClick={handleHeroBoardOpen}
              aria-label="Kart arka plan rengini değiştir"
            />
            <button
              type="button"
              className={`${styles.colorSwatch} ${styles.customTriggerGlobal}`}
              style={{ background: siteBackgroundColor }}
              onClick={handleSiteBackgroundOpen}
              aria-label="Tüm site arka plan rengini değiştir"
            />
          </div>
          <input
            ref={heroBgInputRef}
            type="color"
            className={styles.colorInput}
            value={heroSurfaceColor}
            onChange={handleHeroBackgroundChange}
            aria-label="Ana sayfa arka plan rengi seçimi"
          />
          <input
            ref={heroBoardInputRef}
            type="color"
            className={styles.colorInput}
            value={heroBoardColor}
            onChange={handleHeroBoardChange}
            aria-label="Kart arka plan rengi seçimi"
          />
          <input
            ref={siteBgInputRef}
            type="color"
            className={styles.colorInput}
            value={siteBackgroundColor}
            onChange={handleSiteBackgroundChange}
            aria-label="Site arka plan rengi seçimi"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
