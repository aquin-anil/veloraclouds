import type { Metadata } from "next";
import { GamePage } from "@/components/game-page";
export const metadata: Metadata = { title: "Hytale server hosting", description: "Hytale server hosting on AMD EPYC with a full control panel and DDoS protection. From ₹210 a month.", alternates: { canonical: "/hytale/" } };
export default function Page() {
  return <GamePage id="hytale" title={<>Ready for the <em>first</em> adventure.</>} lede="Dedicated resources for Hytale worlds, minigame networks and community servers, with the same panel as every other game we host." features={["AMD EPYC processors", "Config editor", "Console and logs"]} />;
}
