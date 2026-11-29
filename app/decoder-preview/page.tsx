import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NameDecoderPreview } from "@/components/name-decoder-preview";

export const metadata: Metadata = {
  title: "Prévia do decodificador — Deivid Moura",
  robots: { index: false, follow: false },
};

export default function DecoderPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return <NameDecoderPreview />;
}
