import { LandingPage } from "@/components/LandingPage";
import { getContent } from "@/lib/api";
import { fallbackContent } from "@/lib/fallback";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Use the bundled preview data in production until the API URL is configured.
  if (!process.env.NEXT_PUBLIC_API_URL && process.env.NODE_ENV === "production") {
    return <LandingPage content={fallbackContent} />;
  }

  let content = fallbackContent;
  try {
    content = await getContent();
  } catch {
    content = fallbackContent;
  }
  return <LandingPage content={content} />;
}
