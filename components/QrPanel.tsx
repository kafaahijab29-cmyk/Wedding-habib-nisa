 "use client";

import { useMemo, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Download, Copy, Check } from "lucide-react";

export default function QrPanel({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const svgRef = useRef<HTMLDivElement>(null);
  const eventUrl = useMemo(() => {
    const base = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
    return `${base.replace(/\/$/, "")}/event/${slug}`;
  }, [slug]);

  async function copyLink() {
    await navigator.clipboard.writeText(eventUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function downloadSvg() {
    const svg = svgRef.current?.querySelector("svg");
    if (!svg) return;
    const cloned = svg.cloneNode(true) as SVGElement;
    cloned.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const source = new XMLSerializer().serializeToString(cloned);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `qr-${slug}.svg`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="rounded-3xl border border-[#e8dfd2] bg-white/80 p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#9a806b]">Your event QR code</p>
      <h2 className="mt-2 font-serif text-2xl">One QR, everyone’s memories.</h2>
      <p className="mt-2 text-sm leading-6 text-[#806f62]">
        Cetak QR ini dan letakkan di meja acara. Setiap browser tamu akan mendapatkan sesi kamera sendiri.
      </p>
      <div className="mx-auto mt-6 flex w-fit rounded-2xl border border-[#eee6db] bg-white p-4" ref={svgRef}>
        <QRCodeSVG value={eventUrl} size={208} level="H" includeMargin bgColor="#ffffff" fgColor="#49382f" />
      </div>
      <div className="mt-5 break-all rounded-xl bg-[#f8f5ef] p-3 text-center text-xs text-[#766456]">{eventUrl}</div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button onClick={copyLink} className="flex items-center justify-center gap-2 rounded-full border border-[#d9c8b4] px-4 py-3 text-sm font-semibold text-[#594538] transition hover:bg-[#f8f5ef]">
          {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Copied" : "Copy link"}
        </button>
        <button onClick={downloadSvg} className="flex items-center justify-center gap-2 rounded-full bg-[#49382f] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#624d40]">
          <Download size={16} /> Download SVG
        </button>
      </div>
    </section>
  );
}
