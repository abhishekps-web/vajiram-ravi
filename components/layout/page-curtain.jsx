const KEY = 'vr-curtain', COVER = 560, LIFT = 820, FRESH = 10000, SAFETY = 8000;

export default function PageCurtain() {
  return (
    <div id="page-curtain" aria-hidden="true">
      <span className="page-curtain__ring" />
    </div>
  );
}

export function curtainBoot() {
  return `(function(r){var k='${KEY}',t=0;try{t=+sessionStorage.getItem(k)||0;sessionStorage.removeItem(k)}catch(e){return}
var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
if(!t||Date.now()-t>${FRESH}||(nav&&nav.type!=='navigate')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
r.classList.add('vrc-on');var gone=0;
function clear(){r.classList.remove('vrc-on','vrc-lift')}
function lift(){if(gone)return;gone=1;r.classList.add('vrc-lift');setTimeout(clear,${LIFT + 40})}
function ready(){var f=document.fonts&&document.fonts.ready;Promise.race([f||Promise.resolve(),new Promise(function(z){setTimeout(z,300)})]).then(function(){requestAnimationFrame(function(){requestAnimationFrame(lift)})})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
addEventListener('pageshow',function(e){if(e.persisted){gone=1;clear()}});
setTimeout(lift,${SAFETY / 2});
})(document.documentElement)`.replace(/\n/g, '');
}

export function initPageCurtain() {
  const root = document.documentElement;
  if (!document.getElementById('page-curtain')) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let busy = false, go = 0, safety = 0;
  const forget = () => { try { sessionStorage.removeItem(KEY); } catch {} };
  const reset = () => {
    busy = false;
    clearTimeout(go);
    clearTimeout(safety);
    root.classList.remove('vrc-cover');
  };
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    reset();
    root.classList.remove('vrc-on', 'vrc-lift');
    forget();
  });
  addEventListener('click', (e) => {
    if (busy || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || still.matches) return;
    const a = e.target.closest?.('a[href]');
    if (!(a instanceof HTMLAnchorElement)) return;
    if (a.hasAttribute('download') || a.hasAttribute('data-course-mode') || a.hasAttribute('data-no-curtain')) return;
    if (a.target && a.target !== '_self') return;
    let url;
    try { url = new URL(a.href, location.href); } catch { return; }
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    if (/\.[a-z0-9]+$/i.test(url.pathname) || url.pathname.startsWith('/api/')) return;
    e.preventDefault();
    busy = true;
    try { sessionStorage.setItem(KEY, String(Date.now())); } catch {}
    root.classList.add('vrc-cover');
    go = setTimeout(() => location.assign(url.href), COVER);
    safety = setTimeout(() => { reset(); forget(); }, SAFETY);
  });
}
