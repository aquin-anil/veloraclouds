import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap band">
      <p className="eyebrow">Error 404</p>
      <h1 className="display mt-6 text-[clamp(4rem,14vw,12rem)]">Off the <em className="text-accent">rack.</em></h1>
      <p className="lede mt-6">That page does not exist, or it moved. Try the pricing page or head home.</p>
      <div className="mt-10 flex flex-wrap gap-3"><Button href="/" arrow>Back home</Button><Button href="/pricing/" variant="ghost">Pricing</Button></div>
    </section>
  );
}
