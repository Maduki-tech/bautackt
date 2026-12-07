import type { Metadata } from "next";
import { getLegalInfo } from "@/lib/legal";
import { PlainPage } from "../chrome";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | Bautackt",
  description: "Informationen zur Verarbeitung personenbezogener Daten auf bautackt.de.",
  alternates: { canonical: "/datenschutz/" },
};

export default function Page() {
  const legal = getLegalInfo();

  return (
    <PlainPage title="Datenschutzerklärung">
      <div className="space-y-8 text-base leading-relaxed">
        <p>
          Diese Datenschutzerklärung informiert dich darüber, welche personenbezogenen Daten wir beim Besuch von
          bautackt.de und bei der Anmeldung zur Warteliste verarbeiten.
        </p>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-ink">1. Verantwortlicher</h2>
          <p>
            Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO):
            <br />
            {legal.name}
            <br />
            Bautackt (Einzelunternehmen)
            <br />
            {legal.street}
            <br />
            {legal.city}
            <br />
            {legal.country}
            <br />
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

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">2. Hosting und Server-Logfiles</h2>
          <p>
            Wir hosten diese Website bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Beim Aufruf
            unserer Seiten verarbeitet Vercel technisch notwendige Verbindungsdaten (Server-Logfiles), darunter
            IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene URL, HTTP-Statuscode, Referrer sowie Browser- und
            Betriebssysteminformationen.
          </p>
          <p>
            Zweck der Verarbeitung ist die sichere und stabile Auslieferung der Website. Rechtsgrundlage ist Art. 6
            Abs. 1 lit. f DSGVO (berechtigtes Interesse am technischen Betrieb).
          </p>
          <p>
            Die Auslieferung erfolgt über Edge-Standorte (unter anderem Frankfurt am Main, Region fra1). Laut
            Auftragsverarbeitungsvertrag (DPA) findet die primäre Datenverarbeitung bei Vercel in den USA statt. Die
            Übermittlung in die USA stützt sich auf das EU-US Data Privacy Framework (DPF) sowie auf
            Standardvertragsklauseln (SCCs) der EU-Kommission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">3. Warteliste (Double-Opt-In)</h2>
          <p>
            Auf dieser Website kannst du dich für die Warteliste von Bautackt anmelden. Dabei verarbeiten wir deine
            E-Mail-Adresse (Pflichtangabe) sowie freiwillige Angaben zu Gewerk und Betriebsgröße, um dich über den
            Start von Bautackt und den Verlauf der Warteliste zu informieren.
          </p>
          <p>
            Rechtsgrundlage ist deine Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO. Du erteilst sie über die
            Einwilligungs-Checkbox im Formular und bestätigst deine Anmeldung anschließend im Double-Opt-In-Verfahren
            über den Link in der Bestätigungs-E-Mail. Erst nach dem Klick auf den Bestätigungsbutton wird deine
            Anmeldung aktiv.
          </p>
          <p>
            <strong className="font-bold text-ink">Speicherdauer und Widerruf.</strong> Unbestätigte Anmeldungen werden
            nach 14 Tagen ungültig und gelöscht. Bestätigte Anmeldungen speichern wir bis zur Benachrichtigung über den
            Start von Bautackt oder bis du deine Einwilligung widerrufst. Du kannst deine Einwilligung jederzeit
            formlos per E-Mail an{" "}
            <a href={`mailto:${legal.email}`} className="text-ink underline underline-offset-2 hover:text-signal">
              {legal.email}
            </a>{" "}
            widerrufen. Deine Daten werden dann unverzüglich aus der Warteliste gelöscht.
          </p>
          <p>Für Betrieb und Versand der Warteliste setzen wir folgende Auftragsverarbeiter ein:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-bold text-ink">Datenbank (Neon).</strong> Die Wartelistendaten speichern wir in
              einer PostgreSQL-Datenbank in Frankfurt am Main (AWS-Region eu-central-1), bereitgestellt von Neon, LLC
              (Databricks). Laut Neon-DPA können Support- oder Administrationszugriffe aus den USA erfolgen. Die
              Übermittlung stützt sich auf das EU-US Data Privacy Framework (Databricks / Neon, LLC) sowie auf
              Standardvertragsklauseln (SCCs).
            </li>
            <li>
              <strong className="font-bold text-ink">E-Mail-Versand (Resend).</strong> Bestätigungs- und
              Start-E-Mails versenden wir über Plus Five Five, Inc. (Resend), 2261 Market Street #5039, San Francisco,
              CA 94114, USA. Kundendaten speichert Resend in den USA. Grundlage der Verarbeitung sind das Resend-DPA,
              das EU-US Data Privacy Framework (DPF) und Standardvertragsklauseln (SCCs).
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">4. Kontaktaufnahme per E-Mail</h2>
          <p>
            Wenn du uns eine E-Mail an{" "}
            <a href={`mailto:${legal.email}`} className="text-ink underline underline-offset-2 hover:text-signal">
              {legal.email}
            </a>{" "}
            schickst, verarbeiten wir deine E-Mail-Adresse und den Inhalt deiner Nachricht, um dein Anliegen zu
            beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Anfrage) oder Art. 6 Abs. 1
            lit. f DSGVO (Bearbeitung allgemeiner Anfragen).
          </p>
          <p>
            Unser E-Mail-Postfach wird von Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Zypern
            (EU), bereitgestellt. Wir löschen Anfragen, sobald sie abschließend geklärt sind und keine gesetzlichen
            Aufbewahrungspflichten entgegenstehen.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">5. Cookies, Analyse, Schriftarten und Demo</h2>
          <p>
            Diese Website setzt keine Tracking-Cookies und verwendet keine Analyse- oder Werbedienste von Drittanbietern.
          </p>
          <p>
            Die eingesetzte Schriftart (Archivo) wird direkt von unserem eigenen Server ausgeliefert. Beim Aufruf der
            Website entsteht keine Verbindung zu Servern von Google.
          </p>
          <p>
            Die klickbare Demo unter /demo/ läuft lokal in deinem Browser. Eingaben in der Demo (Zeiten, Notizen,
            Unterschrift) werden nicht an unsere Server übertragen, solange du am Ende nicht aktiv das
            Wartelistenformular abschickst.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">6. Deine Rechte</h2>
          <p>Nach der DSGVO stehen dir folgende Rechte gegenüber dem Verantwortlichen zu:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
            <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
            <li>Löschung deiner Daten (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO)</li>
            <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
          </ul>
          <p>
            Außerdem hast du das Recht, dich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung deiner
            personenbezogenen Daten zu beschweren (Art. 77 DSGVO), insbesondere in dem Bundesland deines
            Aufenthaltsorts, deines Arbeitsplatzes oder am Sitz des Verantwortlichen.
          </p>
        </section>

        <p className="pt-2 text-sm text-soft">Stand: Dezember 2026</p>
      </div>
    </PlainPage>
  );
}
