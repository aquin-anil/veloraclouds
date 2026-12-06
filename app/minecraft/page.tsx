import type { Metadata } from "next";
import { GamePage } from "@/components/game-page";
export const metadata: Metadata = { title: "Minecraft server hosting", description: "Minecraft Java and Bedrock server hosting with mod and plugin installers, NVMe storage and DDoS protection in India, Singapore and Dubai. From ₹25 a month.", alternates: { canonical: "/minecraft/" } };
export default function Page() {
  return <GamePage id="minecraft" title={<>Your world, <em>always</em> loaded.</>} lede="Java and Bedrock servers with one-click mod and plugin installers, version switching and a live console. Start on a budget plan and grow when your community does." features={["Java and Bedrock", "Mod and plugin installers", "Version changer", "Votifier test tool"]} />;
}
