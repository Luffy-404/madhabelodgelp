import {
  ArrowRight,
  Bath,
  BedDouble,
  CalendarCheck,
  Car,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  Utensils,
  Wifi,
} from "lucide-react";
import { MotionDiv, MotionSection } from "./ui/motion";
import { Navbar } from "./ui/navbar";
import { RotatingTagline } from "./ui/rotating-tagline";
import { GalleryLightbox } from "./ui/gallery-lightbox";

const phone = "+916001978179";
const displayPhone = "+91 6001978179";
const email = "madhablodge2026@gmail.com";
const mapsUrl = "https://maps.app.goo.gl/kw3VSwauv4ivm5AX8?g_st=ic";
const whatsappUrl =
  "https://wa.me/916001978179?text=Hello%20MADHAB%20LODGE%2C%20I%20would%20like%20to%20book%20a%20room.";

const navLinks = ["Home", "About", "Rooms", "Amenities", "Gallery", "Contact"];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const amenities = [
  { title: "Free WiFi", icon: Wifi },
  { title: "AC Rooms", icon: Snowflake },
  { title: "Huge Parking", icon: Car },
  { title: "Quality Food", icon: Utensils },
  { title: "Hot Water", icon: Bath },
  { title: "24 Hours Service", icon: Clock },
  { title: "WhatsApp Booking", icon: MessageCircle },
];

const gallery = [
  {
    title: "Reception",
    image: "/gallery/reception.jpeg",
    tall: true,
  },
  {
    title: "Twin Room",
    image: "/gallery/twin-room.jpeg",
    wide: true,
  },
  {
    title: "Washroom",
    image: "/gallery/washroom-main.jpeg",
  },
  {
    title: "Deluxe Room",
    image: "/gallery/deluxe-room.jpeg",
    wide: true,
  },
  {
    title: "Hot Water Bath",
    image: "/gallery/washroom-hot-water.jpeg",
  },
];

const reviews = [
  {
    name: "Rupam Deka",
    initials: "RD",
    date: "2 weeks ago",
    badge: "Family Stay",
    text: "Comfortable stay and very convenient location.",
  },
  {
    name: "Ananya Kalita",
    initials: "AK",
    date: "1 month ago",
    badge: "Couple Stay",
    text: "Affordable rooms with excellent service.",
  },
  {
    name: "Pranjal Bora",
    initials: "PB",
    date: "3 weeks ago",
    badge: "Business Visit",
    text: "Great location and peaceful environment.",
  },
  {
    name: "Mitali Saikia",
    initials: "MS",
    date: "4 weeks ago",
    badge: "Family Stay",
    text: "Clean rooms and helpful staff.",
  },
  {
    name: "Sanjay Das",
    initials: "SD",
    date: "1 week ago",
    badge: "Traveler Stop",
    text: "Perfect stop for travelers visiting Boko.",
  },
];

function SectionHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <MotionDiv
      className="mx-auto mb-9 max-w-3xl text-center sm:mb-10"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65 }}
    >
      <span className="font-handwriting inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-1 text-xl font-bold text-sky-100">
        <Sparkles size={14} /> {eyebrow}
      </span>
      <h2 className="mt-5 text-balance text-[clamp(2rem,6vw,3rem)] font-semibold leading-tight tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {copy ? (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          {copy}
        </p>
      ) : null}
    </MotionDiv>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24 sm:pt-28">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=2400&q=90)",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,7,18,.94),rgba(3,7,18,.62),rgba(3,7,18,.22)),linear-gradient(0deg,rgba(5,9,20,1),rgba(5,9,20,.08)_42%,rgba(5,9,20,.7))]" />
      <div className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/20 blur-3xl" />
      <div className="absolute right-0 top-28 h-96 w-96 rounded-full bg-[#d7a35f]/15 blur-3xl" />

      <div className="section-shell relative z-10 grid min-h-[calc(100vh-6rem)] items-center gap-10 pb-14 sm:pb-16 lg:grid-cols-[1.1fr_.9fr]">
        <MotionDiv
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8 }}
        >
          <span className="font-handwriting inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-2xl font-bold text-[#f6d7a6] backdrop-blur">
            Boko, Kamrup Assam
          </span>
          <h1 className="mt-6 max-w-5xl text-balance text-[clamp(2.55rem,10vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-white sm:leading-[1.02] lg:text-7xl">
            Stay <span className="font-handwriting text-[1.2em] font-bold text-[#f6d7a6]">Comfortably</span> At MADHAB LODGE
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-xl">
            Affordable rooms, quality food, huge parking, and a peaceful stay
            near Boko Post Office.
          </p>
          <RotatingTagline />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              className="glow-button inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-4 text-sm font-semibold text-slate-950 shadow-[0_18px_50px_rgba(56,189,248,.36)] transition hover:-translate-y-1 hover:bg-sky-300 sm:w-auto"
            >
              <MessageCircle size={19} /> Book on WhatsApp
            </a>
            <a
              href={`tel:${phone}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/15 sm:w-auto"
            >
              <Phone size={19} /> Call Now
            </a>
          </div>
        </MotionDiv>

        <MotionDiv
          className="hero-booking-card glow-card glass relative ml-auto w-full max-w-md rounded-[1.75rem] p-4 sm:p-5"
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.85 }}
        >
          <div className="overflow-hidden rounded-[1.5rem]">
            <img
              src="/gallery/herolodge.jpg"
              alt="Premium lodge room"
              className="h-56 w-full object-cover"
              decoding="async"
            />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              ["Check-in", "12 Noon"],
              ["Check-out", "12 Noon"],
              ["Bed Rent", "from Rs. 500"],
              ["Parking", "Spacious"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white/[0.07] p-4">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="mt-1 font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
          <a
            href={mapsUrl}
            className="glow-button mt-4 flex items-center justify-between rounded-2xl bg-white px-5 py-4 font-semibold text-slate-950 transition hover:bg-sky-100"
          >
            View Location <ArrowRight size={18} />
          </a>
        </MotionDiv>
      </div>
    </section>
  );
}

function About() {
  return (
    <MotionSection id="about" className="py-16 sm:py-24 lg:py-28" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr]">
        <MotionDiv variants={fadeUp} transition={{ duration: 0.7 }} className="relative">
          <img
            src="/gallery/aboutlodge.jpg"
            alt="Elegant lodge lounge"
            className="h-[380px] w-full rounded-[1.75rem] object-cover shadow-2xl sm:h-[520px]"
            loading="lazy"
            decoding="async"
          />
          <div className="glass absolute -bottom-6 left-6 right-6 rounded-3xl p-5 sm:left-auto sm:w-72">
            <p className="text-sm text-slate-300">Near</p>
            <p className="mt-1 text-xl font-semibold text-white">
              Parbati Pahar Siv Mandir
            </p>
          </div>
        </MotionDiv>
        <MotionDiv variants={fadeUp} transition={{ delay: 0.1, duration: 0.7 }}>
          <span className="font-handwriting rounded-full bg-sky-300/10 px-4 py-1 text-xl font-bold text-sky-100">
            About the Lodge
          </span>
          <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            A calm, connected stay in the heart of Boko.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-300">
            MADHAB LODGE offers comfortable and affordable accommodation for
            tourists, families, couples, and business travelers visiting Boko
            and nearby areas. Located near Parbati Pahar Siv Mandir and Boko
            Post Office, the lodge provides easy accessibility, quality food,
            spacious parking, and essential amenities for a relaxing stay.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["Peaceful", "rest-ready rooms"],
              ["Accessible", "central location"],
              ["Reliable", "daily essentials"],
            ].map(([title, copy]) => (
              <div key={title} className="glow-card premium-card rounded-3xl p-5">
                <p className="text-xl font-semibold text-white">{title}</p>
                <p className="mt-2 text-sm text-slate-400">{copy}</p>
              </div>
            ))}
          </div>
        </MotionDiv>
      </div>
    </MotionSection>
  );
}

function Rooms() {
  return (
    <section id="rooms" className="py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Rooms & Pricing"
          title="Simple pricing, polished stays."
          copy="Choose clean, comfortable accommodation with the essentials travelers expect."
        />
        <div className="grid items-stretch gap-5 lg:grid-cols-2">
          {[
            {
              title: "Bed Rent",
              price: "Starting from Rs. 500",
              icon: BedDouble,
              featured: false,
            },
            {
              title: "Room Rent",
              price: "Rs. 1500 - Rs. 3000",
              icon: CalendarCheck,
              featured: true,
            },
          ].map((room, index) => {
            const Icon = room.icon;
            return (
              <MotionDiv
                key={room.title}
                className={`glow-card premium-card flex h-full flex-col rounded-[1.75rem] p-5 transition hover:-translate-y-2 sm:p-7 ${
                  room.featured ? "ring-1 ring-sky-300/40" : ""
                }`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-handwriting text-2xl font-bold text-sky-100">
                      {room.title}
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                      {room.price}
                    </h3>
                  </div>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sky-300/15 text-sky-100">
                    <Icon size={26} />
                  </span>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    "Clean Rooms",
                    "AC Available",
                    "Hot Water",
                    "Comfortable Stay",
                    "Family Friendly",
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-slate-200">
                      <ShieldCheck size={18} className="text-sky-300" />
                      {feature}
                    </div>
                  ))}
                </div>
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  return (
    <section id="amenities" className="py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Amenities"
          title="Everything essential, presented with care."
        />
        <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionDiv
                key={item.title}
                className="glow-card premium-card group h-full min-h-40 rounded-3xl p-6 transition hover:-translate-y-2 hover:border-sky-300/40"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04, duration: 0.55 }}
              >
                <div className="grid h-13 w-13 place-items-center rounded-2xl bg-white/10 text-sky-200 transition group-hover:bg-sky-300 group-hover:text-slate-950">
                  <Icon size={24} />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Gallery"
          title="A visual taste of the stay."
          copy="Premium travel framing with real-world lodge categories for quick browsing."
        />
        <MotionDiv
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <GalleryLightbox items={gallery} />
        </MotionDiv>
      </div>
    </section>
  );
}

function NearbyAttractions() {
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <div className="glow-card premium-card grid overflow-hidden rounded-[1.75rem] lg:grid-cols-[1.05fr_.95fr]">
          <div className="p-8 sm:p-12">
            <span className="font-handwriting rounded-full bg-sky-300/10 px-4 py-1 text-xl font-bold text-sky-100">
              Nearby Attraction
            </span>
            <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Parbati Pahar Siv Mandir
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
              A nearby spiritual landmark that gives guests an easy, meaningful
              local outing during their stay in Boko.
            </p>
            <a
              href={mapsUrl}
              className="glow-button mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-sky-100 sm:w-auto"
            >
              Get Directions <MapPin size={18} />
            </a>
          </div>
          <div className="relative min-h-[340px]">
            <img
              src="/gallery/shivparvatiboko.jpg"
              alt="Temple attraction near Boko"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="section-shell">
        <SectionHeader
          eyebrow="Google Reviews"
          title="Guests remember the calm."
          copy="Thoughtful stays, direct booking, and a location travelers can trust."
        />

        <MotionDiv
          className="glow-card premium-card mx-auto mb-8 flex max-w-3xl flex-col gap-4 rounded-[1.5rem] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="flex items-center gap-4">
            <span className="google-mark grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-2xl font-bold shadow-lg">
              G
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-100">
                Rated highly by travelers
              </p>
              <p className="mt-1 text-sm text-slate-300">
                Google Reviews inspired guest feedback
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">
            <div className="flex gap-0.5 text-amber-300">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star key={starIndex} size={15} fill="currentColor" />
              ))}
            </div>
            <span className="text-sm font-semibold text-white">5.0</span>
            <span className="text-xs text-slate-400">25+ reviews</span>
          </div>
        </MotionDiv>

        <div className="mx-auto grid max-w-6xl items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <MotionDiv
              key={review.name}
              className="review-card glow-card premium-card flex min-h-[320px] flex-col rounded-[1.5rem] p-5 transition duration-300 hover:-translate-y-1.5 sm:p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
            >
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-sky-200 to-[#f6d7a6] text-sm font-semibold text-slate-950 shadow-lg">
                      {review.initials}
                    </span>
                    <div>
                      <h3 className="font-semibold leading-5 text-white">{review.name}</h3>
                      <p className="mt-1 text-xs text-slate-400">Google Review</p>
                    </div>
                  </div>
                  <span className="google-mark shrink-0 text-lg font-bold">G</span>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="flex gap-1 text-amber-300">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} size={17} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>

                <p className="mt-5 flex-1 text-base font-medium leading-7 text-white">
                  "{review.text}"
                </p>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <span className="rounded-full border border-[#d7a35f]/25 bg-[#d7a35f]/10 px-3 py-1 text-xs font-semibold text-[#f6d7a6]">
                    {review.badge}
                  </span>
                  <span className="text-xs font-medium text-slate-400">Verified guest</span>
                </div>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Contact"
          title="Book directly, arrive easily."
          copy="Call or message on WhatsApp for room availability and quick booking support."
        />
        <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
          <div className="glow-card premium-card rounded-[1.75rem] p-5 sm:p-7">
            {[
              {
                icon: MapPin,
                label: "Address",
                value: "Opp. Boko Post Office, Dakuapara, Boko, Kamrup Assam",
              },
              { icon: Phone, label: "Phone", value: displayPhone, href: `tel:${phone}` },
              { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
              {
                icon: MessageCircle,
                label: "Booking",
                value: "Direct Call / WhatsApp Booking Available",
                href: whatsappUrl,
              },
              { icon: Clock, label: "Check-in / Check-out", value: "12 Noon to 12 Noon" },
            ].map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sky-300/15 text-sky-100">
                    <Icon size={21} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      {item.label}
                    </span>
                    <span className="mt-1 block font-medium leading-6 text-white">
                      {item.value}
                    </span>
                  </span>
                </>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="mb-4 flex gap-4 rounded-3xl bg-white/[0.05] p-4 transition hover:bg-white/[0.08]"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="mb-4 flex gap-4 rounded-3xl bg-white/[0.05] p-4">
                  {content}
                </div>
              );
            })}
          </div>
          <div className="map-embed min-h-[360px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900 shadow-2xl sm:min-h-[520px]">
            <iframe
              title="MADHAB LODGE map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Opp.%20Boko%20Post%20Office%2C%20Dakuapara%2C%20Boko%2C%20Kamrup%20Assam&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 py-14 sm:py-16">
      <div className="absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_50%_100%,rgba(56,189,248,.18),transparent_58%)]" />
      <div className="section-shell relative">
        <div className="footer-panel glow-card premium-card grid gap-10 rounded-[1.75rem] p-6 sm:p-8 lg:grid-cols-[1.1fr_.75fr_.75fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/15 bg-white/90 shadow-xl">
                <img
                  src="/madhab-lodge-logo.jpeg"
                  alt="MADHAB LODGE logo"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <div>
                <p className="font-handwriting text-3xl font-bold text-sky-200">
                  Peaceful stays in Boko
                </p>
                <p className="mt-1 text-xl font-semibold tracking-[0.18em] text-white">
                  MADHAB LODGE
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              Affordable comfort near Boko Post Office with quality food, huge
              parking, clean rooms, and direct booking support.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappUrl}
                className="glow-button inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100"
              >
                <MessageCircle size={17} /> WhatsApp
              </a>
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-sky-300/40 hover:text-white"
              >
                <Phone size={17} /> Call Now
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-handwriting text-2xl font-bold text-white">
              Explore
            </h3>
            <div className="mt-5 grid gap-3 text-sm text-slate-300">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="transition hover:text-white"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-handwriting text-2xl font-bold text-white">
              Contact
            </h3>
            <div className="mt-5 grid gap-4 text-sm leading-6 text-slate-300">
              <a href={`tel:${phone}`} className="flex gap-3 transition hover:text-white">
                <Phone size={18} className="mt-1 shrink-0 text-sky-200" />
                {displayPhone}
              </a>
              <a href={`mailto:${email}`} className="flex gap-3 transition hover:text-white">
                <Mail size={18} className="mt-1 shrink-0 text-sky-200" />
                {email}
              </a>
              <a href={mapsUrl} className="flex gap-3 transition hover:text-white">
                <MapPin size={18} className="mt-1 shrink-0 text-sky-200" />
                Opp. Boko Post Office, Dakuapara, Boko
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-handwriting text-2xl font-bold text-white">
              Direct Booking
            </h3>
            <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-sm leading-6 text-slate-300">
                Check-in and check-out are 12 Noon to 12 Noon. Call or message
                for live room availability.
              </p>
              <div className="mt-5 flex gap-3">
                {[Facebook, Instagram, Phone].map((Icon, index) => (
                  <a
                    key={index}
                    href={index === 2 ? `tel:${phone}` : "#"}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-1 hover:border-sky-300/40 hover:bg-sky-300 hover:text-slate-950"
                    aria-label="Social link"
                  >
                    <Icon size={19} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>Copyright © 2026 MADHAB LODGE. All rights reserved.</p>
          <p className="font-handwriting text-2xl text-sky-200">
            Comfort, food, parking, and peace.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <div className="noise" />
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Gallery />
      <NearbyAttractions />
      <Testimonials />
      <Contact />
      <Footer />
      <a
        href={whatsappUrl}
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-emerald-400 text-slate-950 shadow-[0_18px_50px_rgba(52,211,153,.35)] transition hover:-translate-y-1 hover:bg-emerald-300"
        aria-label="Book on WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
    </main>
  );
}
