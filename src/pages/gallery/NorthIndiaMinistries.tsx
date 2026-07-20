import { PageHero } from "../../app/components/PageHero";
import { ChevronRight } from "lucide-react";

type Page =
  | "home"
  | "about"
  | "ministries"
  | "gallery"
  | "christmas-event"
  | "new-here"
  | "giving"
  | "contact";

export default function NorthIndiaMinistries({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <>
      <PageHero title="North India Ministries" subtitle="Year-round missions" img="/images/gallery-2.jpg" />
      <section className="max-w-7xl mx-auto px-6">
        <button
          type="button"
          onClick={() => navigate("gallery")}
          className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 mb-8"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          <ChevronRight className="rotate-180" size={18} /> Back to gallery
        </button>
      </section>
      <section className="min-h-[60vh] flex items-center justify-center px-6 py-20">
        <div className="text-center rounded-xl border border-dashed border-border bg-card/80 px-8 py-16">
          <p className="text-5xl">📷</p>
          <h2 className="mt-6 text-3xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
            No images available yet
          </h2>
          <p className="mt-3 text-muted-foreground" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Images will be added soon.
          </p>
        </div>
      </section>
    </>
  );
}
