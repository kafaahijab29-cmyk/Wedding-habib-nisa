import Link from "next/link";
import { notFound } from "next/navigation";
import { Camera, Images, Heart } from "lucide-react";
import { getEventBySlug } from "@/lib/events";
import QrPanel from "@/components/QrPanel";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit", month: "long", year: "numeric", timeZone: "UTC"
  }).format(new Date(`${date}T00:00:00Z`)).toUpperCase();
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const couple = `${event.bride_name} & ${event.groom_name}`;

  return (
    <main className="paper-grain min-h-screen px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between">
          <span className="font-serif text-lg tracking-wide">little moments studio</span>
          <span className="text-[10px] uppercase tracking-[.25em] text-[#9a806b]">Digital guest camera</span>
        </header>

        <section className="relative mt-8 overflow-hidden rounded-[2rem] bg-[#e9dfd1]">
          <div className="absolute inset-0">
            {event.cover_image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={event.cover_image} alt="Wedding cover" className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#e9dfd1] via-[#d7c5b0] to-[#bba28a]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#241a16]/65 via-[#241a16]/10 to-[#241a16]/5" />
          </div>
          <div className="relative flex min-h-[540px] flex-col items-center justify-center px-6 py-16 text-center text-white sm:min-h-[620px]">
            <p className="text-[10px] uppercase tracking-[.38em] text-white/85">Welcome to our special day</p>
            <div className="my-7 h-px w-16 bg-white/70" />
            <h1 className="max-w-3xl font-serif text-5xl font-normal leading-tight sm:text-7xl">{couple}</h1>
            <p className="mt-6 text-xs tracking-[.28em]">{formatDate(event.event_date)}</p>
            <p className="mt-10 max-w-md text-sm leading-7 text-white/90">
              Capture the moments, share the memories. Help us collect little pieces of happiness from today.
            </p>
            <Link href={`/camera/${slug}`} className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#fffaf3] px-8 py-4 text-xs font-bold uppercase tracking-[.2em] text-[#49382f] shadow-lg transition hover:-translate-y-0.5 hover:bg-white">
              <Camera size={17} /> Start camera
            </Link>
            <Link href={`/gallery/${slug}`} className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[.16em] text-white/90 underline underline-offset-4">
              <Images size={15} /> View gallery
            </Link>
          </div>
        </section>

        <section className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-[1fr_340px]">
          <div className="flex flex-col justify-center rounded-3xl border border-[#e8dfd2] bg-white/65 p-7 sm:p-9">
            <Heart size={19} strokeWidth={1.3} className="text-[#a8886d]" />
            <p className="mt-5 font-serif text-3xl leading-snug">“The best moments are even better when shared.”</p>
            <p className="mt-4 text-sm leading-7 text-[#806f62]">
              Gunakan kamera ini untuk mengambil foto candid selama acara. Setiap perangkat mendapatkan maksimal {event.max_photos_per_guest} foto.
            </p>
          </div>
          <QrPanel slug={slug} />
        </section>
        <footer className="py-10 text-center text-[10px] uppercase tracking-[.25em] text-[#a18e7d]">
          Made with love for {couple}
        </footer>
      </div>
    </main>
  );
}
