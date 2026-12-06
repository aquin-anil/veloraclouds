import type { Metadata } from "next";
import { GamePage } from "@/components/game-page";
export const metadata: Metadata = { title: "Palworld server hosting", description: "Palworld dedicated server hosting with generous RAM for large bases, DDoS protection and a full control panel. From ₹360 a month.", alternates: { canonical: "/palworld/" } };
export default function Page() {
  return <GamePage id="palworld" title={<>Room for every <em>base.</em></>} lede="Palworld servers grow hungry as bases and Pals multiply. These plans give you the RAM and CPU headroom to keep the world smooth." features={["Large-RAM plans up to 48 GB", "Config editor", "Console and logs"]} />;
}
