// One 1200×630 share card per blog post, drawn at build time: /og/<post-id>.png
// (e.g. /og/tech/raft.png). Uses sharp, which Astro already installs for its image
// service, so there is no new dependency. Text is SVG rendered by the system's fonts:
// CJK needs a CJK font on the build machine (CI installs fonts-noto-cjk).
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { getPosts, category, fmtDate } from '../../utils/content';
import { topics } from '../../data/topics';
import { site } from '../../data/profile';

export async function getStaticPaths() {
  return (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

const W = 1200, H = 630, PAD = 80;
const FONT = `'Noto Sans CJK SC','Noto Sans SC','PingFang SC','Hiragino Sans GB','Microsoft YaHei',Helvetica,Arial,sans-serif`;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
// Width in em: CJK/full-width glyphs are 1, Latin about .56.
const em = (c: string) => (/[㐀-鿿＀-￯　-〿]/.test(c) ? 1 : /[A-Z]/.test(c) ? .66 : c === ' ' ? .3 : .56);

function wrap(text: string, size: number, maxW: number, maxLines: number) {
  const lines: string[] = [];
  let cur = '', w = 0;
  for (const word of text.match(/[㐀-鿿＀-￯　-〿]|[^\s㐀-鿿＀-￯　-〿]+\s*|\s+/g) ?? []) {
    const ww = [...word].reduce((a, c) => a + em(c), 0) * size;
    if (w + ww > maxW && cur) { lines.push(cur.trimEnd()); cur = ''; w = 0; }
    cur += word; w += ww;
  }
  if (cur.trim()) lines.push(cur.trimEnd());
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/[\s，。、：:,.]*$/, '').slice(0, -1) + '…';
  }
  return lines;
}

const labels: Record<string, [string, string]> = { tech: ['Tech', '技术'], invest: ['Investing', '投资'], essays: ['Life', '生活'] };

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: Awaited<ReturnType<typeof getPosts>>[number] };
  const d = post.data, zh = d.lang === 'zh';
  const topic = topics.find((t) => t.id === d.topic);
  const color = topic?.color ?? '#8b1e3f';
  const [en, cn] = labels[category(post)];
  const kicker = [zh ? cn : en, topic ? (zh ? topic.name.zh : topic.name.en) : ''].filter(Boolean).join('  ·  ');

  // Longer titles get a smaller size so they still fit in three lines.
  const size = [...d.title].reduce((a, c) => a + em(c), 0) > 26 ? 56 : 68;
  const lines = wrap(d.title, size, W - PAD * 2, 3);
  const lh = size * 1.28, y0 = 250;
  const titleSvg = lines.map((l, i) => `<text x="${PAD}" y="${y0 + i * lh}" font-size="${size}" font-weight="700" fill="#1c1917">${esc(l)}</text>`).join('');
  const tags = d.tags.slice(0, 4).join('   ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="${FONT}">
  <rect width="${W}" height="${H}" fill="#fafaf9"/>
  <rect width="14" height="${H}" fill="${color}"/>
  <circle cx="${W - 40}" cy="40" r="260" fill="${color}" opacity=".07"/>
  <text x="${PAD}" y="130" font-size="30" font-weight="600" fill="${color}">${esc(kicker)}</text>
  ${titleSvg}
  <text x="${PAD}" y="${H - 108}" font-size="26" fill="#57534e">${esc(tags)}</text>
  <line x1="${PAD}" y1="${H - 84}" x2="${W - PAD}" y2="${H - 84}" stroke="#e7e5e4" stroke-width="2"/>
  <text x="${PAD}" y="${H - 40}" font-size="28" font-weight="600" fill="#1c1917">${esc(site.name)}</text>
  <text x="${W - PAD}" y="${H - 40}" font-size="26" fill="#57534e" text-anchor="end">${fmtDate(d.date)}</text>
</svg>`;

  const png = await sharp(Buffer.from(svg)).png({ palette: true, quality: 90 }).toBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
