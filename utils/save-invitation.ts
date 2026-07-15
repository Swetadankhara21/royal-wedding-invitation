import type { WeddingData } from '@/data/wedding';

export function downloadInvitationSvg(data: WeddingData) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1400" height="2000" viewBox="0 0 1400 2000">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7B1113"/>
        <stop offset="100%" stop-color="#130B0A"/>
      </linearGradient>
      <radialGradient id="gold" cx="50%" cy="10%" r="80%">
        <stop offset="0%" stop-color="#FFD978" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
      </radialGradient>
      <pattern id="pattern" width="80" height="80" patternUnits="userSpaceOnUse">
        <circle cx="10" cy="10" r="1.5" fill="rgba(255,248,238,0.25)" />
        <circle cx="50" cy="30" r="1.2" fill="rgba(212,175,55,0.25)" />
      </pattern>
    </defs>
    <rect width="1400" height="2000" fill="url(#bg)"/>
    <rect width="1400" height="2000" fill="url(#pattern)" opacity="0.9"/>
    <ellipse cx="700" cy="250" rx="520" ry="260" fill="url(#gold)" opacity="0.8"/>
    <rect x="90" y="90" width="1220" height="1820" rx="48" fill="none" stroke="#D4AF37" stroke-width="4"/>
    <rect x="120" y="120" width="1160" height="1760" rx="36" fill="rgba(255,248,238,0.06)" stroke="rgba(255,248,238,0.15)"/>
    <text x="700" y="250" text-anchor="middle" fill="#FFF8EE" font-size="70" font-family="Georgia, serif">॥ श्री गणेशाय नमः ॥</text>
    <text x="700" y="400" text-anchor="middle" fill="#D4AF37" font-size="78" font-family="Georgia, serif">${data.couple.brideName} &amp; ${data.couple.groomName}</text>
    <text x="700" y="470" text-anchor="middle" fill="#FFF8EE" font-size="26" font-family="Arial, sans-serif">${data.couple.brideFullName}</text>
    <text x="700" y="510" text-anchor="middle" fill="#FFF8EE" font-size="26" font-family="Arial, sans-serif">${data.couple.groomFullName}</text>
    <text x="700" y="580" text-anchor="middle" fill="#F7E8BC" font-size="22" font-family="Arial, sans-serif">D/o ${data.family.brideFather} &amp; ${data.family.brideMother}</text>
    <text x="700" y="660" text-anchor="middle" fill="#FFF8EE" font-size="28" font-family="Arial, sans-serif">${data.family.name}</text>
    <text x="700" y="720" text-anchor="middle" fill="#D4AF37" font-size="38" font-family="Arial, sans-serif">${data.couple.weddingDate}</text>
    <text x="700" y="800" text-anchor="middle" fill="#FFF8EE" font-size="24" font-family="Arial, sans-serif">${data.venue.fullAddress}</text>
    <text x="700" y="900" text-anchor="middle" fill="#FFF8EE" font-size="26" font-family="Arial, sans-serif">${data.intro.shloka}</text>
    <text x="700" y="980" text-anchor="middle" fill="#F7E8BC" font-size="22" font-family="Arial, sans-serif">${data.intro.meaning}</text>
    <text x="700" y="1180" text-anchor="middle" fill="#D4AF37" font-size="44" font-family="Georgia, serif">Wedding Functions</text>
    ${data.timeline
      .map(
        (item, index) => `
        <rect x="180" y="${1240 + index * 150}" width="1040" height="120" rx="24" fill="rgba(255,248,238,0.08)" stroke="rgba(212,175,55,0.4)"/>
        <text x="220" y="${1300 + index * 150}" fill="#FFF8EE" font-size="24" font-family="Arial, sans-serif">${item.name}</text>
        <text x="220" y="${1335 + index * 150}" fill="#F7E8BC" font-size="18" font-family="Arial, sans-serif">${item.date} • ${item.time}</text>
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
