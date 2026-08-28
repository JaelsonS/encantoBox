import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Occasions from "./components/Occasions";
import BoxBuilder from "./components/BoxBuilder";
import Corporate from "./components/Corporate";
import StoryAbout from "./components/StoryAbout";
import Coimbra from "./components/Coimbra";
import Testimonials from "./components/Testimonials";
import InstagramGrid from "./components/InstagramGrid";
import FinalCTA from "./components/FinalCTA";
import FAQ from "./components/FAQ";
import LegalPage, {
  legalDocFromHash,
  type LegalDoc,
} from "./components/LegalPage";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";

const SITE_URL = "https://encanto.box.pt";
const OG_IMAGE_PATH = "/og-image.jpg";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Encanto Box",
      description:
        "Boxes e presentes personalizados preparados com carinho em Coimbra.",
      inLanguage: "pt-PT",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": ["LocalBusiness", "Store"],
      "@id": `${SITE_URL}/#business`,
      name: "Encanto Box",
      description:
        "Boxes e presentes personalizados preparados com carinho em Coimbra. Crie a sua própria Encanto Box e transforme cada momento em uma memória especial.",
      url: SITE_URL,
      telephone: "+351924698163",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbra",
        addressRegion: "Centro",
        addressCountry: "PT",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.2033,
        longitude: -8.4103,
      },
      sameAs: ["https://www.instagram.com/encanto.box.pt/"],
      priceRange: "€€",
      image: `${SITE_URL}/og-image.jpg`,
      areaServed: {
        "@type": "City",
        name: "Coimbra",
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Encanto Box",
      url: SITE_URL,
      logo: `${SITE_URL}/images/brand/logo.png`,
      slogan: "Cada detalhe encanta.",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+351924698163",
        contactType: "customer service",
        availableLanguage: ["Portuguese"],
        areaServed: "PT",
      },
    },
  ],
};

function setMetaName(name: string, content: string) {
  let el = document.querySelector(
    `meta[name="${name}"]`
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

function setMetaProp(property: string, content: string) {
  let el = document.querySelector(
    `meta[property="${property}"]`
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.content = content;
}

function useLegalDoc(): LegalDoc | null {
  const [doc, setDoc] = useState<LegalDoc | null>(() =>
    legalDocFromHash(window.location.hash)
  );

  useEffect(() => {
    const sync = () => setDoc(legalDocFromHash(window.location.hash));
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return doc;
}

export default function App() {
  const legalDoc = useLegalDoc();

  useEffect(() => {
    const origin = window.location.origin;
    const ogImage = `${origin}${OG_IMAGE_PATH}`;

    if (!legalDoc) {
      document.title =
        "Encanto Box | Boxes e Presentes Personalizados em Coimbra";
    }
    document.documentElement.lang = "pt-PT";

    setMetaName(
      "description",
      "Boxes e presentes personalizados preparados com carinho em Coimbra. Crie a sua própria Encanto Box e transforme cada momento em uma memória especial."
    );
    setMetaName(
      "keywords",
      "boxes personalizadas Coimbra, cabazes presente Coimbra, presentes personalizados Coimbra, cestas de presente Coimbra, boxes de pequeno almoço Coimbra, presentes artesanais Coimbra, cabazes personalizados Portugal, presentes para aniversário Coimbra, presentes corporativos Coimbra"
    );
    setMetaName("robots", "index, follow");
    setMetaName("author", "Encanto Box");

    setMetaProp(
      "og:title",
      "Encanto Box | Boxes e Presentes Personalizados em Coimbra"
    );
    setMetaProp(
      "og:description",
      "Boxes e presentes personalizados preparados com carinho em Coimbra. Crie a sua Encanto Box."
    );
    setMetaProp("og:type", "website");
    setMetaProp("og:url", origin);
    setMetaProp("og:image", ogImage);
    setMetaProp("og:image:width", "1024");
    setMetaProp("og:image:height", "1024");
    setMetaProp("og:image:alt", "Logo Encanto Box — Cada detalhe encanta");
    setMetaProp("og:locale", "pt_PT");
    setMetaProp("og:site_name", "Encanto Box");

    setMetaName("twitter:card", "summary_large_image");
    setMetaName(
      "twitter:title",
      "Encanto Box | Presentes Personalizados em Coimbra"
    );
    setMetaName(
      "twitter:description",
      "Boxes artesanais preparadas com carinho. Crie a sua Encanto Box."
    );
    setMetaName("twitter:image", ogImage);

    const ldData = {
      ...JSON_LD,
      "@graph": JSON_LD["@graph"].map((node) => {
        if ("image" in node) {
          return { ...node, image: ogImage };
        }
        if ("logo" in node) {
          return { ...node, logo: `${origin}/images/brand/logo.png` };
        }
        return node;
      }),
    };

    let ld = document.querySelector(
      'script[data-ld="encanto"]'
    ) as HTMLScriptElement | null;
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.setAttribute("data-ld", "encanto");
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(ldData);
  }, [legalDoc]);

  return (
    <div className="min-h-full">
      <a
        href="#main-content"
        className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#6B8F71] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:w-auto focus:h-auto focus:m-0 focus:overflow-visible focus:clip-auto focus:whitespace-normal"
      >
        Saltar para o conteúdo principal
      </a>

      <Header />

      <main id="main-content">
        {legalDoc ? (
          <LegalPage doc={legalDoc} />
        ) : (
          <>
            <Hero />
            <About />
            <Products />
            <Occasions />
            <BoxBuilder />
            <Corporate />
            <StoryAbout />
            <Coimbra />
            <Testimonials />
            <InstagramGrid />
            <FinalCTA />
            <FAQ />
          </>
        )}
      </main>

      <Footer />
      <CookieConsent />
    </div>
  );
}
