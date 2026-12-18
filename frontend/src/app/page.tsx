import { LandingPage } from "@/components/LandingPage";
import { readContentFile } from "@/lib/content-file";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await readContentFile();
  return <LandingPage content={content} />;
}
