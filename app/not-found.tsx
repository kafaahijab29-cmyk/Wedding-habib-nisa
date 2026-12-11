import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f5ef] px-6 text-center text-[#49382f]">
      <div>
        <p className="font-serif text-5xl">Oh, dear.</p>
        <h1 className="mt-4 text-xl">Event tidak ditemukan</h1>
        <p className="mt-2 text-sm text-[#806f62]">Pastikan link acara benar atau event sudah aktif.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-[#49382f] px-6 py-3 text-sm text-white">Kembali</Link>
      </div>
    </main>
  );
}
