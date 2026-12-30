import { layanan, situs } from "@/config/situs";
import { nomorWa, waSiap } from "@/lib/pesan";
import { semuaTanya } from "@/lib/tanya";

const usaha = `${situs.url}/#usaha`;

const data = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${situs.url}/#situs`, url: `${situs.url}/`, name: situs.nama, inLanguage: "id-ID", publisher: { "@id": usaha } },
    {
      "@type": "Organization",
      "@id": usaha,
      name: situs.nama,
      url: `${situs.url}/`,
      description: situs.deskripsi,
      ...(waSiap && { contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: `+${nomorWa}`, availableLanguage: "id" } }),
    },
    {
      "@type": "Service",
      name: "Jasa ketik online",
      serviceType: "Jasa ketik",
      areaServed: { "@type": "Country", name: "Indonesia" },
      provider: { "@id": usaha },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Layanan ketik",
        itemListElement: layanan.map((l) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: l.nama, description: l.ket },
          ...(l.harga && { priceSpecification: { "@type": "UnitPriceSpecification", price: l.harga, priceCurrency: "IDR", unitText: l.satuan } }),
        })),
      },
    },
    { "@type": "FAQPage", mainEntity: semuaTanya.map((q) => ({ "@type": "Question", name: q.t, acceptedAnswer: { "@type": "Answer", text: q.j } })) },
  ],
};

export function DataTerstruktur() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
