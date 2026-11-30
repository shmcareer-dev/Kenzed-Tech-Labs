"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { KzProductLeadModal } from "@/components/kz/KzProductLeadModal";
import { productPath, products, type Product } from "@/content/products";
import { asset } from "@/content/site";
import styles from "./KzProductStudio.module.css";

const featuredProduct = products[0];
const platforms = products.filter((product) => product.kind === "Platform" && product !== featuredProduct);
const clientSites = products.filter((product) => product.kind === "Live build");

function ProductCard({
  product,
  featured = false,
  onEnquire,
}: {
  product: Product;
  featured?: boolean;
  onEnquire: (product: Product) => void;
}) {
  const Heading = featured ? "h2" : "h3";
  const headingId = `${product.slug}-title`;

  return (
    <article
      id={product.slug}
      aria-labelledby={headingId}
      className={featured ? `${styles.card} ${styles.featured}` : styles.card}
    >
      <div className={styles.overview}>
        <div className={styles.copy}>
          <p className={styles.category}>{featured ? `New · ${product.category}` : product.category}</p>
          <Heading className={styles.name} id={headingId}>{product.name}</Heading>
          <p className={styles.tagline}>{product.tagline}</p>
          <p className={styles.summary}>{product.summary}</p>

          <ul className={styles.highlights}>
            {product.features.slice(0, 3).map((feature) => (
              <li key={feature.name}>{feature.name}</li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Link className={styles.visit} href={productPath(product.slug)} aria-label={`Product details for ${product.name}`}>
              Product details <span aria-hidden="true">→</span>
            </Link>
            <a
              className={styles.enquire}
              href={product.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${product.visitLabel ?? "Visit website"} · ${product.displayUrl} (opens in a new tab)`}
            >
              {product.visitLabel ?? "Visit website"} <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className={styles.enquire}
              aria-label={`Enquire about ${product.name}`}
              onClick={() => onEnquire(product)}
            >
              Enquire <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <figure className={styles.preview}>
          <figcaption className={styles.previewBar}>
            <span className={styles.previewDot} aria-hidden="true" />
            <span>{product.displayUrl}</span>
          </figcaption>
          <Image
            className={styles.screenshot}
            src={asset(product.shot)}
            alt={product.shotAlt}
            width={1280}
            height={800}
            sizes="(min-width: 1200px) 600px, (min-width: 740px) 50vw, 100vw"
            loading={featured ? "eager" : "lazy"}
            fetchPriority={featured ? "high" : undefined}
          />
        </figure>
      </div>

      <details className={styles.details}>
        <summary className={styles.detailsToggle} aria-label={`Explore features for ${product.name}`}>
          <span>Explore features <span className={styles.featureCount}>{product.features.length}</span></span>
          <span className={styles.toggleIcon} aria-hidden="true" />
        </summary>
        <dl className={styles.features}>
          {product.features.map((feature) => (
            <div key={feature.name}>
              <dt>{feature.name}</dt>
              <dd>{feature.detail}</dd>
            </div>
          ))}
        </dl>
      </details>
    </article>
  );
}

export function KzProductStudio() {
  const [enquiry, setEnquiry] = useState<Product | null>(null);

  return (
    <div className={styles.studio} id="top">
      <div className="kz-wrap">
        <header className={styles.intro}>
          <h1 className={styles.title}>Explore our <em>products.</em></h1>
          <p className={styles.lead}>
            Workspaces for teams, platforms for education and recruitment, and live websites built for colleges.
          </p>
        </header>

        <nav className={styles.directory} aria-label="Jump to a product">
          <ul>
            {products.map((product) => (
              <li key={product.slug}>
                <a href={`#${product.slug}`}>
                  {product.shortName ?? product.name}
                  <span aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ProductCard product={featuredProduct} featured onEnquire={setEnquiry} />

        <section className={styles.collection} id="shelf" aria-labelledby="platforms-title">
          <div className={styles.sectionHeading}>
            <h2 id="platforms-title">More platforms</h2>
            <p>Manage learning, campus operations, admissions and recruitment.</p>
          </div>
          <div className={styles.grid}>
            {platforms.map((product) => (
              <ProductCard key={product.slug} product={product} onEnquire={setEnquiry} />
            ))}
          </div>
        </section>

        <section className={styles.collection} aria-labelledby="client-sites-title">
          <div className={styles.sectionHeading}>
            <h2 id="client-sites-title">Live client websites</h2>
            <p>Explore how colleges present programmes, answer questions and accept applications online.</p>
          </div>
          <div className={styles.grid}>
            {clientSites.map((product) => (
              <ProductCard key={product.slug} product={product} onEnquire={setEnquiry} />
            ))}
          </div>
        </section>
      </div>

      {enquiry && <KzProductLeadModal productName={enquiry.name} onClose={() => setEnquiry(null)} />}
    </div>
  );
}
