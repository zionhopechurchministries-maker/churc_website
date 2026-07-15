import { useState } from "react";
import { X, ChevronRight } from "lucide-react";
import { PageHero } from "../../app/components/PageHero";

type Page = "home" | "about" | "ministries" | "gallery" | "christmas-event" | "new-here" | "giving" | "contact";

export default function ChristmasEvents({ navigate }: { navigate: (p: Page) => void }) {
  const photos = Array.from({ length: 8 }, (_, index) => `/images/gallery-${index + 1}.jpg`);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <PageHero title="Christmas Event" subtitle="Christmas Celebration 2025" img="/images/gallery-1.jpg" />
      <section className="max-w-7xl mx-auto px-6 py-20">
        <button
          type="button"
          onClick={() => navigate("gallery")}
          className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 mb-8"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          <ChevronRight className="rotate-180" size={18} /> Back to gallery
        </button>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {photos.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelectedImage(src)}
              className="overflow-hidden rounded-sm bg-background focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              <img
                src={src}
                alt="Christmas gallery image"
                className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
              />
            </button>
          ))}
        </div>

        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative w-full max-w-6xl overflow-hidden rounded-lg bg-[#111] shadow-2xl transform transition-all duration-300 opacity-100 scale-100"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-black"
              >
                <X size={20} />
              </button>
              <img
                src={selectedImage}
                alt="Selected gallery image"
                className="w-full max-h-[80vh] object-contain"
              />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
