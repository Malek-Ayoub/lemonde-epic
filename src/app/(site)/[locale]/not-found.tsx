import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { defaultLocale } from "@/content/i18n/config";
import { homePath } from "@/lib/paths";

// Localized not-found boundary. Kept bilingual since it renders without
// access to the active locale param.
export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-serif text-4xl">404</h1>
      <p className="mt-3 text-muted">
        This page could not be found. · تعذّر العثور على هذه الصفحة.
      </p>
      <Link
        href={homePath(defaultLocale)}
        className="mt-6 inline-block underline underline-offset-4"
      >
        Home · الرئيسية
      </Link>
    </Container>
  );
}
