import { useState } from "react";
import {
  MapPin, Clock, Phone, Mail, Menu, X, ChevronRight,
  Heart, BookOpen, Users, Sun, Globe, Building2,
  Youtube, Facebook, Instagram, Star, Send, CreditCard,
  Landmark, Smartphone, HandHeart, Baby, Shield, Music,
  ArrowRight, Cross
} from "lucide-react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import GalleryOverview from "../pages/gallery/GalleryOverview";
import FastingPrayer from "../pages/gallery/FastingPrayer";
import MonthlyPrayer from "../pages/gallery/MonthlyPrayer";
import NorthIndiaMinistries from "../pages/gallery/NorthIndiaMinistries";
import ChurchPlanting from "../pages/gallery/ChurchPlanting";
import YouthMinistry from "../pages/gallery/YouthMinistry";
import SundayService from "../pages/gallery/SundayService";
import ChristmasEvents from "../pages/gallery/ChristmasEvents";
import type { GalleryFolderKey } from "../pages/gallery/galleryConfig";

type Page =
  | "home"
  | "about"
  | "ministries"
  | "gallery"
  | "fasting-prayer"
  | "monthly-prayer"
  | "north-india-ministries"
  | "church-planting"
  | "youth-ministry"
  | "sunday-service"
  | "christmas-event"
  | "new-here"
  | "giving"
  | "contact";

const PHOTOS = {
  hero: "/images/header.jpg",
  congregation: "https://images.unsplash.com/photo-1770810417173-7d1b17035b85?w=1200&h=800&fit=crop&auto=format",
  service: "https://images.unsplash.com/photo-1777497478187-52e38a650caa?w=1200&h=800&fit=crop&auto=format",
  cathedral: "https://images.unsplash.com/photo-1769133012763-b5c522bb30d4?w=1200&h=800&fit=crop&auto=format",
  community: "https://images.unsplash.com/photo-1609234656388-0ff363383899?w=1200&h=800&fit=crop&auto=format",
  prayer: "https://images.unsplash.com/photo-1526746323784-6bc814d79273?w=1200&h=800&fit=crop&auto=format",
  worship: "https://images.unsplash.com/photo-1647476427592-c78c1e363683?w=1200&h=800&fit=crop&auto=format",
  chairs: "https://images.unsplash.com/photo-1763219804448-84ad92cadb5d?w=1200&h=800&fit=crop&auto=format",
};

const navLinks: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "About", page: "about" },
  { label: "Ministries", page: "ministries" },
  { label: "Gallery", page: "gallery" },
  { label: "New Here", page: "new-here" },
  { label: "Giving", page: "giving" },
  { label: "Contact", page: "contact" },
];

