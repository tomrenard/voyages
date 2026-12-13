import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Coffee, ShoppingBag, Landmark, Plane } from "lucide-react";
import { Metadata } from "next";
import weekendImg from "@/public/images/weekend.jpg";

export const metadata: Metadata = {
  title: "Week-ends et courts séjours",
  description:
    "Idées de week-ends en Europe et en France. Week-ends en ville, escapades en amoureux et découvertes culturelles.",
  alternates: { canonical: "/nos-voyages/week-end" },
};

export default function Weekend() {
  return (
    <div className="flex min-h-screen flex-col">
      <PageHeader
        title="Escapades d’un week-end"
        subtitle="Évadez-vous le temps de quelques jours"
        backgroundImage={weekendImg}
      />

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-primary mb-6 font-serif text-3xl font-bold">
            Week-ends en ville et courts séjours
          </h2>
          <p className="text-lg leading-relaxed text-gray-600">
            Londres, Rome, Barcelone, Prague… Les grandes villes d’Europe sont à
            quelques heures de chez vous, le temps d’un week-end.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Landmark,
              title: "Culture",
              text: "Musées, monuments et histoire.",
            },
            {
              icon: ShoppingBag,
              title: "Shopping",
              text: "Les meilleures adresses mode.",
            },
            {
              icon: Coffee,
              title: "Gastronomie",
              text: "Restaurants et saveurs locales.",
            },
            { icon: Plane, title: "Proximité", text: "À moins de 2 h de vol." },
          ].map((item, idx) => (
            <div key={idx} className="group">
              <div className="group-hover:bg-primary mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-600 transition-colors group-hover:text-white">
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-2 font-serif text-lg font-bold">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white"
          >
            <Link href="/contact">Organiser mon week-end</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
