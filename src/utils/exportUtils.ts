import { jsPDF } from 'jspdf';
import { UIStrings } from '../data/uiStrings';
import { AppState, FutureSelfLetter, VisionItem } from '../types';

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4
): string[] {
  const words = text.trim().split(/\s+/);
  if (!words.length || !words[0]) return [];
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (lines.length >= maxLines) {
        const last = lines[maxLines - 1];
        lines[maxLines - 1] = last.length > 3 ? `${last.slice(0, -1)}…` : last;
        return lines;
      }
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function renderVisionBoardCanvas(
  title: string,
  items: VisionItem[],
  strings: UIStrings
): Promise<HTMLCanvasElement> {
  const width = 1800;
  const cols = items.length <= 2 ? Math.max(1, items.length) : 3;
  const rows = Math.max(1, Math.ceil(items.length / cols));
  const padding = 72;
  const gap = 36;
  const headerH = 190;
  const footerH = 90;
  const cardW = (width - padding * 2 - gap * (cols - 1)) / cols;
  const cardH = 440;
  const height = Math.max(1080, headerH + rows * cardH + (rows - 1) * gap + footerH + padding);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#070B18');
  bg.addColorStop(0.55, '#0F1830');
  bg.addColorStop(1, '#1A1632');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle gold horizon glow
  const glow = ctx.createRadialGradient(width * 0.5, 40, 20, width * 0.5, 40, 760);
  glow.addColorStop(0, 'rgba(212, 175, 106, 0.22)');
  glow.addColorStop(1, 'rgba(212, 175, 106, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, 420);

  // Header
  ctx.fillStyle = '#D4AF6A';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('2027  ·  MY2027VISION', width / 2, 78);

  ctx.fillStyle = '#F4F1EA';
  ctx.font = '700 58px "Playfair Display", Georgia, sans-serif';
  ctx.fillText(title || 'My 2027 Vision Board', width / 2, 144);

  ctx.strokeStyle = 'rgba(212, 175, 106, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padding, 176);
  ctx.lineTo(width - padding, 176);
  ctx.stroke();

  const images = await Promise.all(items.map((item) => loadImage(item.imageUrl)));

  items.forEach((item, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = padding + col * (cardW + gap);
    const y = headerH + 30 + row * (cardH + gap);

    ctx.save();
    drawRoundedRect(ctx, x, y, cardW, cardH, 20);
    ctx.clip();

    const img = images[idx];
    const imgH = 220;
    if (img) {
      const scale = Math.max(cardW / img.width, imgH / img.height);
      const sw = cardW / scale;
      const sh = imgH / scale;
      const sx = (img.width - sw) / 2;
      const sy = (img.height - sh) / 2;
      ctx.drawImage(img, sx, sy, sw, sh, x, y, cardW, imgH);
      const scrim = ctx.createLinearGradient(0, y + imgH - 80, 0, y + imgH);
      scrim.addColorStop(0, 'rgba(13, 20, 40, 0)');
      scrim.addColorStop(1, 'rgba(13, 20, 40, 0.95)');
      ctx.fillStyle = scrim;
      ctx.fillRect(x, y + imgH - 80, cardW, 80);
    } else {
      const cardGrad = ctx.createLinearGradient(x, y, x + cardW, y + imgH);
      cardGrad.addColorStop(0, '#1B2848');
      cardGrad.addColorStop(1, '#2E254D');
      ctx.fillStyle = cardGrad;
      ctx.fillRect(x, y, cardW, imgH);
      ctx.fillStyle = 'rgba(212, 175, 106, 0.25)';
      ctx.font = '600 72px "Playfair Display", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('2027', x + cardW / 2, y + imgH / 2 + 24);
    }

    ctx.fillStyle = '#0D1428';
    ctx.fillRect(x, y + imgH, cardW, cardH - imgH);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#D4AF6A';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(strings.categories[item.category], x + 26, y + imgH + 34);

    ctx.fillStyle = '#F4F1EA';
    ctx.font = '700 28px "Playfair Display", Georgia, sans-serif';
    const titleLines = wrapText(ctx, item.title, cardW - 52, 2);
    titleLines.forEach((line, lIdx) => {
      ctx.fillText(line, x + 26, y + imgH + 74 + lIdx * 34);
    });

    const afterTitleY = y + imgH + 78 + titleLines.length * 34;
    if (item.milestone) {
      ctx.fillStyle = '#B8C1D6';
      ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
      const msLines = wrapText(ctx, item.milestone, cardW - 52, 2);
      msLines.forEach((line, lIdx) => {
        ctx.fillText(line, x + 26, afterTitleY + lIdx * 26);
      });
    }

    if (item.quote) {
      ctx.fillStyle = '#9BA5BE';
      ctx.font = 'italic 18px "Playfair Display", Georgia, serif';
      const qLines = wrapText(ctx, `“${item.quote}”`, cardW - 52, 2);
      qLines.forEach((line, lIdx) => {
        ctx.fillText(line, x + 26, y + cardH - 48 + lIdx * 23);
      });
    }

    ctx.restore();

    ctx.strokeStyle = 'rgba(212, 175, 106, 0.28)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, x, y, cardW, cardH, 20);
    ctx.stroke();
  });

  // Footer
  ctx.fillStyle = '#8F9AB5';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    `${strings.appName}  ·  ${strings.tagline}  ·  ${new Date().toLocaleDateString()}`,
    width / 2,
    height - 38
  );

  return canvas;
}

export async function exportVisionBoardPng(
  title: string,
  items: VisionItem[],
  strings: UIStrings
): Promise<void> {
  const canvas = await renderVisionBoardCanvas(title, items, strings);
  canvas.toBlob((blob) => {
    if (blob) triggerDownload(blob, 'My2027Vision-Board.png');
  }, 'image/png');
}

export async function exportVisionBoardPdf(
  title: string,
  items: VisionItem[],
  strings: UIStrings
): Promise<void> {
  const canvas = await renderVisionBoardCanvas(title, items, strings);
  const imgData = canvas.toDataURL('image/png');
  const orientation = canvas.width >= canvas.height ? 'landscape' : 'portrait';
  const pdf = new jsPDF({
    orientation,
    unit: 'px',
    format: [canvas.width, canvas.height],
  });
  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
  pdf.save('My2027Vision-Board.pdf');
}

function renderDocumentPagesToPdf(
  heading: string,
  subtitle: string,
  sections: { heading: string; lines: string[] }[],
  filename: string
): void {
  const pageW = 1240;
  const pageH = 1754;
  const margin = 90;
  const contentW = pageW - margin * 2;
  const maxY = pageH - 110;

  const canvases: HTMLCanvasElement[] = [];
  let canvas = document.createElement('canvas');
  canvas.width = pageW;
  canvas.height = pageH;
  let ctx = canvas.getContext('2d')!;

  const paintPageFrame = (pageIndex: number) => {
    ctx.fillStyle = '#0A1021';
    ctx.fillRect(0, 0, pageW, pageH);
    ctx.strokeStyle = 'rgba(212, 175, 106, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, pageW - 84, pageH - 84);
    ctx.fillStyle = '#8C96B0';
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`My2027Vision  ·  Page ${pageIndex + 1}`, pageW / 2, pageH - 64);
    ctx.textAlign = 'left';
  };

  paintPageFrame(0);
  let y = 135;

  ctx.fillStyle = '#D4AF6A';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('MY2027VISION  ·  PRIVATE LOCAL EXPORT', margin, y);
  y += 56;

  ctx.fillStyle = '#F4F1EA';
  ctx.font = '700 48px "Playfair Display", Georgia, sans-serif';
  const headLines = wrapText(ctx, heading, contentW, 2);
  headLines.forEach((l) => {
    ctx.fillText(l, margin, y);
    y += 58;
  });

  if (subtitle) {
    ctx.fillStyle = '#A7B1C9';
    ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subtitle, margin, y);
    y += 42;
  }

  ctx.strokeStyle = 'rgba(212, 175, 106, 0.45)';
  ctx.beginPath();
  ctx.moveTo(margin, y);
  ctx.lineTo(pageW - margin, y);
  ctx.stroke();
  y += 50;

  const ensureSpace = (needed: number) => {
    if (y + needed > maxY) {
      canvases.push(canvas);
      canvas = document.createElement('canvas');
      canvas.width = pageW;
      canvas.height = pageH;
      ctx = canvas.getContext('2d')!;
      paintPageFrame(canvases.length);
      y = 120;
    }
  };

  for (const sec of sections) {
    ensureSpace(80);
    ctx.fillStyle = '#D4AF6A';
    ctx.font = '700 28px "Playfair Display", Georgia, sans-serif';
    ctx.fillText(sec.heading, margin, y);
    y += 42;

    ctx.fillStyle = '#E8EBF2';
    ctx.font = '400 23px "Plus Jakarta Sans", sans-serif';
    for (const rawLine of sec.lines) {
      const wrapped = wrapText(ctx, rawLine, contentW, 20);
      for (const line of wrapped) {
        ensureSpace(38);
        ctx.fillText(line, margin, y);
        y += 34;
      }
      y += 8;
    }
    y += 28;
  }

  canvases.push(canvas);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });
  const pdfW = pdf.internal.pageSize.getWidth();
  const pdfH = pdf.internal.pageSize.getHeight();
  canvases.forEach((c, idx) => {
    if (idx > 0) pdf.addPage();
    pdf.addImage(c.toDataURL('image/png'), 'PNG', 0, 0, pdfW, pdfH);
  });
  pdf.save(filename);
}

