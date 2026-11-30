import { KzBreadcrumb } from "@/components/kz/KzBreadcrumb";
import { KzFaqSection } from "@/components/kz/KzFaq";
import { KzProductStudio } from "@/components/kz/screens/KzProductStudio";
import { JsonLd } from "@/components/ui/JsonLd";
import { productStudioDescription } from "@/content/nav";
import { products } from "@/content/products";
import { pageMetadata, productCatalogSchema, webPageSchemaFor } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products | Chintan, Kenzed LMS, ERP & CRM | Kenzed Tech Lab",
  description: productStudioDescription,
  path: "/product-studio",
  keywords: [
    "college ERP software India",
    "learning management system for colleges",
    "voice assistant website for colleges Durgapur",
    "admissions CRM for colleges",
    "Chintan notes and team workspace",
  ],
});

export default function ProductStudioPage() {
  return (
    <>
      <JsonLd data={webPageSchemaFor("/product-studio")} />
      <KzBreadcrumb
        trail={[
          { name: "Home", path: "/" },
          { name: "Product Studio", path: "/product-studio" },
        ]}
      />
      {/* Each product is a real, reachable application; an ItemList of
          SoftwareApplication is how a search engine reads that. */}
      <JsonLd data={productCatalogSchema(products)} />
      <KzProductStudio />
      <KzFaqSection path="/product-studio" />
    </>
  );
}
