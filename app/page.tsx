import type { Metadata } from "next";
import { Audiences } from "@/components/sections/audiences";
import { Closing } from "@/components/sections/closing";
import { Engine } from "@/components/sections/engine";
import { Hero } from "@/components/sections/hero";
import { Lifecycle } from "@/components/sections/lifecycle";
import { LandWatch } from "@/components/sections/land-watch";
import { Platform } from "@/components/sections/platform";
import { RecordSheet } from "@/components/sections/record-sheet";
import { Statement } from "@/components/sections/statement";

const description =
  "Know the land before the money moves. Then carry the same property record through field insights, construction, sale and care in SVLots software.";

export const metadata: Metadata = {
  description,
  alternates: { canonical: "/" },
  openGraph: { description },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Engine />
      <RecordSheet />
      <Statement />
      <Lifecycle />
      <Audiences />
      <LandWatch />
      <Platform />
      <Closing />
    </>
  );
}
