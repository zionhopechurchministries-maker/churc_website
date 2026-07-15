import { PageHero } from "../../app/components/PageHero";

export default function YouthMinistry() {
  return (
    <>
      <PageHero title="Youth Ministry" subtitle="Every Saturday · 4:00 PM" img="/images/gallery-4.jpg" />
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
