import type { Metadata } from "next";
import { ConfirmButton } from "./confirm-button";

export const metadata: Metadata = { title: "Anmeldung bestätigen: Bautackt", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <main className="mx-auto max-w-md flex-1 px-6 py-20 text-center">
      <h1 className="text-3xl font-bold">Warteliste</h1>
      {token ? <ConfirmButton token={token} /> : <p className="mt-6 text-slate-600">Der Link ist unvollständig. Bitte öffne ihn direkt aus der E-Mail.</p>}
    </main>
  );
}
