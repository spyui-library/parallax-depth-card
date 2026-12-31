import ParallaxDepthCard from "@/components/ui/parallax-depth-card";

export default function Example() {
  return <main className="grid min-h-screen place-items-center bg-zinc-100 p-8">
    <ParallaxDepthCard bgUrl="/demo/parallax-depth-card/depth.svg" className="max-w-lg">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Explore the valley</p>
      <h2 className="text-4xl font-bold text-white">Depth in motion</h2>
      <p className="mt-2 text-white/80">Move your pointer to explore.</p>
    </ParallaxDepthCard>
  </main>;
}
