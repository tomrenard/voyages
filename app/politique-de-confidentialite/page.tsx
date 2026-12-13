import { Metadata } from "next";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et de protection des données personnelles du site Rêves de Voyages, conformément au RGPD.",
  alternates: { canonical: "/politique-de-confidentialite" },
};

export default function PolitiqueDeConfidentialite() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h1 className="mb-12 text-center font-serif text-4xl font-bold text-gray-900">
          Politique de confidentialité
        </h1>

        <div className="space-y-10 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm md:p-12">
          <section>
            <h2 className="text-primary mb-4 font-serif text-2xl font-bold">
              Responsable du traitement
            </h2>
            <div className="space-y-2 leading-relaxed text-gray-600">
              <p>
                Le responsable du traitement des données collectées sur le site{" "}
                <a
                  href={siteUrl}
                  className="text-primary underline underline-offset-4"
                >
                  {siteUrl}
                </a>{" "}
                est Rêves de Voyages (EURL {siteConfig.legalName}),{" "}
                {siteConfig.legal.address}, {siteConfig.legal.postalCode}{" "}
                {siteConfig.legal.city}.
              </p>
              <p>
                Pour toute question relative à vos données, vous pouvez nous
                contacter à l’adresse{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-primary wrap-anywhere hover:underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-primary mb-4 font-serif text-2xl font-bold">
              Données collectées et finalités
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-xl font-bold text-gray-800">
                  Formulaires de contact et de devis
                </h3>
                <p className="leading-relaxed text-gray-600">
                  Lorsque vous utilisez nos formulaires de contact ou de devis,
                  nous collectons votre nom, votre prénom, votre adresse e-mail,
                  votre numéro de téléphone (facultatif), votre code postal
                  (facultatif) et le contenu de votre message. Le formulaire de
                  devis recueille en outre les éléments de votre projet :
                  destination, type de voyage, période et durée envisagées,
                  nombre de voyageurs et budget indicatif. Le code postal nous
                  sert uniquement à situer votre demande, notamment pour vous
                  proposer un rendez-vous à domicile. Ces données sont traitées
                  dans le seul but de répondre à votre demande et de préparer
                  votre projet de voyage. La base légale de ce traitement est
                  votre consentement ainsi que les mesures précontractuelles
                  prises à votre demande.
                </p>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold text-gray-800">
                  Mesure d’audience
                </h3>
                <p className="leading-relaxed text-gray-600">
                  Nous utilisons une solution de mesure d’audience respectueuse
                  de la vie privée (Vercel Analytics), qui ne dépose pas de
                  cookie d’identification et ne collecte pas de données
                  personnelles directement identifiantes.
                </p>
                <p className="mt-2 leading-relaxed text-gray-600">
                  Nous mesurons aussi les performances techniques du site (temps
                  de chargement, réactivité des pages) avec Vercel Speed
                  Insights. Cet outil ne dépose pas de cookie et ne collecte pas
                  de données personnelles directement identifiantes.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-primary mb-4 font-serif text-2xl font-bold">
              Destinataires et sous-traitants
            </h2>
            <div className="space-y-2 leading-relaxed text-gray-600">
              <p>
                Vos données ne sont jamais vendues ni cédées à des tiers à des
                fins commerciales. Elles sont uniquement accessibles à l’agence
                Rêves de Voyages et, le cas échéant, à nos prestataires
                techniques agissant en qualité de sous-traitants :
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 pl-4">
                <li>
                  <strong>Vercel Inc.</strong> : hébergement du site ;
                </li>
                <li>
                  <strong>Resend</strong> : acheminement des messages envoyés
                  via les formulaires du site.
                </li>
              </ul>
              <p className="mt-2">
                Ces deux prestataires sont établis aux États-Unis :
                l’hébergement du site et l’acheminement de vos messages
                impliquent donc un transfert de vos données hors de l’Union
                européenne. Ces transferts sont encadrés par les clauses
                contractuelles types de la Commission européenne et, le cas
                échéant, par la certification de ces prestataires au cadre de
                protection des données UE-États-Unis (Data Privacy Framework).
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-primary mb-4 font-serif text-2xl font-bold">
              Durée de conservation
            </h2>
            <div className="leading-relaxed text-gray-600">
              <p>
                Les données issues des formulaires du site sont conservées
                pendant la durée nécessaire au traitement de votre demande, puis
                archivées ou supprimées dans un délai maximum de trois ans à
                compter de notre dernier échange.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-primary mb-4 font-serif text-2xl font-bold">
              Vos droits
            </h2>
            <div className="space-y-2 leading-relaxed text-gray-600">
              <p>
                Conformément au Règlement général sur la protection des données
                (RGPD) et à la loi « Informatique et Libertés », vous disposez
                d’un droit d’accès, de rectification, d’effacement, de
                limitation et d’opposition au traitement de vos données, ainsi
                que d’un droit à la portabilité.
              </p>
              <p>
                Vous pouvez exercer ces droits en nous écrivant à{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-primary wrap-anywhere hover:underline"
                >
                  {siteConfig.email}
                </a>
                . Vous disposez également du droit d’introduire une réclamation
                auprès de la CNIL (
                <a
                  href="https://www.cnil.fr"
                  className="text-primary underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.cnil.fr
                </a>
                ).
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
