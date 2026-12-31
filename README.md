# Parallax Depth Card

A pointer-responsive card with opposing background and foreground motion.

[Live Spy UI demo](https://spyui.online/components/parallax-depth-card)

![Rendered showcase with original media](preview-loaded.png)

## Install

Prerequisites: React 19, Next.js App Router (or compatible client React setup), Tailwind CSS 4, shadcn/ui configuration with standard semantic color tokens.

From your existing shadcn project, install directly from this public GitHub repository:

```bash
npx shadcn@latest add spyui-library/parallax-depth-card/parallax-depth-card
```

Alternatively, use the published registry item URL:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/spyui-library/parallax-depth-card/main/r/parallax-depth-card.json
```

Or copy [the standalone source](components/ui/parallax-depth-card.tsx) into your configured components directory and install:

```bash
npm install framer-motion@15.0.4
```

## Usage

```tsx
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
```

Copy the included original `public/demo/` artwork and silent demo clip into your project, or substitute your own authorized image/video URLs.

## Props and behavior

children: React node; bgUrl: caller-supplied image URL; className: optional styling.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Source from Spy UI owner-authorized exact free component at f1621224; neutral release adaptations only. No independent third-party authorship claim is made. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.
