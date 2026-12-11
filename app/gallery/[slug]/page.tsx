import Link from "next/link";
import { notFound } from "next/navigation";
import { getEventBySlug } from "@/lib/events";

export default async function GalleryComingSoon({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f5ef] px-6 text-center text-[#49382f]">
      <div className="max-w-md">
        <p className="text-xs uppercase tracking-[.3em] text-[#9a806b]">Our memories</p>
        <h1 className="mt-4 font-serif text-5xl">{event.bride_name} & {event.groom_name}</h1>
        <p className="mt-4 text-sm leading-7 text-[#806f62]">Galeri bersama akan diaktifkan pada Phase 3 setelah fitur kamera dan upload selesai.</p>
        <Link href={`/event/${slug}`} className="mt-7 inline-block rounded-full bg-[#49382f] px-6 py-3 text-sm font-semibold text-white">Kembali ke event</Link>
      </div>
    </main>
  );
}
