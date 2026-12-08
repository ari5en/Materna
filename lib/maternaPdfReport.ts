import { calculatePostpartumAge, formatDuration } from '@/lib/utils';

export interface MaternaPdfExportData {
  exportedAt: string;
  email: string | null;
  profile: {
    full_name?: string | null;
    baby_name?: string | null;
    baby_birth_date?: string | null;
    baby_weight_lbs?: number | null;
    baby_length_in?: number | null;
  } | null;
  babyLogs: Array<{
    timestamp: string;
    log_type: string;
    details?: {
      side?: string;
      duration_mins?: number;
      amount_ml?: number;
      type?: string;
      notes?: string;
    } | null;
  }>;
  moodLogs: Array<{
    logged_date: string;
    score: number;
    tags?: string[] | null;
    notes?: string | null;
  }>;
  recoveryLogs: Array<{
    logged_date: string;
    water_glasses?: number | null;
    completed_exercises?: string[] | null;
  }>;
  growthMeasurements: Array<{
    measured_on: string;
    weight_lbs?: number | null;
    length_in?: number | null;
  }>;
}

const PAGE_W = 612; // US Letter width (pt)
const PAGE_H = 792; // US Letter height (pt)
const MARGIN_X = 44;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const BOTTOM_LIMIT = 56;

const MOOD_LABELS: Record<number, string> = {
  1: 'Depleted',
  2: 'Fragile',
  3: 'Balanced',
  4: 'Grounded',
  5: 'Joyful',
};

/**
 * Converts Unicode typography to clean WinAnsi-safe ASCII for built-in PDF fonts
 * and escapes PDF literal string delimiters.
 */
