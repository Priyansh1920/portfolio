// Line-drawn article covers. Each post's `cover` names one of these.
// Every cover takes its color from `currentColor`, set per cover in App.css.

const props = { "aria-hidden": true, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" };

export const covers = {
  layers: (
    <svg width="190" height="110" viewBox="0 0 190 110" {...props}>
      <rect x="20" y="8" width="150" height="22" rx="6" strokeOpacity=".9" />
      <rect x="20" y="44" width="150" height="22" rx="6" strokeOpacity=".55" />
      <rect x="20" y="80" width="150" height="22" rx="6" strokeOpacity=".3" />
      <circle cx="36" cy="19" r="3" fill="currentColor" stroke="none" />
      <path d="M50 19h60M50 55h40M50 91h80" strokeOpacity=".45" />
      <path d="M178 19c10 0 10 72 0 72" strokeDasharray="3 4" strokeOpacity=".5" />
    </svg>
  ),
  network: (
    <svg width="200" height="110" viewBox="0 0 200 110" {...props}>
      <circle cx="100" cy="55" r="44" strokeOpacity=".25" />
      <ellipse cx="100" cy="55" rx="44" ry="16" strokeOpacity=".25" />
      <path d="M100 11v88" strokeOpacity=".25" />
      <path d="M100 55L30 22M100 55L172 26M100 55L24 92M100 55L178 88" strokeDasharray="3 4" strokeOpacity=".55" />
      <circle cx="100" cy="55" r="5" fill="currentColor" stroke="none" />
      <g fill="var(--cover)">
        <rect x="24" y="16" width="12" height="12" rx="3" />
        <rect x="166" y="20" width="12" height="12" rx="3" />
        <rect x="18" y="86" width="12" height="12" rx="3" />
        <rect x="172" y="82" width="12" height="12" rx="3" />
      </g>
    </svg>
  ),
  racks: (
    <svg width="200" height="110" viewBox="0 0 200 110" {...props}>
      <g strokeOpacity=".5">
        <rect x="22" y="14" width="34" height="82" rx="5" />
        <rect x="66" y="14" width="34" height="82" rx="5" />
        <rect x="110" y="14" width="34" height="82" rx="5" />
      </g>
      <path d="M30 30h18M30 40h18M74 30h18M74 40h18M118 30h18M118 40h18M39 96v6h88v-6M83 102v4" strokeOpacity=".4" />
      <rect x="158" y="40" width="26" height="30" rx="4" strokeOpacity=".9" />
      <path d="M164 50h14M164 58h9" strokeOpacity=".9" />
      <path d="M144 55h12" strokeDasharray="2 3" />
    </svg>
  )
};
