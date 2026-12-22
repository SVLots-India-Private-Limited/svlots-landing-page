import type { Metadata } from "next";
import {
  BuildClosing,
  BuildHero,
  BuildTalkToUs,
  Capabilities,
  Connected,
  Problem,
  Setup,
  Shells,
} from "@/components/build/sections";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SoftwareApplicationJsonLd } from "@/components/seo/json-ld";
import { site } from "@/lib/site";

const description = `${site.build.name} runs construction sites for contractors and developers: daily reports from a phone, material stock, supplier bills, labour contractors, expenses and petty cash, with an owner dashboard across every site.`;

export const metadata: Metadata = {
  title: `${site.build.name}: construction operations for contractors`,
  description,
  alternates: { canonical: "/build" },
  openGraph: { description },
  keywords: [
    "construction site management software India",
    "contractor daily report app",
    "site material ledger",
    "labour contractor payments",
    "layout development software",
    site.build.name,
  ],
};

/**
 * The SVLots Build story: the promise with the owner dashboard, the problem
 * on site, what it runs, the phone and desk shells, guided setup, how it joins
 * the rest of SVLots, and a conversation (Build is in a paid pilot, so there
 * is no open sign-up or price here). Copy lives in content/build.ts.
 */
export default function BuildPage() {
  return (
    <>
      <ScrollProgress />
      <SoftwareApplicationJsonLd
        name={site.build.name}
        path="/build"
        description={description}
      />
      <BuildHero />
      <Problem />
      <Capabilities />
      <Shells />
      <Setup />
      <Connected />
      <BuildTalkToUs />
      <BuildClosing />
    </>
  );
}
