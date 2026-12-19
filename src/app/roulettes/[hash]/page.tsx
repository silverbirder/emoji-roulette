import { Roulette } from "@/components/roulette";
import { api } from "@/trpc/server";

type Props = {
  params: Promise<{ hash: string }>;
};
export default async function Home({ params }: Props) {
  const roulette = await api.roulette.getRouletteByHash({
    hash: (await params).hash,
  });

  return <Roulette roulette={roulette} />;
}
