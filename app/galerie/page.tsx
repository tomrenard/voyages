import { PageHeader } from "@/components/page-header";
import Image from "next/image";
import { Metadata } from "next";
import galerieMachu from "@/public/images/galerie-machu.jpg";
import galerieSafari from "@/public/images/galerie-safari.jpg";
import gallery1 from "@/public/images/gallery-1.jpg";
import gallery2 from "@/public/images/gallery-2.jpg";
import gallery3 from "@/public/images/gallery-3.jpg";
import gallery4 from "@/public/images/gallery-4.jpg";
import heroNew from "@/public/images/hero-new.jpg";

export const metadata: Metadata = {
  title: "Galerie photos",
  description:
    "Plages, montagnes, villes et grands sites : une galerie d’inspirations pour imaginer votre prochain voyage sur mesure.",
  alternates: { canonical: "/galerie" },
};

export default function Galerie() {
  const images = [
    {
      src: gallery1,
      alt: "Plage aux eaux turquoise au coucher du soleil, sur la côte nord d’Oahu, à Hawaï",
    },
    {
      src: gallery2,
      alt: "Le lac Moraine au lever du soleil, dans les Rocheuses canadiennes",
    },
    {
      src: gallery3,
      alt: "Vue aérienne du front de mer de Dubaï et du Burj Al Arab",
    },
    {
      src: gallery4,
      alt: "Vue aérienne de bateaux sur le lagon turquoise des îles Perhentian, en Malaisie",
    },
    {
      src: galerieSafari,
      alt: "Éléphants dans la savane du Serengeti, en Tanzanie",
    },
    {
      src: galerieMachu,
      alt: "Le site inca du Machu Picchu perché dans les Andes",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <PageHeader
        title="Galerie photos"
        subtitle="Des images du monde entier, pour vous donner des idées"
        backgroundImage={heroNew}
      />

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {images.map(({ src, alt }) => (
            <div
              key={src.src}
              className="group relative h-80 overflow-hidden rounded-xl shadow-md transition-all duration-300 hover:shadow-xl"
            >
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
