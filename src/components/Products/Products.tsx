import { ProductHighlight } from "@/types/content";
import styles from "./products.module.scss";

type ProductsProps = {
  products: ProductHighlight[];
};

const Products = ({ products }: ProductsProps) => (
  <section className={styles.section} id="urunler">
    <header>
      <p className={styles.eyebrow}>Öne çıkan ürünler</p>
      <h2>Nalbur rafından seçmeler</h2>
      <p>
        Online katalog linki ile müşterinizi hazırlayın, mağazadan teslim veya yerinde uygulama
        ile tamamlayın.
      </p>
    </header>
    <div className={styles.grid}>
      {products.map((product) => (
        <article key={product.name} className={styles.card}>
          <div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
          </div>
          <div className={styles.meta}>
            <span>{product.priceRange}</span>
            <div>
              {product.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Products;