function pdfText(input: string | number | null | undefined): string {
  const raw = String(input ?? '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '*')
    .replace(/\u00B7/g, '|')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return raw.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function rgb(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return `${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)}`;
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return ['-'];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word.length > maxChars ? word.slice(0, maxChars - 1) + '-' : word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word.length > maxChars ? word.slice(0, maxChars - 1) + '-' : word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 16);
  const datePart = d.toISOString().slice(0, 10);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${datePart} ${hh}:${mm}`;
}

class MaternaPdfBuilder {
  private pages: string[][] = [];
  private ops: string[] = [];
  private y = PAGE_H - 44;
  private reportTitle: string;
  private exportedDate: string;

  constructor(reportTitle: string, exportedDate: string) {
    this.reportTitle = reportTitle;
    this.exportedDate = exportedDate;
    this.pages.push(this.ops);
  }

  get cursorY(): number {
    return this.y;
  }

  set cursorY(val: number) {
    this.y = val;
  }

  ensureSpace(neededHeight: number) {
    if (this.y - neededHeight < BOTTOM_LIMIT) {
      this.newPage();
    }
  }

  newPage() {
    this.ops = [];
    this.pages.push(this.ops);
    this.y = PAGE_H - 44;

    // Subtle running top bar on continuation pages
    this.fillRect(0, PAGE_H - 6, PAGE_W, 6, '#9E4875');
    this.drawText('MATERNA', MARGIN_X, PAGE_H - 28, 10, 'F3', '#9E4875');
    this.drawText(this.reportTitle, MARGIN_X + 62, PAGE_H - 28, 8.5, 'F1', '#7A617D');
    this.drawText(`Exported ${this.exportedDate}`, PAGE_W - MARGIN_X - 96, PAGE_H - 28, 8, 'F1', '#8C728C');
    this.drawLine(MARGIN_X, PAGE_H - 36, PAGE_W - MARGIN_X, PAGE_H - 36, '#EFE3EE', 0.8);
    this.y = PAGE_H - 54;
  }

  fillRect(x: number, y: number, w: number, h: number, fillHex: string) {
    this.ops.push(`q ${rgb(fillHex)} rg ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f Q`);
  }

  strokeRect(x: number, y: number, w: number, h: number, strokeHex: string, lineWidth = 0.75) {
    this.ops.push(
      `q ${rgb(strokeHex)} RG ${lineWidth} w ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re S Q`
    );
  }

  box(x: number, y: number, w: number, h: number, fillHex: string, strokeHex?: string) {
    this.fillRect(x, y, w, h, fillHex);
    if (strokeHex) this.strokeRect(x, y, w, h, strokeHex, 0.75);
  }

  drawLine(x1: number, y1: number, x2: number, y2: number, strokeHex: string, lineWidth = 0.75) {
    this.ops.push(
      `q ${rgb(strokeHex)} RG ${lineWidth} w ${x1.toFixed(1)} ${y1.toFixed(1)} m ${x2.toFixed(1)} ${y2.toFixed(1)} l S Q`
    );
  }

  drawText(
    text: string,
    x: number,
    y: number,
    size: number,
    font: 'F1' | 'F2' | 'F3' | 'F4' = 'F1',
    colorHex = '#2A162B'
  ) {
    this.ops.push(
      `BT /${font} ${size} Tf ${rgb(colorHex)} rg 1 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Tm (${pdfText(text)}) Tj ET`
    );
  }

  drawSectionHeader(title: string, badgeText: string) {
    this.ensureSpace(46);
    this.y -= 8;
    // Left plum accent pill
    this.fillRect(MARGIN_X, this.y - 14, 4, 15, '#9E4875');
    this.drawText(title, MARGIN_X + 11, this.y - 11, 13, 'F3', '#2A162B');
    this.drawText(badgeText, PAGE_W - MARGIN_X - badgeText.length * 4.4, this.y - 10, 8.5, 'F2', '#9E4875');
    this.drawLine(MARGIN_X, this.y - 20, PAGE_W - MARGIN_X, this.y - 20, '#EFE3EE', 0.8);
    this.y -= 28;
  }

  drawTable(
    columns: Array<{ label: string; width: number; maxChars: number }>,
    rows: string[][],
    emptyMessage: string
  ) {
    const drawHeader = () => {
      this.ensureSpace(26);
      this.box(MARGIN_X, this.y - 20, CONTENT_W, 20, '#F5EAF4', '#E8D5E6');
      let x = MARGIN_X + 8;
      for (const col of columns) {
        this.drawText(col.label.toUpperCase(), x, this.y - 13, 7.5, 'F2', '#7B4C7A');
        x += col.width;
      }
      this.y -= 20;
    };

    if (rows.length === 0) {
      this.ensureSpace(28);
      this.box(MARGIN_X, this.y - 24, CONTENT_W, 24, '#FAF5FA', '#EFE3EE');
      this.drawText(emptyMessage, MARGIN_X + 10, this.y - 15, 8.5, 'F1', '#7A617D');
      this.y -= 34;
      return;
    }

    drawHeader();

    rows.forEach((row, rowIndex) => {
      const wrappedCols = columns.map((col, idx) => wrapText(row[idx] ?? '-', col.maxChars));
      const maxLines = Math.max(1, ...wrappedCols.map((lines) => lines.length));
      const rowHeight = Math.max(20, maxLines * 11 + 8);

      if (this.y - rowHeight < BOTTOM_LIMIT) {
        this.newPage();
        drawHeader();
      }

      const bg = rowIndex % 2 === 0 ? '#FFFFFF' : '#FCF9FC';
      this.fillRect(MARGIN_X, this.y - rowHeight, CONTENT_W, rowHeight, bg);
      this.drawLine(MARGIN_X, this.y - rowHeight, PAGE_W - MARGIN_X, this.y - rowHeight, '#F2E7F1', 0.5);

      let x = MARGIN_X + 8;
      wrappedCols.forEach((lines, colIdx) => {
        lines.forEach((line, lineIdx) => {
          const textY = this.y - 13 - lineIdx * 11;
          const font = colIdx === 0 ? 'F2' : 'F1';
          const color = colIdx === 0 ? '#3E2540' : '#4C334F';
          this.drawText(line, x, textY, 8.5, font, color);
        });
        x += columns[colIdx].width;
      });

      this.y -= rowHeight;
    });

    this.y -= 12;
  }

  build(): Uint8Array {
    const totalPages = this.pages.length;

    // Add branded footer to every page
    this.pages.forEach((pageOps, idx) => {
      const footerY = 30;
      pageOps.push(
        `q ${rgb('#EFE3EE')} RG 0.75 w ${MARGIN_X} ${footerY + 12} m ${PAGE_W - MARGIN_X} ${footerY + 12} l S Q`
      );
      pageOps.push(
        `BT /F1 7.5 Tf ${rgb('#8C728C')} rg 1 0 0 1 ${MARGIN_X} ${footerY} Tm (${pdfText(
          'Materna Maternal Sanctuary | Prepared for Pediatrician & OB/GYN Review | Confidential'
        )}) Tj ET`
      );
      const pageLabel = `Page ${idx + 1} of ${totalPages}`;
      pageOps.push(
        `BT /F2 7.5 Tf ${rgb('#9E4875')} rg 1 0 0 1 ${(PAGE_W - MARGIN_X - 48).toFixed(1)} ${footerY} Tm (${pdfText(
          pageLabel
        )}) Tj ET`
      );
    });

    // Assemble PDF 1.4 objects
    // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold, 5: F3 Times-Bold, 6: F4 Times-Roman
    const objects: string[] = [];
    const pageObjIds: number[] = [];

    const baseObjId = 7;
    this.pages.forEach((pageOps, idx) => {
      const contentId = baseObjId + idx * 2;
      const pageId = contentId + 1;
      pageObjIds.push(pageId);

      const stream = pageOps.join('\n');
      const byteLen = Buffer.byteLength(stream, 'utf8');
      objects.push(`${contentId} 0 obj\n<< /Length ${byteLen} >>\nstream\n${stream}\nendstream\nendobj`);
      objects.push(
        `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> >> /Contents ${contentId} 0 R >>\nendobj`
      );
    });

    const coreObjects = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj',
      `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageObjIds.length} >>\nendobj`,
      '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj',
      '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj',
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >>\nendobj',
      '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>\nendobj',
      ...objects,
    ];

    let pdf = '%PDF-1.4\n';
    const offsets: number[] = [0];

    for (const obj of coreObjects) {
      offsets.push(Buffer.byteLength(pdf, 'utf8'));
      pdf += `${obj}\n`;
    }

    const xrefStart = Buffer.byteLength(pdf, 'utf8');
    pdf += `xref\n0 ${coreObjects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= coreObjects.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }

    pdf += `trailer\n<< /Size ${coreObjects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    return new Uint8Array(Buffer.from(pdf, 'utf8'));
  }
}

export function generateMaternaLogsPdf(data: MaternaPdfExportData): Uint8Array {
  const motherName = data.profile?.full_name || 'Mama';
  const babyName = data.profile?.baby_name || 'Baby';
  const birthDate = data.profile?.baby_birth_date ? data.profile.baby_birth_date.split('T')[0] : 'Not set';
  const postData = calculatePostpartumAge(data.profile?.baby_birth_date);
  const exportedDate = data.exportedAt.split('T')[0];

  const doc = new MaternaPdfBuilder(`${motherName} & ${babyName} Care Report`, exportedDate);

  // --- Exclusive Materna Branded Header Banner ---
  doc.fillRect(0, PAGE_H - 8, PAGE_W, 8, '#9E4875');
  doc.box(MARGIN_X, PAGE_H - 118, CONTENT_W, 96, '#FCF3F8', '#ECD8E8');
  doc.fillRect(MARGIN_X, PAGE_H - 118, 6, 96, '#9E4875');

  // Left branding
  doc.drawText('MATERNA', MARGIN_X + 20, PAGE_H - 52, 22, 'F3', '#2A162B');
  doc.drawText('MATERNAL SANCTUARY & NEWBORN CARE LOGS', MARGIN_X + 20, PAGE_H - 66, 8, 'F2', '#9E4875');
  doc.drawText(
    `Mother: ${motherName}   |   Baby: ${babyName} (DOB: ${birthDate})`,
    MARGIN_X + 20,
    PAGE_H - 86,
    9.5,
    'F2',
    '#4C334F'
  );
  doc.drawText(
    `Postpartum Stage: Week ${postData.weeks} (${postData.totalDays} Days) - ${postData.recoveryStage}`,
    MARGIN_X + 20,
    PAGE_H - 101,
    8.5,
    'F1',
    '#6E5370'
  );

  // Right metadata
  doc.drawText(`Exported: ${exportedDate}`, PAGE_W - MARGIN_X - 115, PAGE_H - 48, 8.5, 'F2', '#7B4C7A');
  if (data.email) {
    const emailShort = data.email.length > 26 ? `${data.email.slice(0, 23)}...` : data.email;
    doc.drawText(emailShort, PAGE_W - MARGIN_X - 115, PAGE_H - 61, 7.5, 'F1', '#7A617D');
  }

  doc.cursorY = PAGE_H - 134;

  // --- Summary Metric Cards (4 columns) ---
  const cardGap = 10;
  const cardW = (CONTENT_W - cardGap * 3) / 4;
  const cardH = 54;
  const latestGrowth = data.growthMeasurements[0];
  const latestWeightKg =
    latestGrowth?.weight_lbs != null
      ? `${(latestGrowth.weight_lbs * 0.45359237).toFixed(1)} kg`
      : data.profile?.baby_weight_lbs != null
      ? `${(data.profile.baby_weight_lbs * 0.45359237).toFixed(1)} kg`
      : 'Not logged';
  const avgMood =
    data.moodLogs.length > 0
      ? `${(data.moodLogs.reduce((a, b) => a + b.score, 0) / data.moodLogs.length).toFixed(1)} / 5.0`
      : 'No entries';
  const avgWater =
    data.recoveryLogs.length > 0
      ? `${(
          data.recoveryLogs.reduce((a, b) => a + (b.water_glasses ?? 0), 0) / data.recoveryLogs.length
        ).toFixed(1)} glasses`
      : 'No entries';

  const summaryCards = [
    { label: 'BABY CARE LOGS', value: `${data.babyLogs.length}`, sub: 'Feeds, diapers & sleep' },
    { label: 'LATEST WEIGHT', value: latestWeightKg, sub: `${data.growthMeasurements.length} growth records` },
    { label: 'MOOD AVERAGE', value: avgMood, sub: `${data.moodLogs.length} check-ins` },
    { label: 'AVG HYDRATION', value: avgWater, sub: `${data.recoveryLogs.length} recovery days` },
  ];

  summaryCards.forEach((card, i) => {
    const x = MARGIN_X + i * (cardW + cardGap);
    doc.box(x, doc.cursorY - cardH, cardW, cardH, '#FAF5FA', '#EFE2EE');
    doc.drawText(card.label, x + 10, doc.cursorY - 15, 7, 'F2', '#8C728C');
    doc.drawText(card.value, x + 10, doc.cursorY - 32, 13, 'F3', '#2A162B');
    doc.drawText(card.sub, x + 10, doc.cursorY - 45, 7.5, 'F1', '#9E4875');
  });

  doc.cursorY -= cardH + 18;

  // --- Section 1: Baby Care Logs ---
  doc.drawSectionHeader('Baby Care Logs (Feeds, Diapers & Sleep)', `${data.babyLogs.length} entries`);
  const babyRows = data.babyLogs.slice(0, 120).map((b) => {
    const typeLabel =
      b.log_type === 'feed' ? 'Feed' : b.log_type === 'diaper' ? 'Diaper' : 'Sleep';
    const summary =
      b.log_type === 'feed'
        ? b.details?.side
          ? `Nursing (${b.details.side} breast, ${formatDuration(b.details.duration_mins)})`
          : `Bottle feed (${b.details?.amount_ml || 0} ml)`
        : b.log_type === 'diaper'
        ? `${(b.details?.type || 'wet').toUpperCase()} diaper`
        : `Nap / Sleep (${formatDuration(b.details?.duration_mins)})${b.details?.notes ? ` - ${b.details.notes}` : ''}`;
    return [formatTimestamp(b.timestamp), typeLabel, summary];
  });
  doc.drawTable(
    [
      { label: 'Date & Time (UTC)', width: 120, maxChars: 20 },
      { label: 'Category', width: 78, maxChars: 12 },
      { label: 'Care Details', width: CONTENT_W - 198, maxChars: 62 },
    ],
    babyRows,
    'No baby care logs recorded yet.'
  );

  // --- Section 2: Growth Measurements ---
  doc.drawSectionHeader('Newborn Growth Measurements', `${data.growthMeasurements.length} records`);
  const growthRows = data.growthMeasurements.slice(0, 60).map((g) => {
    const wKg = g.weight_lbs != null ? (g.weight_lbs * 0.45359237).toFixed(1) : '-';
    const wLbs = g.weight_lbs != null ? g.weight_lbs.toFixed(1) : '-';
    const lCm = g.length_in != null ? (g.length_in * 2.54).toFixed(1) : '-';
    const lIn = g.length_in != null ? g.length_in.toFixed(1) : '-';
    return [g.measured_on, `${wKg} kg (${wLbs} lbs)`, `${lCm} cm (${lIn} in)`];
  });
  doc.drawTable(
    [
      { label: 'Measured On', width: 140, maxChars: 18 },
      { label: 'Weight (Metric / Imperial)', width: 192, maxChars: 30 },
      { label: 'Length (Metric / Imperial)', width: CONTENT_W - 332, maxChars: 30 },
    ],
    growthRows,
    'No growth measurements recorded yet.'
  );

  // --- Section 3: Maternal Mood Reflections ---
  doc.drawSectionHeader('Maternal Mood & Emotional Reflections', `${data.moodLogs.length} check-ins`);
  const moodRows = data.moodLogs.slice(0, 80).map((m) => [
    m.logged_date,
    `${MOOD_LABELS[m.score] || 'Check-In'} (${m.score}/5)`,
    m.tags && m.tags.length > 0 ? m.tags.join(', ') : '-',
    m.notes?.trim() || '-',
  ]);
  doc.drawTable(
    [
      { label: 'Date', width: 82, maxChars: 12 },
      { label: 'Mood State', width: 108, maxChars: 18 },
      { label: 'Context Tags', width: 148, maxChars: 26 },
      { label: 'Journal Note', width: CONTENT_W - 338, maxChars: 34 },
    ],
    moodRows,
    'No maternal mood reflections recorded yet.'
  );

  // --- Section 4: Daily Recovery & Hydration ---
  doc.drawSectionHeader('Daily Recovery & Lactation Hydration', `${data.recoveryLogs.length} days`);
  const recoveryRows = data.recoveryLogs.slice(0, 60).map((r) => {
    const glasses = r.water_glasses ?? 0;
    const liters = (glasses * 0.28).toFixed(1);
    const exCount = (r.completed_exercises || []).length;
    return [r.logged_date, `${glasses} / 10 glasses (${liters} L)`, `${exCount} gentle exercises completed`];
  });
  doc.drawTable(
    [
      { label: 'Date', width: 120, maxChars: 16 },
      { label: 'Hydration Logged', width: 190, maxChars: 30 },
      { label: 'Movement & Pelvic Floor', width: CONTENT_W - 310, maxChars: 38 },
    ],
    recoveryRows,
    'No daily recovery or hydration logs recorded yet.'
  );

  return doc.build();
}
