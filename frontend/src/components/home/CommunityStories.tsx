"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";

const examples = [
  { service: "Home cooking", person: "Resident", quote: "I'd like a cook who can prepare weekday lunches in my kitchen." },
  { service: "Kitchen cleaning", person: "Tenant", quote: "I'm looking for someone to deep clean the kitchen before we move in." },
  { service: "Electrical work", person: "Homeowner", quote: "I need an electrician to check the lights in our living room." },
  { service: "Property search", person: "House hunter", quote: "I'd like to talk to a local broker about flats close to my office." },
  { service: "Plumbing", person: "Resident", quote: "There's a leak under the sink. I'd like to arrange a visit." },
  { service: "Carpentry", person: "Tenant", quote: "I'm looking for a carpenter who can repair a loose cabinet door." },
];

export default function CommunityStories() {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const shouldPause = paused || hovered;
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const animations = useRef<Animation[]>([]);

  const syncPlayback = useEffectEvent(() => {
    for (const animation of animations.current) {
      if (shouldPause) animation.pause();
      else animation.play();
    }
  });

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function configureMotion() {
      animations.current.forEach(animation => animation.cancel());
      animations.current = [];

      if (preference.matches) return;
      tracks.current.forEach((track, row) => {
        if (!track) return;
        const animation = track.animate(
          [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
          { duration: 32000, iterations: Infinity, direction: row === 0 ? "normal" : "reverse" }
        );
        animations.current.push(animation);
      });
      syncPlayback();
    }
    configureMotion();
    preference.addEventListener("change", configureMotion);
    return () => {
      preference.removeEventListener("change", configureMotion);
      animations.current.forEach(animation => animation.cancel());
    };
  }, []);

  useEffect(() => {
    syncPlayback();
  }, [shouldPause]);

  return (
    <section aria-labelledby="community-heading" className="overflow-hidden bg-[#123967] py-14 text-white lg:py-20">
      <div className="mx-auto mb-8 flex max-w-[1240px] flex-wrap items-end justify-between gap-4 px-5 lg:px-8">
        <div>
          <h2 id="community-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">What neighbours are looking for</h2>
          <p className="mt-3 text-blue-100">Example requests for home services and local brokers.</p>
        </div>
        <button type="button" onClick={() => setPaused(value => !value)} className="rounded-full border border-blue-200 px-4 py-2 text-sm motion-reduce:hidden">
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
      </div>
      {[0, 1].map(row => (
        <div key={row} className="mt-4 overflow-hidden motion-reduce:overflow-x-auto">
          <div ref={element => { tracks.current[row] = element; }} className="flex w-max">
            {[0, 1].map(copy => (
              <div key={copy} aria-hidden={copy === 1 || undefined} className="flex gap-4 pr-4 motion-reduce:aria-hidden:hidden">
                {examples.map((_, i) => {
                  const index = (i + row * 3) % examples.length;
                  const example = examples[index];
                  return (
                    <article
                      key={example.service}
                      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
                      onPointerLeave={() => setHovered(false)}
                      onPointerCancel={() => setHovered(false)}
                      className="w-[min(82vw,22rem)] rounded-2xl bg-white p-6 text-slate-900">
                      <div className="flex items-center gap-3">
                        <Image src={`/images/community/avatar-${index % 3 + 1}.jpg`} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                        <div><h3 className="font-semibold">{example.service}</h3><p className="text-sm text-slate-600">{example.person}</p></div>
                      </div>
                      <p className="mt-4 text-base leading-6">{example.quote}</p>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
