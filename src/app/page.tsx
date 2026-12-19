import { Suspense } from "react";
import { Roulette } from "@/components/roulette";

export default function Home() {
  return (
    <Suspense fallback={null}>
      <Roulette />
    </Suspense>
  );
}
