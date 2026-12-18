/* The two message builders: the configurator (/websites/) and the helper
   (/contact/). Both write a message the visitor sends from their own WhatsApp
   or e-mail. Nothing is stored or sent by the page. */
import { drawPage, type PageCopy } from './page';

const put = (root: HTMLElement, message: string) => {
  const out = root.querySelector<HTMLElement>('[data-message]'), send = root.querySelector<HTMLAnchorElement>('[data-send]'), post = root.querySelector<HTMLAnchorElement>('[data-mail]');
  if (out) out.textContent = message;
  if (send) send.href = send.href.replace(/([?&]text=)[^&]*/, (_, k) => k + encodeURIComponent(message));
  if (post) post.href = `${post.href.split('?')[0]}?subject=${encodeURIComponent(post.dataset.subject || '')}&body=${encodeURIComponent(message)}`;
};
const value = (form: HTMLFormElement, name: string) => String(new FormData(form).get(name) || '').trim();

/* ------------------------------------------------------- configurator */

interface Lines { head: string; foot: string; pack: Record<string, string>; start: Record<'new' | 'rebuild' | 'site', string>; care: [string, string]; name: string; noName: string; trade: string; marks: [string, string, string] }
const make = document.querySelector<HTMLElement>('[data-configure]');
if (make) {
  const L = JSON.parse(make.dataset.configure!) as Lines, form = make.querySelector('form')!, canvas = make.querySelector('canvas')!;
  const copy = JSON.parse(make.dataset.page || '{}') as PageCopy;
  const css = getComputedStyle(make), sans = css.getPropertyValue('--font-sans'), serif = css.getPropertyValue('--font-serif');
  let drawn = '-';
  const preview = (name: string) => {
    if (name === drawn) return;
    drawn = name;
    const short = name.length > 22 ? `${name.slice(0, 21).trim()}…` : name;
    const art = drawPage(name ? { ...copy, brand: short, h1: short.length > 15 ? copy.h1 : `${short},` } : copy, sans, serif);
    canvas.getContext('2d')!.drawImage(art, 0, 0);
  };
  const update = () => {
    const name = value(form, 'name'), site = value(form, 'site'), trade = value(form, 'trade'), rebuild = value(form, 'start') === 'rebuild';
    form.querySelector<HTMLElement>('[data-when]')!.hidden = !rebuild;
    put(make, [
      L.head,
      L.pack[value(form, 'pack')],
      rebuild ? (site ? L.start.site.replace(L.marks[1], site) : L.start.rebuild) : L.start.new,
      L.care[value(form, 'care') ? 1 : 0],
      name ? L.name.replace(L.marks[0], name) : L.noName,
      ...(trade ? [L.trade.replace(L.marks[2], trade)] : []),
      L.foot,
    ].join('\n'));
    preview(name);
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => { e.preventDefault(); make.querySelector<HTMLAnchorElement>('[data-send]')?.click(); });
  const pick = (id: string) => { const r = form.querySelector<HTMLInputElement>(`[name="pack"][value="${id}"]`); if (r) { r.checked = true; update(); } };
  document.querySelectorAll<HTMLElement>('[data-pick]').forEach((a) => a.addEventListener('click', () => pick(a.dataset.pick!)));
  Promise.resolve(document.fonts?.ready).then(update);
}

/* ------------------------------------------------------ message helper */

interface Template { sent: Record<'business' | 'currentUrl' | 'extra', string>; withExtra: Record<string, string>; noExtra: Record<string, string>; defaults: Record<'business' | 'currentUrl', string> }
const helper = document.querySelector<HTMLElement>('[data-helper]');
if (helper) {
  const T = JSON.parse(helper.dataset.helper!) as Template, form = helper.querySelector('form')!;
  const update = () => {
    const extra = value(form, 'extra'), need = value(form, 'need');
    put(helper, (extra ? T.withExtra : T.noExtra)[need]
      .replace(T.sent.business, () => value(form, 'business') || T.defaults.business)
      .replace(T.sent.currentUrl, () => value(form, 'currentUrl') || T.defaults.currentUrl)
      .replace(T.sent.extra, () => extra));
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  helper.hidden = false;
  update();
}
