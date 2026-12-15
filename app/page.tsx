import Hero from "@/components/home/Hero";
import TentangSingkat from "@/components/home/TentangSingkat";
import ProyekUnggulan from "@/components/home/ProyekUnggulan";
import { getSettings } from "@/lib/settings";

export default async function HomePage() {
  const settings = await getSettings();
  return (
    <>
      <Hero settings={settings} />
      <TentangSingkat />
      <ProyekUnggulan />
    </>
  );
}