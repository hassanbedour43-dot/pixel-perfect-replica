import { altFor, type Lang, type Project } from "@/content/site";
import { MotionVideo } from "./MotionVideo";
import { Picture, naturalWidth, ratioOf } from "./Picture";

/** Rows sit side by side at matching heights (no cropping); phones stack them. */
export function Gallery({ project, lang }: { project: Project; lang: Lang }) {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {project.gallery.map((row, i) => {
        if ("video" in row) {
          return (
            <div key={`video-${i}`} className="py-6 md:py-12">
              <MotionVideo lang={lang} />
            </div>
          );
        }
        const n = row.images.length;
        return (
          <div key={row.images.join()} className="flex flex-col gap-4 sm:flex-row md:gap-6">
            {row.images.map((name) => (
              <div
                key={name}
                className="mx-auto w-full min-w-0"
                // A lone image never stretches past its real size, so small files stay sharp.
                style={n === 1 ? { maxWidth: naturalWidth(name) } : { flex: `${ratioOf(name)} 1 0%` }}
              >
                <Picture
                  name={name}
                  alt={altFor(name, lang)}
                  sizes={n === 1 ? "(min-width: 1400px) 1320px, 100vw" : `(min-width: 640px) ${Math.round(100 / n)}vw, 100vw`}
                  className="fade-in block h-auto w-full bg-card"
                />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
