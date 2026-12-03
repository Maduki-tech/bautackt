import Link from "next/link";

// TODO before go-live: replace with real legal text (required in Germany).
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl flex-1 px-6 py-20">
      <h1 className="text-3xl font-bold">Datenschutzerklärung</h1>
      <p className="mt-6 text-slate-600">Folgt in Kürze.</p>
      <Link href="/" className="mt-10 inline-block text-orange-600">← Zurück</Link>
    </main>
  );
}
