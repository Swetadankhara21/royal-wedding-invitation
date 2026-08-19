import type { WeddingData } from '@/data/wedding';

export function downloadInvitationSvg(data: WeddingData) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1400" height="2000" viewBox="0 0 1400 2000">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F6F9F3"/>
        <stop offset="100%" stop-color="#E9EFE3"/>
      </linearGradient>
      <radialGradient id="gold" cx="50%" cy="10%" r="80%">
        <stop offset="0%" stop-color="#E9DAB2" stop-opacity="0.6"/>
        <stop offset="100%" stop-color="#C6A255" stop-opacity="0"/>
      </radialGradient>
      <pattern id="pattern" width="80" height="80" patternUnits="userSpaceOnUse">
        <circle cx="10" cy="10" r="1.5" fill="rgba(198,162,85,0.3)" />
        <circle cx="50" cy="30" r="1.2" fill="rgba(44,89,69,0.15)" />
      </pattern>
    </defs>
    <rect width="1400" height="2000" fill="url(#bg)"/>
    <rect width="1400" height="2000" fill="url(#pattern)" opacity="0.9"/>
    <ellipse cx="700" cy="250" rx="520" ry="260" fill="url(#gold)" opacity="0.8"/>
    <rect x="90" y="90" width="1220" height="1820" rx="48" fill="none" stroke="#C6A255" stroke-width="4"/>
    <rect x="120" y="120" width="1160" height="1760" rx="36" fill="rgba(255,255,255,0.5)" stroke="rgba(44,89,69,0.2)"/>
    <text x="700" y="250" text-anchor="middle" fill="#2C5945" font-size="70" font-family="Noto Serif Gujarati, Shruti, Georgia, serif">॥ શ્રી ગણેશાય નમઃ ॥</text>
    <text x="700" y="400" text-anchor="middle" fill="#2C5945" font-size="78" font-family="Noto Serif Gujarati, Shruti, Georgia, serif">${data.couple.brideName} અને ${data.couple.groomName}</text>
    <text x="700" y="470" text-anchor="middle" fill="#182420" font-size="26" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${data.couple.brideFullName}</text>
    <text x="700" y="510" text-anchor="middle" fill="#182420" font-size="26" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${data.couple.groomFullName}</text>
    <text x="700" y="580" text-anchor="middle" fill="#182420" font-size="22" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">પુત્રી ${data.family.brideFather} અને ${data.family.brideMother}</text>
    <text x="700" y="660" text-anchor="middle" fill="#2C5945" font-size="28" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${data.family.name}</text>
    <text x="700" y="720" text-anchor="middle" fill="#2C5945" font-size="38" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${data.couple.weddingDate}</text>
    <text x="700" y="800" text-anchor="middle" fill="#182420" font-size="24" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${data.venue.fullAddress}</text>
    <text x="700" y="900" text-anchor="middle" fill="#182420" font-size="26" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${data.intro.shloka}</text>
    <text x="700" y="980" text-anchor="middle" fill="#182420" font-size="22" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${data.intro.meaning}</text>
    <text x="700" y="1180" text-anchor="middle" fill="#2C5945" font-size="44" font-family="Noto Serif Gujarati, Shruti, Georgia, serif">લગ્ન કાર્યક્રમો</text>
    ${data.timeline
      .map(
        (item, index) => `
        <rect x="180" y="${1240 + index * 150}" width="1040" height="120" rx="24" fill="rgba(255,255,255,0.55)" stroke="rgba(198,162,85,0.4)"/>
        <text x="220" y="${1300 + index * 150}" fill="#2C5945" font-size="24" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${item.name}</text>
        <text x="220" y="${1335 + index * 150}" fill="#182420" font-size="18" font-family="Noto Sans Gujarati, Shruti, Arial, sans-serif">${item.date} • ${item.time}</text>
      `,
      )
      .join('')}
  </svg>`;

  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${data.brand.invitationTitle.replace(/\s+/g, '-').toLowerCase()}.svg`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
