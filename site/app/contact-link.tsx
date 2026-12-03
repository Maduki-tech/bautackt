import { CONTACT_EMAIL } from "@/lib/config";

export function ContactLink({ className = "", label = "Frage stellen: " }: { className?: string; label?: string }) {
  return (
    <a href={`mailto:${CONTACT_EMAIL}?subject=Frage%20zu%20Bautackt`} className={className}>
      {label}{CONTACT_EMAIL}
    </a>
  );
}
