const ENTITIES = { quot: '"', apos: "'", amp: '&', lt: '<', gt: '>' };

const decodeEntities = (s) =>
  s.replace(/&(?:#(\d+)|#x([0-9a-f]+)|(\w+));/gi, (all, dec, hex, name) => {
    if (name) return ENTITIES[name.toLowerCase()] ?? all;
    const code = dec ? Number(dec) : parseInt(hex, 16);
    return code <= 0x10ffff ? String.fromCodePoint(code) : all;
  });

/** All <meta> tags as attribute maps, ignoring comments and scripts. */
export function metaTags(html) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|template)\b[\s\S]*?<\/\1\s*>/gi, '');
  return [...clean.matchAll(/<meta\b((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)].map(([, attrs]) => {
    const map = {};
    for (const [, name, dq, sq, bare] of attrs.matchAll(/([^\s=/"'>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      map[name.toLowerCase()] ??= decodeEntities(dq ?? sq ?? bare ?? '');
    }
    return map;
  });
}

export const looksLikeHtml = (res) =>
  /\bhtml\b/i.test(res.headers['content-type'] ?? '') || /^\s*(<!--[\s\S]*?-->\s*)*<(!doctype\s+html|html|head|body)\b/i.test(res.body);
