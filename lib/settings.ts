import { unstable_cache } from "next/cache";
import { prisma } from "./prisma";

export const getSettings = unstable_cache(
  async () => {
    const ada = await prisma.setting.findUnique({ where: { id: 1 } });
    if (ada) return ada;
    return prisma.setting.create({ data: { id: 1 } });
  },
  ["site-settings"],
  { revalidate: 60, tags: ["settings"] }
);