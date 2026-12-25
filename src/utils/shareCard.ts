import {
  BRANCH_RESULTS,
  BranchId,
  extractVisualChoices,
  getOptionLabel,
  PALETTES,
  PATTERNS,
  PatternKey,
  StepWeights,
} from '../data/campaign';

function drawPatternTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pattern: PatternKey,
  paletteKey: 'bold' | 'balanced' | 'soft'
) {
  const theme = PALETTES[paletteKey];
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = theme.bg;
  ctx.fillRect(x, y, w, h);

  const cell = 56;
  if (pattern === 'dot') {
    for (let cy = y; cy < y + h + cell; cy += cell) {
      for (let cx = x; cx < x + w + cell; cx += cell) {
        ctx.fillStyle = theme.primary;
        ctx.beginPath();
        ctx.arc(cx + cell * 0.25, cy + cell * 0.25, cell * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + cell * 0.75, cy + cell * 0.75, cell * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = theme.accent;
        ctx.beginPath();
        ctx.arc(cx + cell * 0.25, cy + cell * 0.75, cell * 0.06, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (pattern === 'line') {
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((-18 * Math.PI) / 180);
    for (let lx = -w; lx < w; lx += cell) {
      ctx.fillStyle = theme.primary;
      ctx.fillRect(lx, -h, 6, h * 2);
      ctx.fillStyle = theme.secondary;
      ctx.fillRect(lx + 22, -h, 3, h * 2);
      ctx.fillStyle = theme.accent;
      ctx.fillRect(lx + 38, -h, 2, h * 2);
    }
  } else if (pattern === 'grid') {
    for (let gy = y; gy < y + h + cell; gy += cell) {
      for (let gx = x; gx < x + w + cell; gx += cell) {
        ctx.fillStyle = theme.primary;
        ctx.globalAlpha = 0.08;
        ctx.fillRect(gx, gy, cell * 0.5, cell * 0.5);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = theme.primary;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(gx, gy, cell, cell);
        ctx.fillStyle = theme.accent;
        ctx.fillRect(gx + cell * 0.44, gy + cell * 0.44, cell * 0.12, cell * 0.12);
      }
    }
  } else if (pattern === 'plain') {
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, theme.bg);
    grad.addColorStop(0.55, theme.primary);
    grad.addColorStop(1, theme.secondary);
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
    ctx.globalAlpha = 1;
  } else {
    const half = cell * 0.7;
    let row = 0;
    for (let cy = y; cy < y + h + half; cy += half) {
      let col = 0;
      for (let cx = x; cx < x + w + half; cx += half) {
        if ((row + col) % 2 === 0) {
          ctx.fillStyle = row % 4 === 0 ? theme.primary : theme.secondary;
          ctx.fillRect(cx, cy, half, half);
        }
        col++;
      }
      row++;
    }
  }

  ctx.restore();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

export function downloadShareCardPng({
  playerName,
  branchId,
  answers,
  percentages,
}: {
  playerName: string;
  branchId: BranchId;
  answers: Record<number, string>;
  percentages: StepWeights;
}) {
  const branch = BRANCH_RESULTS[branchId];
  const visual = extractVisualChoices(answers);
  const theme = PALETTES[visual.palette];
  const patInfo = PATTERNS[visual.pattern];

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Crisp white gallery base
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Inner editorial frame
  ctx.strokeStyle = '#E8E1E1';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  // Bold Canifa red header strip
  ctx.fillStyle = '#DA251D';
  ctx.fillRect(48, 48, width - 96, 98);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px "Playfair Display", Georgia, serif';
  ctx.fillText('Canifa × Lê Hà', 88, 108);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('PATTERNS OF LIFE · THU ĐÔNG 2026', width - 88, 106);
  ctx.textAlign = 'left';

  // Pattern hero panel
  drawPatternTile(ctx, 88, 184, width - 176, 360, visual.pattern, visual.palette);
  ctx.strokeStyle = '#1F1A1A';
  ctx.lineWidth = 2;
  ctx.strokeRect(88, 184, width - 176, 360);

  // Clean white nameplate inside artwork
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(128, 424, 480, 92);
  ctx.strokeStyle = '#1F1A1A';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(128, 424, 480, 92);
  ctx.fillStyle = '#DA251D';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`HỒ SƠ NHỊP SỐNG · ${branch.branchLabel.toUpperCase()}`, 154, 460);
  ctx.fillStyle = '#1F1A1A';
  ctx.font = '700 28px "Playfair Display", Georgia, serif';
  ctx.fillText(playerName.trim() || 'Bạn cùng Canifa', 154, 496);

  // Branch Title
  ctx.fillStyle = '#DA251D';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${patInfo.label} · ${theme.shortLabel}`, 88, 608);

  ctx.fillStyle = '#1F1A1A';
  ctx.font = '700 58px "Playfair Display", Georgia, serif';
  const nextY = wrapText(ctx, branch.title, 88, 676, width - 176, 68);

  // Portrait copy
  ctx.fillStyle = '#5C5252';
  ctx.font = '400 26px "Plus Jakarta Sans", sans-serif';
  const afterPortrait = wrapText(ctx, branch.portrait, 88, nextY + 18, width - 176, 40);

  // Choice summary strip
  const boxTop = Math.max(afterPortrait + 28, 865);
  ctx.fillStyle = '#F7F4F4';
  ctx.fillRect(88, boxTop, width - 176, 200);
  ctx.strokeStyle = '#E8E1E1';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(88, boxTop, width - 176, 200);

  const summaryItems = [
    ['Nhịp đồng hồ', getOptionLabel(1, answers[1])],
    ['Bối cảnh', getOptionLabel(2, answers[2])],
    ['Món đồ quen', getOptionLabel(3, answers[3])],
    ['Cấu trúc họa tiết', `${patInfo.label} (${patInfo.viName})`],
  ];

  summaryItems.forEach(([label, value], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const sx = 124 + col * 420;
    const sy = boxTop + 56 + row * 82;
    ctx.fillStyle = '#786D6D';
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(label, sx, sy);
    ctx.fillStyle = '#1F1A1A';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(value, sx, sy + 32);
  });

  // Distribution bar
  const barY = boxTop + 236;
  ctx.fillStyle = '#5C5252';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `Phân bổ 3 nhánh: Bứt phá ${percentages.branch_1}% · Cân bằng ${percentages.branch_2}% · Tự do ${percentages.branch_3}%`,
    88,
    barY
  );
  const bw = width - 176;
  const b1w = (bw * percentages.branch_1) / 100;
  const b2w = (bw * percentages.branch_2) / 100;
  const b3w = bw - b1w - b2w;
  ctx.fillStyle = '#DA251D';
  ctx.fillRect(88, barY + 18, b1w, 18);
  ctx.fillStyle = '#3B5164';
  ctx.fillRect(88 + b1w, barY + 18, b2w, 18);
  ctx.fillStyle = '#5A6B57';
  ctx.fillRect(88 + b1w + b2w, barY + 18, b3w, 18);

  // Footer message
  ctx.fillStyle = '#1E1917';
  ctx.font = 'italic 500 26px "Playfair Display", Georgia, serif';
  ctx.fillText('“Giữ nhịp sống riêng, nới khung quen để chung nhà thêm trọn vẹn.”', 88, height - 110);

  ctx.fillStyle = '#8A7E76';
  ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Canifa × Lê Hà · Patterns of Life', 88, height - 74);

  const link = document.createElement('a');
  link.download = `canifa-patterns-of-life-${branch.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
