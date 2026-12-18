/* Starts a page's film, and the small things around it: the choice of no motion
   and the menu of small screens. */
import { play, type Film } from './stage';

/* Motion is on for everyone (owner's decision); whoever prefers stillness turns
   it off at the foot of the page, and it is remembered on every page. */
const KEY = 'vesta-calm';

export function run(film: Film): void {
  let calm = false;
  try { calm = localStorage.getItem(KEY) === '1'; } catch { /* private mode */ }

  const toggle = document.querySelector<HTMLButtonElement>('[data-motion]');
  const offer = () => {
    if (!toggle) return;
    toggle.hidden = false;
    toggle.textContent = (calm ? toggle.dataset.moving : toggle.dataset.calm) || '';
    toggle.addEventListener('click', () => {
      try { if (calm) localStorage.removeItem(KEY); else localStorage.setItem(KEY, '1'); } catch { /* ignore */ }
      scrollTo(0, 0);
      location.reload();
    });
  };

  /* The first screen of the plain page and of the film are the same picture, so
     the page opens plain and the film takes over once everything has loaded. */
  const begin = () => { if (play(film)) offer(); };
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  const settle = () => (idle ? idle(begin, { timeout: 400 }) : setTimeout(begin, 80));
  if (calm) offer();
  else if (document.readyState === 'complete') settle();
  else addEventListener('load', settle, { once: true });

  const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
  document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu?.showModal());
  menu?.addEventListener('click', (e) => { if ((e.target as Element).closest('a, [data-menu-close]')) menu.close(); });
}
