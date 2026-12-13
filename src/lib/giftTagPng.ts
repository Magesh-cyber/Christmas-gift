import type { ElfName } from "@/types/workshop";

interface GiftTagExportInput {
  recipient: string;
  winning_gift: string;
  estimated_price: number;
  winning_elf: ElfName;
  personalNote?: string;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawWaxSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
): void {
  ctx.save();

  // Scalloped wax outer edge
  ctx.beginPath();
  const lobes = 16;
  for (let i = 0; i <= lobes * 4; i += 1) {
    const angle = (i / (lobes * 4)) * Math.PI * 2;
    const wobble = Math.sin(angle * lobes) * (radius * 0.06);
    const r = radius + wobble;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  const grad = ctx.createRadialGradient(
    cx - radius * 0.25,
    cy - radius * 0.25,
    radius * 0.1,
    cx,
    cy,
    radius * 1.1,
  );
  grad.addColorStop(0, "#DC2626");
  grad.addColorStop(0.65, "#B91C1C");
  grad.addColorStop(1, "#7F1D1D");
  ctx.fillStyle = grad;
  ctx.shadowColor = "rgba(127, 29, 29, 0.35)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fill();

  // Inner stamped ridge
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.72, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(254, 226, 226, 0.5)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Snowflake / 6-point star stamp in center
  ctx.strokeStyle = "#FEF2F2";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  const arm = radius * 0.42;
  for (let i = 0; i < 3; i += 1) {
    const angle = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(angle) * arm, cy - Math.sin(angle) * arm);
    ctx.lineTo(cx + Math.cos(angle) * arm, cy + Math.sin(angle) * arm);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.12, 0, Math.PI * 2);
  ctx.fillStyle = "#FEF2F2";
  ctx.fill();

  ctx.restore();
}

export function downloadGiftTagPng(input: GiftTagExportInput): void {
  const width = 1200;
  const height = 680;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Deep evergreen backdrop margin
  ctx.fillStyle = "#071713";
  ctx.fillRect(0, 0, width, height);

  // Parchment Gift Tag card
  const pad = 34;
  const cardX = pad;
  const cardY = pad;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;

  ctx.fillStyle = "#FAF7F2";
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 28);
  ctx.fill();

  // Double gold & crimson editorial border
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(cardX + 14, cardY + 14, cardW - 28, cardH - 28, 20);
  ctx.stroke();

  ctx.strokeStyle = "rgba(185, 28, 28, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cardX + 24, cardY + 24, cardW - 48, cardH - 48, 14);
  ctx.stroke();

  // Tag punched eyelet hole on top-left
  ctx.beginPath();
  ctx.arc(cardX + 66, cardY + 66, 14, 0, Math.PI * 2);
  ctx.fillStyle = "#071713";
  ctx.fill();
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Official Header
  ctx.fillStyle = "#B91C1C";
  ctx.font = '700 22px "Cinzel", Georgia, serif';
  ctx.letterSpacing = "3px";
  ctx.fillText(
    "NORTH POLE GIFT APPROVAL",
    cardX + 106,
    cardY + 74,
  );
  ctx.letterSpacing = "0px";

  // Divider line
  ctx.strokeStyle = "rgba(217, 119, 6, 0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 52, cardY + 112);
  ctx.lineTo(cardX + cardW - 52, cardY + 112);
  ctx.stroke();

  // Recipient label
  ctx.fillStyle = "#64748B";
  ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("PREPARED FOR", cardX + 56, cardY + 162);

  ctx.fillStyle = "#1E293B";
  ctx.font = '700 34px "Playfair Display", Georgia, serif';
  ctx.fillText(input.recipient || "Special Recipient", cardX + 56, cardY + 206);

  // Winning Gift
  ctx.fillStyle = "#64748B";
  ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("APPROVED GIFT SELECTION", cardX + 56, cardY + 266);

  ctx.fillStyle = "#B91C1C";
  ctx.font = '700 42px "Playfair Display", Georgia, serif';
  const giftLines = wrapText(ctx, input.winning_gift, cardW - 320).slice(0, 2);
  giftLines.forEach((line, idx) => {
    ctx.fillText(line, cardX + 56, cardY + 314 + idx * 50);
  });

  if (input.personalNote && input.personalNote.trim()) {
    ctx.fillStyle = "#475569";
    ctx.font = 'italic 600 22px "Playfair Display", Georgia, serif';
    const noteLines = wrapText(
      ctx,
      `"${input.personalNote.trim()}"`,
      cardW - 340,
    ).slice(0, 2);
    const noteStartY = cardY + 314 + giftLines.length * 50 + 18;
    noteLines.forEach((line, idx) => {
      ctx.fillText(line, cardX + 56, noteStartY + idx * 30);
    });
  }

  // Footer details: Price + Winning Elf Signature
  const footerY = cardY + cardH - 86;
  ctx.strokeStyle = "rgba(30, 41, 59, 0.14)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 56, footerY - 38);
  ctx.lineTo(cardX + cardW - 260, footerY - 38);
  ctx.stroke();

  ctx.fillStyle = "#64748B";
  ctx.font = '700 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("ESTIMATED VALUE", cardX + 56, footerY - 8);

  ctx.fillStyle = "#0B1F1A";
  ctx.font = '700 32px "JetBrains Mono", monospace';
  ctx.fillText(`$${input.estimated_price}`, cardX + 56, footerY + 30);

  ctx.fillStyle = "#64748B";
  ctx.font = '700 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("CHAMPIONED BY", cardX + 320, footerY - 8);

  ctx.fillStyle = "#1E293B";
  ctx.font = '400 42px "Great Vibes", "Brush Script MT", Georgia, serif';
  ctx.fillText(`${input.winning_elf} the Elf`, cardX + 320, footerY + 34);

  // Wax Seal on bottom right
  drawWaxSeal(ctx, cardX + cardW - 134, cardY + cardH - 130, 74);

  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  const slug = (input.recipient || "north-pole-gift")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  link.download = `north-pole-gift-tag-${slug || "tag"}.png`;
  link.href = dataUrl;
  link.click();
}
