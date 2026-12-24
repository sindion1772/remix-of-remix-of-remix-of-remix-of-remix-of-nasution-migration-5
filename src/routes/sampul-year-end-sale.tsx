import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";

import coverFull from "@/assets/local/sampul/year-end-sale-1008x1792.jpg";
import cover from "@/assets/local/sampul/year-end-sale.webp";
import { Button } from "@/components/ui/button";

const TITLE = "Sampul Reels Year End Sale — Nasution Boy";

export const Route = createFileRoute("/sampul-year-end-sale")({
  head: () => ({
    meta: [{ title: TITLE }, { name: "robots", content: "noindex" }],
  }),
  component: CoverPage,
});

function CoverPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-ink text-ink-foreground">
      <a href="#konten-utama" className="creator-skip-link">Lompat ke konten utama</a>
      <header className="border-b border-ink-foreground/15">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-2.5 text-xs">
          <Button asChild variant="heroOutline" size="sm"><Link to="/"><ArrowLeft /> Kembali</Link></Button>
          <p className="text-bronze-soft">Sampul Reels · 9:16</p>
        </div>
      </header>
      <main id="konten-utama" tabIndex={-1} className="mx-auto w-full max-w-sm flex-1 px-4 py-8 text-center">
        <h1 className="font-display text-3xl">Year End Sale</h1>
        <p className="mt-2 text-sm opacity-75">Sampul Reels · Discount 60–70%</p>
        <img src={cover} alt="Sampul Reels: Nasution Boy memilih kaus hitam di toko, dengan tulisan Year End Sale dan Discount 60–70% di tengah" width={720} height={1280} decoding="async" className="mt-6 h-auto w-full rounded-2xl" />
        <Button asChild variant="secondary" size="lg" className="mt-6">
          <a href={coverFull} download="sampul-year-end-sale.jpg"><Download /> Unduh sampul</a>
        </Button>
      </main>
    </div>
  );
}
