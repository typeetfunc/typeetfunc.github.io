import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeShiki from '@shikijs/rehype';
import rehypeStringify from 'rehype-stringify';

/**
 * Deck format (plain markdown, one file per talk):
 *
 *   ---            frontmatter (title, event, date)
 *   ---
 *   class: title   optional first line of a slide: space-separated classes
 *   # Heading
 *   ::: cols       two-column block; `::: |` switches to the next column; `:::` closes
 *   ::: center     centered block, closed by `:::`
 *   ---            slide separator (a line with exactly three dashes, outside code fences)
 *   ???            everything after this line is speaker notes (press N)
 */

export type Slide = { classes: string[]; html: string; notes: string };

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeShiki, {
    themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
    defaultLanguage: 'text',
    fallbackLanguage: 'text',
  })
  .use(rehypeStringify);

async function md(src: string) {
  return String(await processor.process(src));
}

function splitSlides(body: string): string[] {
  const out: string[] = [];
  let cur: string[] = [];
  let fence: string | null = null;
  for (const line of body.split('\n')) {
    const m = line.match(/^\s*(```+|~~~+)/);
    if (m) {
      if (!fence) fence = m[1];
      else if (line.trim().startsWith(fence)) fence = null;
    }
    if (!fence && line.trim() === '---') {
      out.push(cur.join('\n'));
      cur = [];
      continue;
    }
    cur.push(line);
  }
  out.push(cur.join('\n'));
  return out.filter((s) => s.trim().length > 0);
}

/** Turns `::: cols` / `::: |` / `::: center` / `:::` markers into wrapper divs. */
async function renderBlocks(src: string): Promise<string> {
  const lines = src.split('\n');
  let html = '';
  let buf: string[] = [];
  let fence = false;
  const flush = async () => {
    if (buf.join('').trim()) html += await md(buf.join('\n'));
    buf = [];
  };
  const stack: string[] = [];
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const dir = !fence && line.match(/^:::\s*(.*)$/);
    if (!dir) {
      buf.push(line);
      continue;
    }
    await flush();
    const arg = dir[1].trim();
    if (arg === 'cols' || arg.startsWith('cols ')) {
      const ratio = arg.split(/\s+/)[1];
      html += `<div class="cols"${ratio ? ` style="--ratio:${ratio}"` : ''}><div class="col">`;
      stack.push('cols');
    } else if (arg === '|') {
      html += '</div><div class="col">';
    } else if (arg === '') {
      const t = stack.pop();
      html += t === 'cols' ? '</div></div>' : '</div>';
    } else {
      html += `<div class="${arg}">`;
      stack.push(arg);
    }
  }
  await flush();
  while (stack.length) html += stack.pop() === 'cols' ? '</div></div>' : '</div>';
  return html;
}

export async function renderDeck(body: string, assetBase: string): Promise<Slide[]> {
  const slides: Slide[] = [];
  for (let raw of splitSlides(body)) {
    let classes: string[] = [];
    const cm = raw.match(/^\s*class:\s*(.+)\n/);
    if (cm) {
      classes = cm[1].split(/[\s,]+/).filter(Boolean);
      raw = raw.slice(cm[0].length);
    }
    let notes = '';
    const ni = raw.search(/^\?\?\?\s*$/m);
    if (ni >= 0) {
      notes = raw.slice(ni + 3).trim();
      raw = raw.slice(0, ni);
    }
    raw = raw.replace(/(\]\(|src=")\.\/img\//g, `$1${assetBase}img/`);
    let html = await renderBlocks(raw);
    // mark the attribution line ("— Author") of a multi-paragraph quote
    html = html.replace(/<blockquote>([\s\S]*?)<\/blockquote>/g, (m, inner: string) =>
      (inner.match(/<p>/g) || []).length > 1
        ? `<blockquote>${inner.replace(/<p>(—[^<]*(?:<[^/][\s\S]*?)?)<\/p>\s*$/, '<p class="who">$1</p>')}</blockquote>`
        : m,
    );
    slides.push({ classes, html, notes: notes ? await md(notes) : '' });
  }
  return slides;
}

type DeckMeta = { title: string; event?: string };
export type Deck = { id: string; data: DeckMeta; body: string };

const rawDecks = import.meta.glob('../decks/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function getDecks(): Deck[] {
  return Object.entries(rawDecks).map(([path, raw]) => {
    const id = path.split('/').pop()!.replace(/\.md$/, '');
    const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
    const data: Record<string, string> = {};
    if (m) {
      for (const line of m[1].split('\n')) {
        const kv = line.match(/^(\w+):\s*(.*)$/);
        if (kv) data[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '');
      }
    }
    return { id, data: data as unknown as DeckMeta, body: m ? raw.slice(m[0].length) : raw };
  });
}
