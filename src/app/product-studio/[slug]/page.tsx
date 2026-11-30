import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import { KzBreadcrumb } from "@/components/kz/KzBreadcrumb";
import { KzProductEnquiry } from "@/components/kz/KzProductLeadModal";
import { KzProductGallery } from "@/components/kz/screens/KzProductGallery";
import { JsonLd } from "@/components/ui/JsonLd";
import { productDetails } from "@/content/product-details";
import { productBySlug, productPath, products } from "@/content/products";
import { asset } from "@/content/site";
import { pageMetadata, webPageSchema } from "@/lib/seo";
import styles from "@/components/kz/screens/KzProductDetail.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const product = productBySlug((await params).slug);
  if (!product) return {};

  return pageMetadata({
    title: `${product.name} | Features & Screenshots | Kenzed Tech Lab`,
    description: product.summary,
    path: productPath(product.slug),
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const product = productBySlug((await params).slug);
  if (!product) notFound();
  const details = productDetails[product.slug];
  const path = productPath(product.slug);

  return (
    <>
      <JsonLd data={webPageSchema({ title: product.name, description: product.summary, path, breadcrumb: true })} />
      <KzBreadcrumb trail={[
        { name: "Home", path: "/" },
        { name: "Product Studio", path: "/product-studio" },
        { name: product.name, path },
      ]} />

      <div className={styles.page} data-product={product.slug}>
        <div className="kz-wrap">
          <section className={styles.hero} aria-labelledby="product-title">
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{product.category}</p>
              <h1 id="product-title">{product.name}</h1>
              <p className={styles.tagline}>{product.tagline}</p>
              <p className={styles.overview}>{details.overview}</p>
              <p className={styles.audience}><strong>Designed for</strong> {details.audience}</p>
              <div className={styles.actions}>
                <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                  {product.visitLabel ?? "Visit live site"} <span aria-hidden="true">↗</span>
                </a>
                <KzProductEnquiry productName={product.name} className={styles.secondary} />
              </div>
            </div>

            <figure className={styles.heroPreview}>
              <figcaption><span aria-hidden="true" /> {product.displayUrl}</figcaption>
              <Image
                src={asset(product.shot)}
                alt={product.shotAlt}
                width={1280}
                height={800}
                sizes="(min-width: 1280px) 600px, (min-width: 850px) 50vw, 100vw"
                fetchPriority="high"
                loading="eager"
              />
            </figure>
          </section>

          <nav className={styles.jump} aria-label="On this product page">
            <a href="#screenshots">Screenshots</a>
            <a href="#features">Features</a>
            <a href="#workflows">Workflows</a>
          </nav>

          <section className={styles.section} id="screenshots" aria-labelledby="screenshots-title">
            <div className={styles.sectionHeading}>
              <h2 id="screenshots-title">Screenshots</h2>
              <p>Select any image to see the interface in more detail.</p>
            </div>
            <KzProductGallery screenshots={details.screenshots} />
          </section>

          <section className={styles.section} id="features" aria-labelledby="features-title">
            <div className={styles.sectionHeading}>
              <h2 id="features-title">What it does</h2>
            </div>
            <ul className={styles.featureGrid}>
              {product.features.map(feature => (
                <li key={feature.name}>
                  <h3>{feature.name}</h3>
                  <p>{feature.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} id="workflows" aria-labelledby="workflows-title">
            <div className={styles.sectionHeading}>
              <h2 id="workflows-title">How teams use it</h2>
            </div>
            <ol className={styles.workflowGrid}>
              {details.workflows.map(workflow => (
                <li key={workflow.name}>
                  <h3>{workflow.name}</h3>
                  <p>{workflow.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          {details.resources && (
            <div className={styles.resources}>
              {details.resources.map(resource => (
                <a key={resource.href} href={resource.href} className={styles.secondary} target="_blank" rel="noopener noreferrer">
                  {resource.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}

          <nav className={styles.more} aria-label="Explore other products">
            <Link href="/product-studio/" className={styles.secondary}>← All products</Link>
            <ul>
              {products.filter(item => item.slug !== product.slug).map(item => (
                <li key={item.slug}><Link href={productPath(item.slug)}>{item.shortName ?? item.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
