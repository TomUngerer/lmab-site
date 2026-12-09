/**
 * The few app icons the site draws, copied from the app's src/islands/icons.ts (Lucide paths squared off to match
 * the LMAB letters: square line ends, mitred joins). Same iconSvg, so the markup matches the app's.
 */
export const iconPaths = {
  home: '<path d="M3 10 12 3l9 7v11H3z"/><path d="M9.5 21v-7h5v7"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0 -7h-11a3.5 3.5 0 0 1 0 -7H15"/><circle cx="18" cy="5" r="3"/>',
  plane: '<path d="M10.5 2.5h3V9l8.5 5.5V17l-8.5-2.5V19l2.5 2v1.5L12 21.5l-4 1V21l2.5-2v-4.5L2 17v-2.5L10.5 9z"/>',
  music: '<path d="M9 18V5l12 -2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  more: '<path d="M4 11h2v2H4zM11 11h2v2h-2zM18 11h2v2h-2z"/>',
  checklist: '<path d="m9 11l3 3L22 4"/><path d="M21 12v7V21 H19H5H3 V19V5V3 H5h11"/>',
  listMusic: '<path d="M21 15V6"/><circle cx="18.5" cy="15.5" r="2.5"/><path d="M12 12H3M16 6H3M12 18H3"/>',
  chevronRight: '<path d="m9 18l6 -6l-6 -6"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71 -9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  check: '<path d="M20 6L9 17l-5 -5"/>',
  printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4H2 V16v-5V9 H4h16H22 V11v5V18 H20h-2"/><rect x="6" y="14" width="12" height="8"/>',
  guitar: '<path d="m11.9 12.1l4.514 -4.514"/><path d="M20.1 2.3a1 1 0 0 0 -1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1 -0.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414 -0.586L21.7 5.3a1 1 0 0 0 0 -1.4z"/><path d="m6 16l2 2"/><path d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5a3 3 0 0 1 -1.85 2.77l-0.92 0.38A2 2 0 0 0 12 18a4 4 0 0 1 -4 4a6 6 0 0 1 -6 -6a4 4 0 0 1 4 -4a2 2 0 0 0 1.85 -1.23z"/>',
} as const;
export type IconName = keyof typeof iconPaths;

export const iconSvg = (name: IconName, size = 20) =>
  `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${iconPaths[name]}</svg>`;