export function exportGoalPlannerPdf(state: AppState, strings: UIStrings): void {
  const sections: { heading: string; lines: string[] }[] = [];

  for (let m = 0; m < 12; m++) {
    const goals = state.monthlyGoals.filter((g) => g.month === m);
    if (!goals.length) continue;
    sections.push({
      heading: `${strings.months[m]} 2027`,
      lines: goals.map(
        (g) =>
          `${g.completed ? '[✓]' : '[ ]'} ${g.title} — ${g.progress}%${g.deadline ? ` (${strings.common.deadline}: ${g.deadline})` : ''}`
      ),
    });
  }

  if (state.longTermGoals.length) {
    sections.push({
      heading: strings.longterm.heading,
      lines: state.longTermGoals.map(
        (g) =>
          `• [${g.horizon === '1year' ? '1Y' : g.horizon === '3year' ? '3Y' : '5Y'}] ${g.title} — ${g.progress}% (${g.targetDate})`
      ),
    });
  }

  if (!sections.length) {
    sections.push({
      heading: strings.common.emptyStateTitle,
      lines: ['No monthly or long-term goals have been added yet.'],
    });
  }

  renderDocumentPagesToPdf(
    '2027 Goal Planner',
    `${strings.tagline} · ${new Date().toLocaleDateString()}`,
    sections,
    'My2027Vision-Goal-Planner.pdf'
  );
}

