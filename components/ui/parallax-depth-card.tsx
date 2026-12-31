"use client";
/* SPDX-License-Identifier: MIT
MIT License

Copyright (c) 2026 Yugha S. (Spy UI) — original portions and modifications only

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Code-only license; third-party assets and trademark rights are excluded.
*/
// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

export function ParallaxDepthCard({ children, bgUrl, className = "" }: { children: React.ReactNode, bgUrl: string, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

  const bgX = useMotionTemplate`${mouseXSpring}px`;
  const bgY = useMotionTemplate`${mouseYSpring}px`;
  
  // Text moves in opposite direction
  const textX = useMotionTemplate`calc(-1 * ${mouseXSpring}px * 1.5)`;
  const textY = useMotionTemplate`calc(-1 * ${mouseYSpring}px * 1.5)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Max movement is 20px
    x.set((mouseX / width - 0.5) * 30);
    y.set((mouseY / height - 0.5) * 30);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl ${className}`}
    >
      {/* Background Image that pans */}
      <motion.div
        className="absolute -inset-[40px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${bgUrl})`,
          x: bgX,
          y: bgY,
        }}
      />
      
      {/* Shadow overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      {/* Foreground Content */}
      <motion.div 
        className="absolute inset-0 p-8 flex flex-col justify-end"
        style={{ x: textX, y: textY }}
      >
        {children}
      </motion.div>
    </div>
  );
}


export default ParallaxDepthCard;
