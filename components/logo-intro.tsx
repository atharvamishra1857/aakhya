"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const parts = ["inset(0 0 37% 0)", "inset(63% 0 10% 0)", "inset(90% 0 0 0)"];

export default function LogoIntro() {
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem("introSeen")) return setShow(false);

    const ctx = gsap.context(() => {
      gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("introSeen", "1");
          setShow(false);
        },
      })
        .fromTo(".part", { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.35, ease: "power3.out" })
        .to(root.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "+=0.5");
    }, root);
    return () => ctx.revert();
  }, []);

  if (!show) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#59362e]">
      <div className="relative w-[min(75vw,55vh,520px)] aspect-[617/663]">
        {parts.map((clipPath) => (
          <img key={clipPath} src="/aakhya-logo2.png" alt="" style={{ clipPath }}
            className="part absolute inset-0 w-full h-full opacity-0" />
        ))}
      </div>
    </div>
  );
}