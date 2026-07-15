interface PageHeroProps {
  title: string;
  subtitle?: string;
  img: string;
}

export function PageHero({ title, subtitle, img }: PageHeroProps) {
  return (
    <section className="relative h-72 md:h-96 flex items-end overflow-hidden">
      <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410]/90 via-[#1C1410]/50 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 pb-12 w-full">
        {subtitle && (
          <p className="text-accent text-xs font-medium uppercase tracking-widest mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>{subtitle}</p>
        )}
        <h1
          className="text-white text-4xl md:text-5xl font-semibold leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h1>
      </div>
    </section>
  );
}
