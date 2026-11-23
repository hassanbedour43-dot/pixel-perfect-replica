import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

import small from "@/assets/videos/ua-motion-540.mp4.asset.json";
import large from "@/assets/videos/ua-motion-1080.mp4.asset.json";
import { UI, type Lang } from "@/content/site";
import poster from "@/assets/media/ua-motion-poster.webp.asset.json";

/**
 * Muted, looping motion piece. Nothing but the still poster downloads until the
 * video is about to scroll into view; phones and data-saver get the light file.
 */
export function MotionVideo({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (!el.getAttribute("src")) {
            const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
              .connection;
            const light = window.matchMedia("(max-width: 767px)").matches || !!conn?.saveData;
            setSrc(light ? small.url : large.url);
          } else {
            el.play().catch(() => {});
          }
        } else {
          el.pause();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) el.play().catch(() => {});
  };

  return (
    <div className="relative mx-auto w-full max-w-[440px] overflow-hidden bg-card">
      <video
        ref={ref}
        src={src ?? undefined}
        poster={poster.url}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        width={1080}
        height={1920}
        className="block h-auto w-full"
        style={{ aspectRatio: "9 / 16" }}
      />
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? UI[lang].soundOn : UI[lang].soundOff}
        title={muted ? UI[lang].soundOn : UI[lang].soundOff}
        className="absolute bottom-4 end-4 grid size-11 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {muted ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
      </button>
    </div>
  );
}
