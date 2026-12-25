import Link from 'next/link';
import { TRACKS, type Track } from '@/lib/tracks';

/* The switch between learning tracks. Sits above every library view so
   the two collections read as one archive with two wings, rather than
   two apps that happen to share a sidebar. */
export default function TrackTabs({ active }: { active: Track }) {
  const current = TRACKS.find(t => t.key === active) ?? TRACKS[0];

  return (
    <div className="mb-stack-md">
      <div className="flex flex-wrap gap-2 border-b border-subtle pb-3">
        {TRACKS.map(track => {
          const isActive = track.key === active;
          return (
            <Link
              key={track.key}
              href={track.href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-ui-label-bold text-ui-label-bold border transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-on-primary border-primary shadow-md'
                  : 'bg-parchment-surface text-on-surface-variant border-subtle hover:bg-surface-variant hover:text-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {track.icon}
              </span>
              {track.label}
            </Link>
          );
        })}
      </div>
      <p className="font-ui-label-md text-ui-label-md text-on-tertiary-container mt-3 max-w-3xl leading-relaxed">
        {current.blurb}
      </p>
    </div>
  );
}
