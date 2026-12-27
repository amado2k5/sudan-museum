// What the scripts of Find, the map and the meeting share.
export const say = (text, ...args) => text.replace(/\{(\d)\}/g, (_, i) => String(args[Number(i)]));
export const el = (tag, attrs = {}, ...kids) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== false) node.setAttribute(k, v);
  node.append(...kids);
  return node;
};
const files = new Map();
/** A file of the build, or null when it does not come. A file that failed is asked for again the next time. */
export const getJson = (url) => {
  if (!files.has(url)) files.set(url, fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((x) => { if (x === null) files.delete(url); return x; }));
  return files.get(url);
};
