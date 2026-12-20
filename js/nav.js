export function go(path, replace = false){
  const target = '#' + (path.startsWith('/') ? path : '/' + path);
  if (replace) {
    const url = location.pathname + location.search + target;
    history.replaceState({ lumiDepth: window.__lumiDepth || 0 }, '', url);
    window.__lumiNavReplace = true;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else if (location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = target;
  }
}

export function back(fallback = '/inicio'){
  if (window.__lumiDepth > 0) {
    history.back();
  } else {
    go(fallback, true);
  }
}

export function parseRoute(){
  const raw = (location.hash || '#/inicio').slice(1);
  const [pathPart, queryPart = ''] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : '/' + pathPart;
  const query = {};
  queryPart.split('&').filter(Boolean).forEach(pair => {
    const [k, v = ''] = pair.split('=');
    query[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' '));
  });
  return { path, query };
}

export function setTitle(title, sub = '', opts = {}){
  window.dispatchEvent(new CustomEvent('lumi:title', { detail:{ title, sub, ...opts } }));
}