function Header({ current, navigate }: { current: Page; navigate: (p: Page) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[#1C1410]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-sm bg-accent flex items-center justify-center">
            <Cross size={14} className="text-white" />
          </div>
          <span
            className="text-white font-semibold tracking-wide text-sm"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Zion Hope Church ministries Trust
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => navigate(page)}
              className={`px-3.5 py-1.5 text-sm rounded transition-colors ${
                current === page
                  ? "text-accent font-medium"
                  : "text-white/70 hover:text-white"
              }`}
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate("gallery")}
            className="px-3.5 py-1.5 text-sm rounded text-white/70 hover:text-white"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Gallery
          </button>

          <button
            onClick={() => navigate("new-here")}
            className="items-center gap-2 bg-accent text-white text-sm px-4 py-2 rounded transition-all hover:bg-accent/90 active:scale-95 flex"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Plan Your Visit
          </button>
        </div>

        <button
          className="md:hidden text-white p-1"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#1C1410] border-t border-white/10 px-6 py-4 flex flex-col gap-1">
          {navLinks.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => { navigate(page); setOpen(false); }}
              className={`text-left px-3 py-2.5 text-sm rounded transition-colors ${
                current === page ? "text-accent font-medium" : "text-white/70"
              }`}
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => { navigate("new-here"); setOpen(false); }}
            className="mt-2 bg-accent text-white text-sm px-4 py-2.5 rounded text-left"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Plan Your Visit
          </button>
        </div>
      )}
    </header>
  );
}

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <footer className="bg-[#1C1410] text-white/70">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-sm bg-accent flex items-center justify-center">
              <Cross size={14} className="text-white" />
            </div>
            <span
              className="text-white font-semibold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Zion Hope Church ministries Trust
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-6 max-w-xs">
            A community rooted in faith, love, and the living Word of God. All are welcome here.
          </p>
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <Facebook size={15} />
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <Youtube size={15} />
            </a>
            <a
              href="https://www.instagram.com/deeper_life_bible_church_india?igsh=dDYyMDM5MnNhdGs3"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <Instagram size={15} />
            </a>
          </div>
        </div>

        <div>
          <p className="text-white text-xs font-medium uppercase tracking-widest mb-4">Quick Links</p>
          <div className="flex flex-col gap-2">
            {navLinks.map(({ label, page }) => (
              <button
                key={page}
                onClick={() => navigate(page)}
                className="text-left text-sm hover:text-accent transition-colors"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-white text-xs font-medium uppercase tracking-widest mb-4">Service Times</p>
          <div className="flex flex-col gap-2 text-sm">
            <p>Perungudi — Sunday Service 7:00 AM to 9:00 AM</p>
            <p>Seearam — Sunday Scripture 9:00 AM to 9:30 AM</p>
            <p>Seearam — Sunday Service 9:30 AM to 11:30 AM</p>
          </div>
          <div className="mt-6 text-sm">
            <p className="flex items-center gap-2 mb-1"><MapPin size={13} /> No 44 Seearam 3rd street, Thoraipakkam, Chennai 600097</p>
            <p className="flex items-center gap-2"><Phone size={13} /> +91 9884585263 / +91 9551946942</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© 2024 Zion Hope Church ministries Trust. All rights reserved.</p>
          <p>Built with faith &amp; purpose.</p>
        </div>
      </div>
    </footer>
  );
}

function PageHero({ title, subtitle, img }: { title: string; subtitle?: string; img: string }) {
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

/* ─── HOME PAGE ─────────────────────────────────────────────── */
function HomePage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <img
          src={PHOTOS.hero}
          alt="Congregation in worship"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1410]/90 via-[#1C1410]/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-10 items-center w-full">
          <div>
            <p
              className="text-accent text-xs font-medium uppercase tracking-widest mb-5"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Welcome to Zion Hope Church ministries Trust
            </p>
            <h1
              className="text-white text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              A Place to<br />
              <em className="text-accent not-italic">Belong,</em><br />
              Grow &amp; Thrive
            </h1>
            <p
              className="text-white/70 text-lg leading-relaxed mb-8 max-w-md"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Every Sunday we gather — to worship, to hear the Word, and to do life together. You are not just a visitor here. You are family.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                className="flex items-center gap-2 bg-accent text-white px-6 py-3 text-sm font-medium rounded transition-all hover:bg-accent/90 active:scale-95"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <Youtube size={16} /> Watch Online
              </button>
              <button
                onClick={() => navigate("new-here")}
                className="flex items-center gap-2 bg-white/10 backdrop-blur text-white border border-white/20 px-6 py-3 text-sm font-medium rounded hover:bg-white/20 transition-all"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Join Us This Sunday <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Address & Service Times Bar */}
      <section className="bg-primary">
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-primary-foreground">
          {[
            { icon: MapPin, label: "Location", value: "No 44 Seearam 3rd street, Thoraipakkam, Chennai 600097" },
            { icon: Clock, label: "Perungudi Service", value: "Sunday 7:00 AM – 9:00 AM" },
            { icon: Clock, label: "Seearam Scripture", value: "Sunday 9:00 AM – 9:30 AM" },
            { icon: Clock, label: "Seearam Service", value: "Sunday 9:30 AM – 11:30 AM" },
            { icon: Phone, label: "Call Us", value: "+91 9884585263 / +91 9551946942" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon size={18} className="text-accent shrink-0" />
              <div>
                <p className="text-xs text-primary-foreground/60 uppercase tracking-wider" style={{ fontFamily: "'Outfit', sans-serif" }}>{label}</p>
                <p className="text-sm font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome Intro */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-accent text-xs font-medium uppercase tracking-widest mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>A Word from Our Pastor</p>
          <h2
            className="text-4xl font-semibold text-foreground mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            You are seen, known, and deeply loved.
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Wherever you are on your journey — whether you're rediscovering faith or taking your very first step — Zion Hope Church ministries Trust exists to walk alongside you. We believe the Church is not a building; it is a people.
          </p>
          <p className="text-muted-foreground text-base leading-relaxed mb-8" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Come as you are. You will find open arms, genuine community, and a message that changes lives.
          </p>
          <div className="flex items-center gap-4">
            <img
              src="/images/PASTOR.jpg"
              alt="Rev. JOHN DONALD"
              className="w-14 h-14 rounded-full object-cover border-2 border-accent"
            />
            <div>
              <p className="font-semibold text-foreground text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>Rev. JOHN DONALD</p>
              <p className="text-xs text-muted-foreground" style={{ fontFamily: "'Outfit', sans-serif" }}>Senior Pastor, Zion Hope Church ministries Trust</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <img
            src={PHOTOS.congregation}
            alt="Our congregation"
            className="rounded-sm w-full h-80 object-cover"
          />
          <div className="absolute -bottom-5 -left-5 bg-card border border-border p-4 rounded-sm shadow-lg max-w-[200px]">
            <p className="text-3xl font-bold text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>25+</p>
            <p className="text-xs text-muted-foreground mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>Years of faithful ministry</p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-secondary">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-accent text-xs font-medium uppercase tracking-widest mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>Our Purpose</p>
            <h2 className="text-4xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>Vision &amp; Mission</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                tag: "Vision",
                title: "A city transformed by the love of Christ.",
                body: "We envision a generation of believers who love God fully, serve their community sacrificially, and carry the gospel to the ends of the earth — beginning right here in our city.",
                icon: Star,
              },
              {
                tag: "Mission",
                title: "To make disciples who make disciples.",
                body: "Our mission is to reach every person with the transforming message of Jesus Christ — through worship, discipleship, fellowship, ministry, and evangelism in Chennai and beyond.",
                icon: Globe,
              },
            ].map(({ tag, title, body, icon: Icon }) => (
              <div key={tag} className="bg-card border border-border p-8 rounded-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center mb-5">
                  <Icon size={20} className="text-primary" />
                </div>
                <p className="text-accent text-xs font-medium uppercase tracking-widest mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>{tag}</p>
                <h3 className="text-xl font-semibold text-foreground mb-3 leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden">
        <img src={PHOTOS.worship} alt="Worship" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center text-primary-foreground">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Join Us This Sunday
          </h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8 text-base leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Whether it's your first time or you've been with us for years — there's a seat for you. Sunday services begin with Perungudi at 7:00 AM, Seearam scripture at 9:00 AM, and Seearam service at 9:30 AM.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => navigate("new-here")}
              className="bg-accent text-white px-8 py-3 text-sm font-medium rounded hover:bg-accent/90 transition-all"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Plan Your Visit
            </button>
            <button
              onClick={() => navigate("contact")}
              className="bg-white/10 text-white border border-white/30 px-8 py-3 text-sm font-medium rounded hover:bg-white/20 transition-all"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── ABOUT PAGE ─────────────────────────────────────────────── */
function AboutPage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <>
      <PageHero title="Our Story & Leadership" subtitle="Who we are" img={PHOTOS.cathedral} />

      {/* Story */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-accent text-xs font-medium uppercase tracking-widest mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Our Story</p>
            <h2 className="text-4xl font-semibold text-foreground mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              From a small prayer meeting to a city-wide family.
            </h2>
            <div className="space-y-4 text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>
              <p>Zion Hope Church ministries Trust began in 1999 with eleven believers gathering in a modest living room in Mylapore, Chennai. Their only resources: an open Bible, willing hearts, and a conviction that the city needed a church that truly loved its people.</p>
              <p>In 2003, the congregation grew beyond the walls of that room and moved into a rented hall in T. Nagar. Those years were formative — marked by fervent prayer nights, street evangelism, and community feeding programs that built deep roots into the fabric of the neighbourhood.</p>
              <p>By 2010, the church had planted three daughter congregations across South Chennai and launched a North India Missions arm reaching unreached villages in Bihar and Jharkhand.</p>
              <p>Today, Zion Hope Church ministries Trust is a multigenerational family of over 800 members spanning Chennai and partner churches across India, united by one gospel and one mission.</p>
            </div>
          </div>
          {/* Timeline */}
          <div className="space-y-0">
            {[
              { year: "1999", event: "Founded as a home prayer group of 11 believers in Mylapore." },
              { year: "2003", event: "First public gathering hall in T. Nagar; formalised as Zion Hope Church ministries Trust." },
              { year: "2007", event: "Youth ministry launched; first missions trip to North India." },
              { year: "2010", event: "Three daughter churches planted across South Chennai." },
              { year: "2015", event: "New sanctuary building inaugurated with a capacity of 500." },
              { year: "2020", event: "Online ministry launched, reaching thousands during the pandemic." },
              { year: "2024", event: "800+ members; active presence in 12 villages across Bihar & Jharkhand." },
            ].map(({ year, event }, i) => (
              <div key={year} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full mt-1 shrink-0 ${i === 0 ? "bg-accent" : "bg-primary/30"}`} />
                  {i < 6 && <div className="w-px flex-1 bg-border mt-1" />}
                </div>
                <div className="pb-6">
                  <p className="text-accent font-semibold text-sm mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{year}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>{event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-secondary">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-accent text-xs font-medium uppercase tracking-widest mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>The Team</p>
            <h2 className="text-4xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>Our Pastoral Leadership</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Rev. JOHN DONALD", role: "Senior Pastor", bio: "John has shepherded Zion Hope Church ministries Trust with compassion and wisdom. He leads the church with a vision for community, worship, and discipleship.", img: "/images/PASTOR.jpg" },
              { name: "Pastor Priya Samuel", role: "Associate Pastor & Women's Ministry", bio: "Priya oversees pastoral care and the thriving women's ministry, championing spaces where every woman finds identity, dignity, and purpose in Christ.", img: PHOTOS.service },
              { name: "Dn. Thomas Raj", role: "Head Deacon & Outreach Director", bio: "Thomas coordinates the North India Missions program and all community outreach. His strategic mind and compassionate heart move the church outward.", img: PHOTOS.community },
              { name: "Joshua Emmanuel", role: "Youth Pastor", bio: "A graduate of Southern Asia Bible College, Joshua leads a vibrant youth ministry of over 120 young people through discipleship, mentoring, and worship.", img: PHOTOS.congregation },
              { name: "Sister Esther Paul", role: "Children's Ministry Director", bio: "Esther has built one of the most joyful children's programmes in the city — safe, nurturing, and deeply Christ-centred for ages 2 to 12.", img: PHOTOS.chairs },
              { name: "Dn. Philip George", role: "Worship Leader", bio: "Philip leads the worship team with excellence and humility, curating a sound that is both scripturally grounded and culturally resonant.", img: PHOTOS.worship },
            ].map(({ name, role, bio, img }) => (
              <div key={name} className="bg-card border border-border rounded-sm overflow-hidden hover:shadow-md transition-shadow group">
                <div className="h-56 overflow-hidden">
                  <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <p className="font-semibold text-foreground text-base" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</p>
                  <p className="text-accent text-xs font-medium uppercase tracking-wider mt-0.5 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>{role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>{bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-primary-foreground">
            <h2 className="text-3xl font-semibold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Ready to become part of the family?</h2>
            <p className="text-primary-foreground/70 text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>We'd love to introduce ourselves. Come on Sunday — or reach out anytime.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button onClick={() => navigate("new-here")} className="bg-accent text-white px-6 py-3 text-sm font-medium rounded hover:bg-accent/90 transition-all" style={{ fontFamily: "'Outfit', sans-serif" }}>Plan a Visit</button>
            <button onClick={() => navigate("contact")} className="bg-white/10 text-white border border-white/30 px-6 py-3 text-sm font-medium rounded hover:bg-white/20 transition-all" style={{ fontFamily: "'Outfit', sans-serif" }}>Contact Us</button>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── MINISTRIES PAGE ────────────────────────────────────────── */
function MinistriesPage({ navigate }: { navigate: (p: Page) => void }) {
  const ministries = [
    { icon: Sun, title: "Sunday Service", schedule: "Every Sunday · 10:00 AM", desc: "Our weekly gathering for corporate worship, the preaching of God's Word, and communion. Open to all — families, singles, and seekers alike." },
    { icon: Users, title: "Youth Ministry", schedule: "Every Saturday · 4:00 PM", desc: "A thriving community for teenagers and young adults (ages 13–25), built around discipleship, worship, mentoring, and fun." },
    { icon: BookOpen, title: "Fasting Prayer", schedule: "1st Friday of month · 6:00 AM", desc: "An early morning corporate fast and prayer meeting. We seek God together for breakthrough — in families, the city, and the nations." },
    { icon: Heart, title: "Monthly Prayer", schedule: "Last Sunday · 6:00 PM", desc: "A monthly evening of intercession for the church family, the city of Chennai, and our global mission partners." },
    { icon: Globe, title: "North India Ministries", schedule: "Year-round missions", desc: "Active church-planting and relief work in Bihar, Jharkhand, and Chhattisgarh — partnering with local believers to reach unreached communities." },
    { icon: Building2, title: "Church Planting", schedule: "Ongoing", desc: "We exist to multiply. Our church-planting arm has established 3 daughter churches in South Chennai and mentors new church planters across India." },
  ];

  return (
    <>
      <PageHero title="Our Ministries" subtitle="How we serve" img={PHOTOS.worship} />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-semibold text-foreground mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Where faith meets action</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Every ministry at Zion Hope Church ministries Trust is an opportunity to encounter God and serve your neighbour. Find where you belong.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ministries.map(({ icon: Icon, title, schedule, desc }) => (
            <div key={title} className="bg-card border border-border p-7 rounded-sm hover:shadow-md hover:border-accent/40 transition-all group">
              <div className="w-11 h-11 rounded-sm bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                <Icon size={22} className="text-primary group-hover:text-accent transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
              <p className="text-accent text-xs font-medium uppercase tracking-wide mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>{schedule}</p>
              <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Giving Section */}
      <section className="bg-secondary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-accent text-xs font-medium uppercase tracking-widest mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>Partner With Us</p>
            <h2 className="text-3xl font-semibold text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your generosity fuels the mission.
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Every rupee given in faith supports Sunday worship, youth programs, North India missions, and families in crisis. Together we can go further.
            </p>
            <button
              onClick={() => navigate("giving")}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium rounded hover:bg-primary/90 transition-all"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Support Our Ministries <ArrowRight size={15} />
            </button>
          </div>
          <img src={PHOTOS.community} alt="Community" className="rounded-sm h-64 w-full object-cover" />
        </div>
      </section>
    </>
  );
}


function NewHerePage({ navigate }: { navigate: (p: Page) => void }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const expectations = [
    { icon: HandHeart, title: "Warm Welcome", desc: "Smiling faces greet you at every door. You won't walk in alone." },
    { icon: Music, title: "Heartfelt Worship", desc: "Simple, genuine praise led by a passionate team. Come as you are." },
    { icon: BookOpen, title: "Bible-Based Teaching", desc: "Practical, Christ-centred sermons that speak to real life." },
    { icon: Shield, title: "No Pressure", desc: "You are our guest. There is no obligation to give, join, or stay." },
    { icon: Baby, title: "Children Are Welcome", desc: "Safe, fun environments for children ages 2–12 during the service." },
    { icon: Clock, title: "Service Duration", desc: "Services run approximately 90 minutes. Relax and settle in." },
  ];

  return (
    <>
      <PageHero title="Welcome Home" subtitle="First-time visitors" img={PHOTOS.service} />

      {/* Welcome message */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="text-accent text-xs font-medium uppercase tracking-widest mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>For You</p>
        <h2 className="text-4xl font-semibold text-foreground mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
          We've been expecting you.
        </h2>
        <p className="text-muted-foreground leading-relaxed text-base" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Whatever brought you here — curiosity, a friend's invitation, a quiet longing, or a crisis — you are welcome. Zion Hope Church ministries Trust is not a polished performance. It is a family of imperfect people who have found grace and are learning, week by week, to extend it to one another. We don't have it all figured out. But we do know this: you matter, and there is room for you here.
        </p>
      </section>

      {/* What to expect */}
      <section className="bg-secondary">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-accent text-xs font-medium uppercase tracking-widest mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>What to Expect</p>
            <h2 className="text-4xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>Your first Sunday at a glance</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {expectations.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card border border-border p-6 rounded-sm hover:shadow-sm transition-shadow">
                <div className="w-10 h-10 rounded-sm bg-accent/10 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect card */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-accent text-xs font-medium uppercase tracking-widest mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Stay Connected</p>
          <h2 className="text-3xl font-semibold text-foreground mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Let's start a conversation.
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Fill in your details and someone from our welcome team will reach out — no spam, just a warm hello and an offer to answer any questions you might have.
          </p>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => navigate("contact")}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm rounded hover:bg-primary/90 transition-all"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <Phone size={14} /> Chat With Us
            </button>
            <a
              href="https://wa.me/919551946942"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 text-sm rounded hover:bg-[#22bf5b] transition-all"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <form className="bg-card border border-border p-6 rounded-sm space-y-4" onSubmit={e => e.preventDefault()}>
          <h3 className="font-semibold text-foreground text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Connect Card</h3>
          <div>
            <label className="text-xs font-medium text-foreground uppercase tracking-wider block mb-1.5" style={{ fontFamily: "'Outfit', sans-serif" }}>Full Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full bg-input-background border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent placeholder-muted-foreground/50"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-foreground uppercase tracking-wider block mb-1.5" style={{ fontFamily: "'Outfit', sans-serif" }}>Email Address</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              className="w-full bg-input-background border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent placeholder-muted-foreground/50"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-foreground uppercase tracking-wider block mb-1.5" style={{ fontFamily: "'Outfit', sans-serif" }}>How can we help?</label>
            <textarea
              rows={3}
              placeholder="Any questions, or just say hi..."
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              className="w-full bg-input-background border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent placeholder-muted-foreground/50 resize-none"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-accent text-white py-3 text-sm font-medium rounded hover:bg-accent/90 transition-all flex items-center justify-center gap-2"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            <Send size={14} /> Send My Details
          </button>
        </form>
      </section>

      {/* Closing invitation */}
      <section className="bg-primary">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center text-primary-foreground">
          <p className="text-accent text-xs font-medium uppercase tracking-widest mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Your Next Step</p>
          <h2 className="text-4xl font-semibold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            The door is always open.
          </h2>
          <p className="text-primary-foreground/70 leading-relaxed max-w-lg mx-auto text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Come this Sunday. Bring your doubts, your questions, your story. We don't need you to have it together to walk through our doors. That's what grace is for.
          </p>
        </div>
      </section>
    </>
  );
}

/* ─── GIVING PAGE ────────────────────────────────────────────── */
function GivingPage() {
  const [amount, setAmount] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const presets = [500, 1000, 2500, 5000];

  return (
    <>
      <PageHero title="Generosity & Tithing" subtitle="Give" img={PHOTOS.prayer} />

      {/* Bible verse */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="border-l-4 border-accent pl-8 text-left mx-auto max-w-2xl">
          <blockquote
            className="text-2xl md:text-3xl font-medium text-foreground leading-relaxed mb-4 italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            "Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver."
          </blockquote>
          <cite className="text-accent text-sm not-italic font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>— 2 Corinthians 9:7</cite>
        </div>
      </section>

      {/* Give options */}
      <section className="bg-secondary">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-accent text-xs font-medium uppercase tracking-widest mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>Ways to Give</p>
            <h2 className="text-4xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>Sow into something eternal</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Online give card */}
            <div className="bg-card border border-border rounded-sm p-7">
              <div className="flex items-center gap-3 mb-5">
                <CreditCard size={22} className="text-accent" />
                <h3 className="font-semibold text-foreground text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Give Online</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>Secure, instant giving via UPI, debit/credit card, or net banking.</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {presets.map(v => (
                  <button
                    key={v}
                    onClick={() => { setSelected(v); setAmount(String(v)); }}
                    className={`px-4 py-2 text-sm rounded border transition-colors ${selected === v ? "bg-accent text-white border-accent" : "border-border text-muted-foreground hover:border-accent hover:text-accent"}`}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    ₹{v.toLocaleString()}
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="Custom amount (₹)"
                value={amount}
                onChange={e => { setAmount(e.target.value); setSelected(null); }}
                className="w-full bg-input-background border border-border rounded px-3 py-2.5 text-sm mb-4 focus:outline-none focus:ring-1 focus:ring-accent placeholder-muted-foreground/50"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              />
              <button className="w-full bg-accent text-white py-3 text-sm font-medium rounded hover:bg-accent/90 transition-all" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Give Securely Online
              </button>
            </div>

            {/* Other ways */}
            <div className="flex flex-col gap-4">
              {[
                { icon: Smartphone, title: "UPI / App", detail: "UPI ID: zionhopechurch@upi", sub: "GPay, PhonePe, Paytm — scan or search our UPI ID." },
                { icon: Landmark, title: "Bank Transfer (NEFT/IMPS)", detail: "A/C: 00112233445566 · IFSC: SBIN0001234", sub: "State Bank of India, T. Nagar Branch." },
                { icon: Heart, title: "In-Person (Sunday)", detail: "Offering envelopes available at the welcome desk.", sub: "Tithes and offerings received every Sunday." },
              ].map(({ icon: Icon, title, detail, sub }) => (
                <div key={title} className="bg-card border border-border rounded-sm p-5 flex gap-4 items-start hover:shadow-sm transition-shadow">
                  <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h4>
                    <p className="text-xs text-foreground/80 font-medium mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>{detail}</p>
                    <p className="text-xs text-muted-foreground" style={{ fontFamily: "'Outfit', sans-serif" }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact for giving */}
          <div className="mt-10 max-w-4xl mx-auto bg-muted border border-border rounded-sm p-5 text-center">
            <p className="text-muted-foreground text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Questions about giving, receipts, or financial accountability?{" "}
              <a href="mailto:zionhopechurchministries@gmail.com" className="text-accent hover:underline">zionhopechurchministries@gmail.com</a>
              {" · "}
              <span className="text-foreground">+91 9884585263 / +91 9551946942</span>.
              All donations are eligible for 80G tax exemption.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── CONTACT PAGE ───────────────────────────────────────────── */
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", request: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "prayerRequests"), {
        name: form.name,
        email: form.email,
        request: form.request,
        submittedAt: new Date(),
      });
      setSent(true);
    } catch (error) {
      console.error("Error submitting prayer request:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <PageHero title="Get in Touch" subtitle="Contact" img={PHOTOS.chairs} />

      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        {/* Left: Info */}
        <div>
          <p className="text-accent text-xs font-medium uppercase tracking-widest mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Find Us</p>
          <h2 className="text-3xl font-semibold text-foreground mb-8 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            We'd love to hear from you.
          </h2>

          <div className="space-y-5 mb-8">
            {[
              { icon: MapPin, label: "Address", value: "No 44 Seearam 3rd street, Thoraipakkam, Chennai 600097", isLink: true },
              { icon: Phone, label: "Phone", value: "+91 9884585263 / +91 9551946942" },
              { icon: Mail, label: "Email", value: "zionhopechurchministries@gmail.com" },
              { icon: Clock, label: "Service Times", value: "Sunday 10:00 AM · Youth Saturday 4:00 PM · Prayer 1st Friday 6:00 AM" },
            ].map(({ icon: Icon, label, value, isLink }) => (
              <div key={label} className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5" style={{ fontFamily: "'Outfit', sans-serif" }}>{label}</p>
                  {isLink ? (
                    <a
                      href="https://maps.google.com/?q=No+44+Seearam+3rd+street,+Thoraipakkam,+Chennai+600097"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent hover:underline leading-relaxed cursor-pointer transition-colors"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <a
            href="https://maps.google.com/?q=No+44+Seearam+3rd+street,+Thoraipakkam,+Chennai+600097"
            target="_blank"
            rel="noopener noreferrer"
            className="relative h-52 rounded-sm overflow-hidden bg-muted border border-border block hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img src={PHOTOS.cathedral} alt="Location" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                <MapPin size={18} className="text-white" />
              </div>
              <p className="text-xs font-medium text-foreground bg-white/80 px-3 py-1.5 rounded" style={{ fontFamily: "'Outfit', sans-serif" }}>No 44 Seearam 3rd street, Thoraipakkam</p>
            </div>
          </a>
        </div>

        {/* Right: Prayer request form */}
        <div>
          <p className="text-accent text-xs font-medium uppercase tracking-widest mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Prayer Requests</p>
          <h2 className="text-3xl font-semibold text-foreground mb-2 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            We pray for every request.
          </h2>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Share what's on your heart. Our pastoral team receives and prays over every submission — confidentially.
          </p>

          {sent ? (
            <div className="bg-accent/10 border border-accent/30 rounded-sm p-8 text-center">
              <Heart size={32} className="text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground text-lg mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>We received your request.</h3>
              <p className="text-muted-foreground text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>Our team will be praying for you. God bless you.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-foreground uppercase tracking-wider block mb-1.5" style={{ fontFamily: "'Outfit', sans-serif" }}>Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-input-background border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent placeholder-muted-foreground/50"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground uppercase tracking-wider block mb-1.5" style={{ fontFamily: "'Outfit', sans-serif" }}>Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full bg-input-background border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent placeholder-muted-foreground/50"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground uppercase tracking-wider block mb-1.5" style={{ fontFamily: "'Outfit', sans-serif" }}>Prayer Request</label>
                <textarea
                  rows={6}
                  required
                  placeholder="Share what's on your heart..."
                  value={form.request}
                  onChange={e => setForm(f => ({ ...f, request: e.target.value }))}
                  className="w-full bg-input-background border border-border rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent placeholder-muted-foreground/50 resize-none"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3 text-sm font-medium rounded hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <Send size={14} /> Submit Prayer Request
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openGalleryFolder = (folder: GalleryFolderKey) => {
    navigate(folder);
  };

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage navigate={navigate} />;
      case "about": return <AboutPage navigate={navigate} />;
      case "ministries": return <MinistriesPage navigate={navigate} />;
      case "gallery": return <GalleryOverview onOpenFolder={openGalleryFolder} />;
      case "fasting-prayer": return <FastingPrayer />;
      case "monthly-prayer": return <MonthlyPrayer />;
      case "north-india-ministries": return <NorthIndiaMinistries />;
      case "church-planting": return <ChurchPlanting />;
      case "youth-ministry": return <YouthMinistry />;
      case "sunday-service": return <SundayService />;
      case "christmas-event": return <ChristmasEvents navigate={navigate} />;
      case "new-here": return <NewHerePage navigate={navigate} />;
      case "giving": return <GivingPage />;
      case "contact": return <ContactPage />;
    }
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground flex flex-col"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <Header current={page} navigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer navigate={navigate} />
    </div>
  );
}
