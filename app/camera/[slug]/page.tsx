import Link from "next/link";
import { notFound } from "next/navigation";
import { getEventBySlug } from "@/lib/events";

export default async function CameraComingSoon({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#211c19] px-6 text-center text-[#f8f5ef]">
      <div className="max-w-md">
        <p className="font-serif text-4xl">{event.bride_name} & {event.groom_name}</p>
        <p className="mt-4 text-sm leading-7 text-white/65">Halaman kamera akan dibangun pada Phase 2. Landing page dan QR event sudah disiapkan.</p>
        <Link href={`/event/${slug}`} className="mt-7 inline-block rounded-full bg-[#f8f5ef] px-6 py-3 text-sm font-semibold text-[#49382f]">Kembali ke event</Link>
      </div>
    </main>
  );
}
