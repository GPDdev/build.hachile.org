// Project sprites use a 24 x 24 pixel grid, with the same silhouette at every size.
const sprites = {
  mail: `
    <path fill="#456ee8" d="M2 8h20v13H2z"/>
    <path fill="#608dff" d="M2 7h2V6h2V5h2V4h2V3h4v1h2v1h2v1h2v1h2v3H2z"/>
    <path fill="#234ba7" d="M3 9h18v10H3z"/>
    <path fill="#e0f0ff" d="M6 5h12v12H6z"/>
    <path fill="#94baff" d="M8 7h8v1H8zm0 3h6v1H8z"/>
    <path fill="#76acff" d="M1 9h2v1h2v1h2v1h2v1h2v3H9v1H7v1H5v1H3v1H1zm22 0h-2v1h-2v1h-2v1h-2v1h-2v3h2v1h2v1h2v1h2v1h2z"/>
    <path fill="#5085fb" d="M2 19h2v-1h2v-1h2v-1h2v-1h4v1h2v1h2v1h2v1h2v1H2z"/>
    <path fill="#acd8ff" d="M1 9h2v1H1zm2 1h2v1H3zm2 1h2v1H5zm2 1h2v1H7zm2 1h2v1H9zm12-4h2v1h-2zm-2 1h2v1h-2zm-2 1h2v1h-2zm-2 1h2v1h-2zm-2 1h2v1h-2z"/>
    <path fill="#ff9c35" d="M10 13h4v1h1v3h-1v1h-4v-1H9v-3h1z"/><path fill="#ffe7a0" d="M10 14h3v1h-2v1h-1z"/>`,
  room: `
    <path fill="#d88640" d="M2 9h20v12H2z"/><path fill="#ffc561" d="M3 9h18v11H3z"/>
    <path fill="#56bab2" d="M1 8h22v2H1zm2-2h18v2H3z"/>
    <path fill="#f6a34b" d="M7 7h10v14H7z"/><path fill="#ffe1a0" d="M8 7h1V6h1V5h4v1h1v1h1v14H8z"/>
    <path fill="#f26a45" d="M6 7h1V6h1V5h1V4h1V3h4v1h1v1h1v1h1v1h1v2h-2V8h-1V7h-1V6h-4v1H9v1H8v1H6z"/>
    <path fill="#273b67" d="M10 8h4v4h-4zm0 7h4v6h-4zm-6-4h2v3H4zm0 5h2v3H4zm14-5h2v3h-2zm0 5h2v3h-2z"/>
    <path fill="#87d7f3" d="M4 11h2v2H4zm0 5h2v2H4zm14-5h2v2h-2zm0 5h2v2h-2zm-8 0h1v4h-1zm3 0h1v4h-1z"/>
    <path fill="#fff5cc" d="M11 8h1v2h1v1h-2zM1 21h22v1H1z"/>
    <path fill="#82cb78" d="M1 18h2v1h1v2H0v-2h1zm20 0h2v1h1v2h-4v-2h1z"/>`,
  os: `
    <path fill="#8574cc" d="M2 4h19v1h1v13h-2v1H4v-1H2zm-1 16h21v2H1z"/>
    <path fill="#cbb9ff" d="M2 3h17v1h1v13H1V4h1zm0 16h17v2H1v-1h1z"/>
    <path fill="#eee5ff" d="M2 3h17v1H2zM1 4h1v12H1zm1 15h17v1H2z"/>
    <path fill="#463e85" d="M4 5h13v1h1v8H3V6h1zM5 17h11v1H5zM3 20h11v1H3z"/>
    <path fill="#1c2548" d="M4 6h13v7H4z"/>
    <path fill="#70f2d1" d="M6 7h1v1H6zm1 1h1v1H7zm1 1h1v1H8zm-1 1h1v1H7zm-1 1h1v1H6zm4 0h5v1h-5zm6 4h2v1h-2z"/>
    <path fill="#a493ed" d="M3 15h6v1H3zm16 4h3v2h-3z"/>`,
  learn: `
    <path fill="#bd4471" d="M1 5h22v15H1z"/><path fill="#fc7e9c" d="M1 4h21v14H1z"/>
    <path fill="#ffb1c6" d="M2 4h19v1H2zM1 5h1v12H1z"/>
    <path fill="#622b65" d="M3 6h17v10H3z"/><path fill="#361f48" d="M4 7h15v8H4z"/>
    <path fill="#ffd88f" d="M10 8h1v1h2v1h2v2h-2v1h-2v1h-1z"/>
    <path fill="#fc7e9c" d="M10 19h4v2h4v1H6v-1h4z"/><path fill="#fff4c9" d="M18 17h2v1h-2zM4 1h2v2H4z"/>`,
  team: `
    <path fill="#427fea" d="M13 10h7v1h2v2h1v6H12z"/><path fill="#70c7ff" d="M14 11h6v1h1v1h1v4h-8z"/>
    <path fill="#ffb979" d="M14 5h6v5h-6z"/><path fill="#806ef3" d="M14 3h5v1h2v4h-2V6h-5v1h-2V5h1V4h1z"/>
    <path fill="#228872" d="M4 12h8v1h2v1h1v2h1v5H1v-5h1v-2h2z"/>
    <path fill="#62deb1" d="M4 13h8v1h2v2h1v3H1v-3h1v-2h2z"/>
    <path fill="#ffce94" d="M4 7h8v5h-2v2H6v-2H4z"/><path fill="#985335" d="M5 4h6v1h1v1h1v4h-2V8H8v1H5v2H3V6h2z"/>
    <path fill="#ff964d" d="M5 4h6v1h1v1H8v1H4V5h1z"/><path fill="#1b2841" d="M6 10h1v1H6zm4 0h1v1h-1zm5-3h1v1h-1zm3 0h1v1h-1z"/>
    <path fill="#bcffe5" d="M4 14h2v1H4v2H3v-2h1zm4 1h2v1H8z"/>`,
  tap: `
    <path fill="#468aab" d="M6 2h12v1h1v18h-1v1H6v-1H5V3h1z"/>
    <path fill="#68dfc1" d="M6 1h11v1h1v18H5V2h1z"/><path fill="#c0ffe9" d="M6 1h11v1H6zM5 2h1v17H5z"/>
    <path fill="#1d3454" d="M7 4h9v13H7zM9 2h5v1H9zm1 16h3v1h-3z"/>
    <path fill="#ffdf84" d="M12 6h2v2h-1v2h-1v1h3v1h-2v2h-2v2H9v-2h1v-2H8v-2h2V8h2z"/>
    <path fill="#94f4b8" d="M1 6h2v1H1zm1 2h1v1H2zm19 3h2v1h-2zm-1-3h1v1h-1z"/>`,
  tj: `
    <path fill="#4868b8" d="M2 5h20v8h-1v3h-2v2h-2v2h-3v2h-4v-2H7v-2H5v-2H3v-3H2z"/>
    <path fill="#8fbaff" d="M2 4h5V3h3V2h4v1h3v1h5v8h-1v2h-2v2h-2v2h-3v2h-4v-2H7v-2H5v-2H3v-2H2z"/>
    <path fill="#254286" d="M5 6h3V5h3V4h2v1h3v1h3v6h-1v2h-2v2h-2v1h-4v-1H8v-2H6v-2H5z"/>
    <path fill="#ffb145" d="M8 10h8v5H8z"/><path fill="#ffedab" d="M9 10V8h1V7h4v1h1v2h-1V9h-1V8h-2v1h-1v1zM8 10h8v1H8z"/>
    <path fill="#6e4138" d="M11 12h2v2h-2z"/>`,
  campus: `
    <path fill="#388497" d="M0 16h3v-3h3v-2h12v2h3v3h3v3h-3v1h-4v2H7v-2H3v-1H0z"/>
    <path fill="#98cf6d" d="M1 15h2v-2h17v1h2v3h-4v2H7v-1H4v-1H1z"/>
    <path fill="#fbb36b" d="M7 8h10v8H7z"/><path fill="#ffdf95" d="M10 5h4v11h-4zm-3 5h9v2H7z"/>
    <path fill="#c85c3e" d="M6 9h1V8h2V7h6v1h2v1h1v1H6zm3-4h1V4h1V3h2v1h1v1h1v1H9z"/>
    <path fill="#4d4350" d="M11 12h2v4h-2zm0-5h2v2h-2zm-3 4h1v2H8zm7 0h1v2h-1z"/>
    <path fill="#3f9364" d="M2 10h1V8h2v2h1v5H2zm16-1h1V7h2v2h1v5h-4z"/><path fill="#8be19b" d="M2 10h1V8h1v4H2zm16-1h1V7h1v4h-2z"/>
    <path fill="#ffc95a" d="M12 0h4v2h-3v1h-1z"/>`,
  relay: `
    <path fill="#bf7f36" d="M2 5h19v15H2z"/><path fill="#f1a841" d="M2 4h20v14H2z"/>
    <path fill="#fff2bd" d="M3 3h7v1h2v1h1V4h2V3h6v13h-7v1h-4v-1H3z"/>
    <path fill="#e3ac63" d="M11 5h2v12h-2zM5 7h5v1H5zm0 3h5v1H5zm0 3h4v1H5zm9-5h4v1h-4zm0 3h4v1h-4z"/>
    <path fill="#ff6d5a" d="M15 3h4v9h-1v-1h-2v1h-1z"/>`
};

export function sprite(id) {
  return `<svg class="sprite" viewBox="0 0 24 24" aria-hidden="true" shape-rendering="crispEdges">${sprites[id]}</svg>`;
}

const paths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.8M3 12h.8M3 19h.8"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  language: '<path d="M2 5h12M8 2v3m3 0C10 11 6 15 2 16m3-8c1 3 3 5 6 7m0 6 5-12 5 12m-8-4h6"/>',
  test: '<path d="M8 3h8M10 3v6l-6 9q-1.5 3 2 3h12q3.5 0 2-3l-6-9V3M7 14h10m-6 3h.3"/>',
  idea: '<path d="M8.5 17v-1c0-2-3.5-3.5-3.5-7a7 7 0 1 1 14 0c0 3.5-3.5 5-3.5 7v1zM10 21h4"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external: '<path d="M6 18 18 6M7 6h11v11"/>',
  back: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',
  history: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8m0-5v5h5m4-1v6l4 2"/>',
  board: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8v5m4-5v8m4-8v3"/>'
};

export function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
