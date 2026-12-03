import type { Metadata } from "next";
import { ConfirmButton } from "./confirm-button";
import { PlainPage } from "../chrome";

export const metadata: Metadata = { title: "Anmeldung bestätigen: Bautackt", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <PlainPage title="Warteliste">
      {token ? <ConfirmButton token={token} /> : <p>Der Link ist unvollständig. Bitte öffne ihn direkt aus der E-Mail.</p>}
    </PlainPage>
  );
}