export function exportLetterTxt(letter: FutureSelfLetter, strings: UIStrings): void {
  const content = [
    `${strings.appName} — ${strings.letter.heading}`,
    `${strings.letter.lastUpdated}: ${letter.updatedAt ? new Date(letter.updatedAt).toLocaleString() : new Date().toLocaleString()}`,
    '',
    `## ${strings.letter.mindsetLabel}`,
    letter.mindset || '—',
    '',
    `## ${strings.letter.dreamsLabel}`,
    letter.dreams || '—',
    '',
    `## ${strings.letter.expectationsLabel}`,
    letter.expectations || '—',
    '',
    `## ${strings.letter.promisesLabel}`,
    letter.promises || '—',
    '',
    `## ${strings.letter.achievementsLabel}`,
    letter.achievements || '—',
    '',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  triggerDownload(blob, 'My2027Vision-Future-Self-Letter.txt');
}

export function exportLetterPdf(letter: FutureSelfLetter, strings: UIStrings): void {
  const sections = [
    { heading: strings.letter.mindsetLabel, lines: [letter.mindset || '—'] },
    { heading: strings.letter.dreamsLabel, lines: [letter.dreams || '—'] },
    { heading: strings.letter.expectationsLabel, lines: [letter.expectations || '—'] },
    { heading: strings.letter.promisesLabel, lines: [letter.promises || '—'] },
    { heading: strings.letter.achievementsLabel, lines: [letter.achievements || '—'] },
  ];
  renderDocumentPagesToPdf(
    strings.letter.heading,
    new Date().toLocaleDateString(),
    sections,
    'My2027Vision-Future-Self-Letter.pdf'
  );
}

export function exportJsonBackup(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  triggerDownload(blob, `My2027Vision-Backup-${new Date().toISOString().slice(0, 10)}.json`);
}
