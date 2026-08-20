import type { RefObject } from 'react';

/**
 * Renders the hidden <PrintableInvitation> card (see components/shared/printable-invitation.tsx)
 * to a canvas and saves it as a real, multi-page-safe PDF — including the actual
 * photos, not just decorative shapes. html2canvas/jsPDF are dynamically imported so
 * they don't add to the initial bundle; this only runs on click.
 */
export async function downloadInvitationPdf(cardRef: RefObject<HTMLElement | null>, filenameBase: string) {
  const node = cardRef.current;
  if (!node) {
    return;
  }

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import('html2canvas'), import('jspdf')]);

  // Make sure web fonts (Gujarati glyphs) and every photo are actually painted
  // before rasterizing, or html2canvas can capture a blank/fallback-font frame.
  await document.fonts.ready;
  const images = Array.from(node.querySelectorAll('img'));
  await Promise.all(
    images.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.addEventListener('load', () => resolve(), { once: true });
            img.addEventListener('error', () => resolve(), { once: true });
          }),
    ),
  );

  const canvas = await html2canvas(node as HTMLElement, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#F6F9F3',
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.92);

  // Size the PDF page to the card's own aspect ratio (capped to a sane max height,
  // in case content ever grows very long) rather than forcing a standard A4 page —
  // the card is one continuous design, not a print-ready multi-page document, so a
  // fixed A4 height would either crop it or leave a mostly-blank second page.
  const pdfWidth = 595; // pt, same width as A4 portrait
  const rawHeight = (canvas.height * pdfWidth) / canvas.width;
  const maxHeight = 842 * 4; // ~4 A4 pages' worth, well beyond any realistic content length
  const pdfHeight = Math.min(rawHeight, maxHeight);

  const pdf = new jsPDF({ orientation: 'p', unit: 'pt', format: [pdfWidth, pdfHeight] });
  pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, rawHeight);
  pdf.save(`${filenameBase}.pdf`);
}
