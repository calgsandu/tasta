import type { Metadata } from "next";
import { NotFound } from "@/components/chrome/NotFound";
import { STRINGS } from "@/lib/strings";

export const metadata: Metadata = {
  title: STRINGS.en["notFound.title"],
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return <NotFound lang="en" />;
}
