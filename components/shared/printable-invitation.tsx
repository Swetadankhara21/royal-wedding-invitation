import type { Ref } from 'react';
import type { WeddingData } from '@/data/wedding';

type PrintableInvitationProps = {
  data: WeddingData;
  ref?: Ref<HTMLDivElement>;
};

/**
 * A self-contained, always-mounted (but visually off-screen) "print card" used only
 * as the source element for the downloadable PDF (see utils/save-invitation.ts).
 *
 * It's plain HTML/CSS rendered with real <img> photos and real Gujarati text, then
 * rasterized via html2canvas — jsPDF's own text renderer has no Gujarati glyphs, so
 * this is the only reliable way to get correctly-shaped Gujarati script and actual
 * photos (rather than just decorative shapes) into the downloaded file.
 *
 * Fixed pixel width so the exported PDF has a consistent, predictable layout
 * regardless of the visitor's actual screen size.
 */
export function PrintableInvitation({ data, ref }: PrintableInvitationProps) {
  return (
    <div
      ref={ref}
      style={{ width: 900, fontFamily: "'Noto Serif Gujarati', 'Noto Sans Gujarati', Georgia, serif" }}
      className="bg-[#F6F9F3] text-[#182420]"
    >
      <div className="relative border-[10px] border-double border-[#C6A255] bg-[#F6F9F3] p-10">
        <div className="rounded-[1.5rem] border border-[#C6A255]/60 bg-white/40 p-8">
          {/* Header */}
          <div className="flex flex-col items-center text-center">
            <img
              src="/wedding/ganpati-bapa.jpg"
              alt="ભગવાન ગણેશ"
              className="h-24 w-24 rounded-full border-4 border-[#C6A255] object-cover shadow-md"
            />
            <p className="mt-4 text-2xl text-[#2C5945]">॥ શ્રી ગણેશાય નમઃ ॥</p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#182420]/75">{data.intro.shloka}</p>
          </div>

          {/* Names */}
          <div className="mt-8 text-center">
            <p className="text-5xl font-semibold text-[#2C5945]">
              {data.couple.brideName} અને {data.couple.groomName}
            </p>
            <p className="mt-2 text-base text-[#182420]/80">
              {data.couple.brideFullName} · {data.couple.groomFullName}
            </p>
            <p className="mt-1 text-sm uppercase tracking-wide text-[#C6A255]">{data.couple.tagline}</p>
          </div>

          {/* Invitation paragraph */}
          <p className="mx-auto mt-6 max-w-2xl text-center text-[15px] leading-7 text-[#182420]/85">
            સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવીની અસીમ કૃપાથી, {data.family.hometown} નિવાસી (હાલ{' '}
            {data.venue.city}) {data.family.name} ના લાડકવાયી પુત્રી {data.couple.brideName} ના શુભ લગ્ન{' '}
            {data.couple.groomName} સાથે નિર્ધાર્યા છે.
          </p>

          {/* Date + venue */}
          <div className="mx-auto mt-6 flex max-w-xl items-stretch justify-center gap-4">
            <div className="flex-1 rounded-xl border border-[#2C5945]/15 bg-[#2C5945]/5 p-4 text-center">
              <p className="text-[11px] uppercase tracking-wide text-[#2C5945]">લગ્નની તારીખ</p>
              <p className="mt-1 text-lg font-semibold text-[#182420]">{data.couple.weddingDate}</p>
            </div>
            <div className="flex-1 rounded-xl border border-[#2C5945]/15 bg-[#2C5945]/5 p-4 text-center">
              <p className="text-[11px] uppercase tracking-wide text-[#2C5945]">સ્થળ</p>
              <p className="mt-1 text-lg font-semibold text-[#182420]">{data.venue.name}, {data.venue.city}</p>
            </div>
          </div>

          {/* Blessings */}
          <p className="mt-10 text-center text-2xl text-[#2C5945]">॥ પવિત્ર કૃપા ॥</p>
          <div className="mt-4 flex justify-center gap-6">
            {data.blessings.map((blessing) => (
              <div key={blessing.title} className="w-64 overflow-hidden rounded-2xl border border-[#C6A255]/50 bg-white/60">
                <img src={blessing.image[0]} alt={blessing.title} className="h-40 w-full object-cover" />
                <div className="p-3">
                  <p className="text-lg text-[#2C5945]">{blessing.title}</p>
                  <p className="mt-1 text-[12px] leading-5 text-[#182420]/75">{blessing.message}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <p className="mt-10 text-center text-2xl text-[#2C5945]">॥ લગ્ન કાર્યક્રમો ॥</p>
          <div className="mt-4 space-y-3">
            {data.timeline.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-[#C6A255]/40 bg-white/50 px-5 py-3"
              >
                <div>
                  <p className="text-base font-semibold text-[#2C5945]">
                    {String(index + 1).padStart(2, '0')}. {item.name}
                  </p>
                  <p className="text-[12px] text-[#182420]/70">{item.venueName}, {item.venueCity}</p>
                </div>
                <div className="text-right text-[12px] text-[#182420]/80">
                  <p>{item.date}</p>
                  <p>{item.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-10 border-t border-[#C6A255]/40 pt-6 text-center">
            <p className="text-lg text-[#2C5945]">તમારી હાજરી પ્રકાશ, હૂંફ અને આશીર્વાદ લાવે.</p>
            <p className="mt-2 text-sm text-[#182420]/70">
              {data.family.name} તરફથી સ્નેહપૂર્વક — {data.family.brideFather} અને {data.family.brideMother}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
