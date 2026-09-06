import { notFound } from "next/navigation";

/** Unmatched paths under this locale get that locale's not-found page. */
export default function CatchAll() {
  notFound();
}
