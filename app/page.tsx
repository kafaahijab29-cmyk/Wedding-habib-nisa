import { redirect } from "next/navigation";

export default function Home() {
  redirect(`/event/${process.env.NEXT_PUBLIC_DEFAULT_EVENT_SLUG || "nisa-habib"}`);
}
