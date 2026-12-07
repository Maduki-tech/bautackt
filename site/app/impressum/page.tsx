import type { Metadata } from "next";
import { getLegalInfo } from "@/lib/legal";
import { PlainPage } from "../chrome";

export const metadata: Metadata = {
  title: "Impressum | Bautackt",
  description: "Angaben gemäß § 5 DDG und § 18 Abs. 2 MStV für Bautackt.",
  alternates: { canonical: "/impressum/" },
};

export default function Page() {
  const legal = getLegalInfo();

  return (
    <PlainPage title="Impressum">
      <div className="space-y-8 text-base leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-ink">Angaben gemäß § 5 DDG</h2>
          <p>
            {legal.name}
            <br />
            Bautackt (Einzelunternehmen)
            <br />
            {legal.street}
            <br />
            {legal.city}
            <br />
            {legal.country}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-ink">Kontakt</h2>
          <p>
            E-Mail:{" "}
            <a href={`mailto:${legal.email}`} className="text-ink underline underline-offset-2 hover:text-signal">
              {legal.email}
            </a>
            {legal.phone && (
              <>
                <br />
                Telefon: {legal.phone}
              </>
            )}
          </p>
        </section>

        {legal.vatId && (
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-ink">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
              <br />
              {legal.vatId}
            </p>
          </section>
        )}

        {legal.widId && (
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-ink">Wirtschafts-Identifikationsnummer</h2>
            <p>
              Wirtschafts-Identifikationsnummer gemäß § 139c Abgabenordnung:
              <br />
              {legal.widId}
            </p>
          </section>
        )}

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-ink">Redaktionell verantwortlich</h2>
          <p>
            Verantwortlich für journalistisch-redaktionelle Inhalte gemäß § 18 Abs. 2 MStV:
            <br />
            {legal.name}
            <br />
            {legal.street}
            <br />
            {legal.city}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-ink">Verbraucherstreitbeilegung</h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).
          </p>
        </section>
      </div>
    </PlainPage>
  );
}
