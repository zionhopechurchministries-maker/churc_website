import { galleryFolders, GalleryFolderKey } from "./galleryConfig";

interface GalleryOverviewProps {
  onOpenFolder: (folder: GalleryFolderKey) => void;
}

export default function GalleryOverview({ onOpenFolder }: GalleryOverviewProps) {
  return (
    <>
      <section className="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <img src="/images/gallery-5.jpg" alt="Gallery" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410]/95 via-[#1C1410]/70 to-transparent" />

        <p className="absolute left-8 top-6 md:left-12 md:top-8 text-accent text-sm md:text-base font-medium uppercase tracking-widest" style={{ fontFamily: "'Outfit', sans-serif" }}>
          GALLERY
        </p>

        <div className="relative max-w-7xl mx-auto px-6 pb-12 w-full text-center">
          <h1
            className="text-white text-5xl md:text-7xl lg:text-[6.5rem] font-semibold leading-tight translate-y-1"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Life at Zion Hope Church ministries Trust
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {galleryFolders.map((folder) => (
            <button
              key={folder.key}
              type="button"
              onClick={() => onOpenFolder(folder.key)}
              className="group text-left overflow-hidden rounded-sm border border-border bg-card transition hover:border-accent/40 hover:shadow-lg"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={folder.cover}
                  alt={folder.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>{folder.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2" style={{ fontFamily: "'Outfit', sans-serif" }}>{folder.subtitle}</p>
                  </div>
                  <span className="text-accent">
                    ➔
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
