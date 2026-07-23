import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import ServicesStack from "@/components/home/ServicesStack";
import WorkShowcase from "@/components/home/WorkShowcase";
import Stats from "@/components/home/Stats";
import Process from "@/components/home/Process";
import Team from "@/components/home/Team";
import Testimonials from "@/components/home/Testimonials";
import Marquee from "@/components/anim/Marquee";
import { capabilities } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />

      <Marquee className="border-y border-line py-5" speed={28}>
        {capabilities.map((c) => (
          <span
            key={c}
            className="mx-8 flex items-center gap-8 font-display text-2xl font-semibold uppercase tracking-tight text-bone/50">
            <span aria-hidden className="text-sm text-sky">
              ✦
            </span>
            {c}
          </span>
        ))}
      </Marquee>

      <Manifesto />
      <ServicesStack />
      <WorkShowcase />
      <Stats />
      <Process />
      <Team />
      <Testimonials />
    </>
  );
}
