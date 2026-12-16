import { CONTEST_BANNER_URL } from '../data/mockData';
import type { ContestStatus } from '../types';

interface FlutterBannerPreviewProps {
  title: string;
  subject: string;
  classLevel?: string;
  dateTime: string;
  contestType: string;
  registered: number;
  capacity: number;
  status: ContestStatus | string;
  bannerUrl?: string;
}

export function FlutterBannerPreview({
  title,
  subject,
  classLevel,
  dateTime,
  contestType,
  registered,
  capacity,
  status,
  bannerUrl,
}: FlutterBannerPreviewProps) {
  const slotsLeft = Math.max(0, capacity - registered);
  const fillPct = capacity > 0 ? Math.min(100, Math.round((registered / capacity) * 100)) : 0;

  return (
    <div className="w-full max-w-[360px] rounded-2xl border-2 border-[#2A2D4A] bg-[#0D0E1B] text-white p-3.5 shadow-2xl flex flex-col gap-3">
      {/* App Status Header */}
      <div className="flex items-center justify-between text-[11px] text-[#9CA3AF] px-1">
        <span className="inline-flex items-center gap-1.5 font-medium text-white">
          <span className="w-2 h-2 rounded-full bg-[#A855F7]" />
          SkillVerse Flutter App
        </span>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#181A2E] border border-white/10 text-[#38BDF8]">
          Home Carousel
        </span>
      </div>

      {/* Sliding Banner Card matching Flutter #181A2E surface */}
      <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#181A2E] flex flex-col">
        <div className="relative h-32">
          <img
            src={bannerUrl || CONTEST_BANNER_URL}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E1B] via-[#0D0E1B]/55 to-transparent p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#10B981] text-[#002114]">
                {status}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#181A2E]/90 text-white border border-white/15">
                {contestType}
              </span>
            </div>
            <div>
              <p className="text-[11px] text-[#38BDF8] font-semibold">
                {subject}
                {classLevel ? ` • ${classLevel}` : ''}
              </p>
              <h4 className="font-headline text-title-md text-white leading-tight line-clamp-1">
                {title}
              </h4>
            </div>
          </div>
        </div>

        <div className="p-3.5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-[11px] text-[#9CA3AF] tabular-nums">
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-[#A855F7]">schedule</span>
              {dateTime}
            </span>
            <span className="text-white font-medium">
              {slotsLeft} {slotsLeft === 1 ? 'slot' : 'slots'} left
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#252845] overflow-hidden">
            <div
              style={{ width: `${fillPct}%` }}
              className="h-full bg-gradient-to-r from-[#38BDF8] to-[#A855F7] rounded-full transition-all duration-300"
            />
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="text-[11px] text-[#9CA3AF] tabular-nums">
              {registered} / {capacity} Joined
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white text-label-sm font-semibold shadow-sm">
              View &amp; Join
            </span>
          </div>
        </div>
      </div>

      {/* Carousel Dots */}
      <div className="flex items-center justify-center gap-1.5 pb-0.5" aria-hidden="true">
        <span className="w-5 h-1.5 rounded-full bg-[#A855F7]" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
      </div>
    </div>
  );
}
