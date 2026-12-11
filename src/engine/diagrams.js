// SplitGrid Two-Frame Start -> End Inline SVG Movement Diagrams (26 Biomechanical Archetypes)

let _markerSeq = 0;
function frameSvg(startMarkup, endMarkup, label) {
  const mid = `sg-arr-${++_markerSeq}`;
  const sm = startMarkup.replace(/url\(#sg-arr\)/g, `url(#${mid})`);
  const em = endMarkup.replace(/url\(#sg-arr\)/g, `url(#${mid})`);
  return `<svg viewBox="0 0 240 100" class="diagram-svg" role="img" aria-label="${label} movement diagram (Start to End)">
    <defs>
      <marker id="${mid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#a3e635"/>
      </marker>
    </defs>
    <rect x="2" y="2" width="106" height="96" rx="10" fill="var(--diag-bg)" stroke="var(--border)" stroke-width="1"/>
    <rect x="132" y="2" width="106" height="96" rx="10" fill="var(--diag-bg)" stroke="var(--border)" stroke-width="1"/>
    <text x="10" y="15" font-size="8" font-weight="700" fill="var(--muted)" letter-spacing="0.06em">START</text>
    <text x="140" y="15" font-size="8" font-weight="700" fill="#a3e635" letter-spacing="0.06em">END</text>
    <path d="M112 50 L126 50" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" marker-end="url(#${mid})"/>
    <g stroke="var(--diag-fig)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">${sm}</g>
    <g transform="translate(130,0)" stroke="var(--diag-fig)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">${em}</g>
  </svg>`;
}

const ARCHETYPES = {
  flat_press: {
    label: 'Flat Press',
    start: `<line x1="20" y1="74" x2="88" y2="74" stroke="var(--muted)" stroke-width="4"/><circle cx="30" cy="64" r="6"/><line x1="36" y1="68" x2="72" y2="68"/><line x1="72" y1="68" x2="82" y2="86"/><polyline points="46,68 42,56 54,52"/><line x1="46" y1="48" x2="62" y2="48" stroke="#38bdf8" stroke-width="4"/><path d="M54 44 L54 28" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="20" y1="74" x2="88" y2="74" stroke="var(--muted)" stroke-width="4"/><circle cx="30" cy="64" r="6"/><line x1="36" y1="68" x2="72" y2="68"/><line x1="72" y1="68" x2="82" y2="86"/><line x1="48" y1="68" x2="52" y2="30"/><line x1="42" y1="28" x2="62" y2="28" stroke="#a3e635" stroke-width="4"/>`,
  },
  incline_press: {
    label: 'Incline Press',
    start: `<line x1="22" y1="54" x2="78" y2="80" stroke="var(--muted)" stroke-width="4"/><circle cx="32" cy="46" r="6"/><line x1="36" y1="52" x2="68" y2="70"/><line x1="68" y1="70" x2="82" y2="86"/><polyline points="46,56 44,44 58,42"/><circle cx="58" cy="40" r="4" fill="#38bdf8" stroke="none"/><path d="M58 34 L62 20" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="22" y1="54" x2="78" y2="80" stroke="var(--muted)" stroke-width="4"/><circle cx="32" cy="46" r="6"/><line x1="36" y1="52" x2="68" y2="70"/><line x1="68" y1="70" x2="82" y2="86"/><line x1="46" y1="56" x2="60" y2="22"/><circle cx="60" cy="20" r="4" fill="#a3e635" stroke="none"/>`,
  },
  chest_fly: {
    label: 'Chest Fly',
    start: `<circle cx="54" cy="28" r="6"/><line x1="54" y1="34" x2="54" y2="66"/><line x1="54" y1="66" x2="44" y2="88"/><line x1="54" y1="66" x2="64" y2="88"/><polyline points="54,42 32,44 22,48"/><polyline points="54,42 76,44 86,48"/><path d="M24 54 Q40 60 48 52" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/><path d="M84 54 Q68 60 60 52" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="54" cy="28" r="6"/><line x1="54" y1="34" x2="54" y2="66"/><line x1="54" y1="66" x2="44" y2="88"/><line x1="54" y1="66" x2="64" y2="88"/><polyline points="54,42 42,46 52,50"/><polyline points="54,42 66,46 56,50"/><circle cx="54" cy="50" r="4" fill="#a3e635" stroke="none"/>`,
  },
  pushup: {
    label: 'Push-Up',
    start: `<line x1="14" y1="84" x2="94" y2="84" stroke="var(--muted)" stroke-width="2"/><circle cx="28" cy="48" r="5"/><line x1="33" y1="52" x2="80" y2="82"/><line x1="40" y1="56" x2="36" y2="83"/><path d="M52 54 L52 68" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="14" y1="84" x2="94" y2="84" stroke="var(--muted)" stroke-width="2"/><circle cx="28" cy="68" r="5"/><line x1="34" y1="72" x2="82" y2="82"/><polyline points="42,74 34,64 38,83"/>`,
  },
  lat_pull: {
    label: 'Front Lat Pulldown',
    start: `<line x1="54" y1="8" x2="54" y2="20" stroke="#38bdf8" stroke-width="2"/><line x1="30" y1="20" x2="78" y2="20" stroke="#38bdf8" stroke-width="3"/><circle cx="54" cy="46" r="6"/><line x1="54" y1="52" x2="54" y2="78"/><line x1="42" y1="78" x2="66" y2="78" stroke="var(--muted)" stroke-width="4"/><polyline points="54,56 38,38 34,21"/><polyline points="54,56 70,38 74,21"/><path d="M54 26 L54 38" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="54" y1="8" x2="54" y2="54" stroke="#a3e635" stroke-width="2"/><line x1="30" y1="54" x2="78" y2="54" stroke="#a3e635" stroke-width="3"/><circle cx="54" cy="44" r="6"/><line x1="54" y1="50" x2="54" y2="78"/><line x1="42" y1="78" x2="66" y2="78" stroke="var(--muted)" stroke-width="4"/><polyline points="54,54 36,64 34,54"/><polyline points="54,54 72,64 74,54"/>`,
  },
  cable_pull: {
    label: 'Straight-Arm Cable Pull',
    start: `<line x1="20" y1="16" x2="48" y2="34" stroke="#38bdf8" stroke-width="2"/><circle cx="64" cy="30" r="6"/><line x1="64" y1="36" x2="68" y2="64"/><line x1="68" y1="64" x2="62" y2="88"/><line x1="68" y1="64" x2="76" y2="88"/><line x1="64" y1="42" x2="44" y2="34"/><path d="M40 40 Q42 56 54 64" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="20" y1="16" x2="58" y2="66" stroke="#a3e635" stroke-width="2"/><circle cx="64" cy="30" r="6"/><line x1="64" y1="36" x2="68" y2="64"/><line x1="68" y1="64" x2="62" y2="88"/><line x1="68" y1="64" x2="76" y2="88"/><line x1="64" y1="42" x2="58" y2="66"/>`,
  },
  pullup: {
    label: 'Chin-Up / Hang',
    start: `<line x1="22" y1="18" x2="86" y2="18" stroke="#38bdf8" stroke-width="4"/><circle cx="54" cy="44" r="6"/><line x1="54" y1="50" x2="54" y2="74"/><line x1="54" y1="74" x2="48" y2="90"/><line x1="54" y1="74" x2="60" y2="90"/><line x1="54" y1="52" x2="40" y2="19"/><line x1="54" y1="52" x2="68" y2="19"/><path d="M84 60 L84 36" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="22" y1="18" x2="86" y2="18" stroke="#a3e635" stroke-width="4"/><circle cx="54" cy="22" r="6"/><line x1="54" y1="28" x2="54" y2="56"/><line x1="54" y1="56" x2="48" y2="76"/><line x1="54" y1="56" x2="60" y2="76"/><polyline points="54,32 36,42 40,19"/><polyline points="54,32 72,42 68,19"/>`,
  },
  row: {
    label: 'Horizontal Row',
    start: `<line x1="16" y1="52" x2="44" y2="52" stroke="#38bdf8" stroke-width="2"/><circle cx="70" cy="34" r="6"/><line x1="70" y1="40" x2="70" y2="68"/><line x1="70" y1="68" x2="40" y2="72"/><line x1="40" y1="72" x2="36" y2="86"/><line x1="70" y1="46" x2="44" y2="52"/><path d="M44 42 L64 42" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="16" y1="52" x2="62" y2="52" stroke="#a3e635" stroke-width="2"/><circle cx="70" cy="34" r="6"/><line x1="70" y1="40" x2="70" y2="68"/><line x1="70" y1="68" x2="40" y2="72"/><line x1="40" y1="72" x2="36" y2="86"/><polyline points="70,46 82,56 62,52"/>`,
  },
  hinge: {
    label: 'Hip Hinge / RDL',
    start: `<circle cx="54" cy="26" r="6"/><line x1="54" y1="32" x2="54" y2="60"/><line x1="54" y1="60" x2="50" y2="88"/><line x1="54" y1="60" x2="58" y2="88"/><line x1="54" y1="38" x2="46" y2="62"/><circle cx="46" cy="64" r="4" fill="#38bdf8" stroke="none"/><path d="M64 42 Q74 52 72 62" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="34" cy="46" r="6"/><line x1="40" y1="48" x2="66" y2="56"/><line x1="66" y1="56" x2="60" y2="88"/><line x1="44" y1="50" x2="42" y2="74"/><circle cx="42" cy="76" r="4" fill="#a3e635" stroke="none"/>`,
  },
  overhead_press: {
    label: 'Overhead Press',
    start: `<circle cx="54" cy="34" r="6"/><line x1="54" y1="40" x2="54" y2="70"/><line x1="42" y1="70" x2="66" y2="70" stroke="var(--muted)" stroke-width="4"/><polyline points="54,46 36,48 36,36"/><polyline points="54,46 72,48 72,36"/><circle cx="36" cy="34" r="4" fill="#38bdf8" stroke="none"/><circle cx="72" cy="34" r="4" fill="#38bdf8" stroke="none"/><path d="M36 28 L36 14" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/><path d="M72 28 L72 14" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="54" cy="34" r="6"/><line x1="54" y1="40" x2="54" y2="70"/><line x1="42" y1="70" x2="66" y2="70" stroke="var(--muted)" stroke-width="4"/><line x1="54" y1="44" x2="42" y2="16"/><line x1="54" y1="44" x2="66" y2="16"/><circle cx="42" cy="14" r="4" fill="#a3e635" stroke="none"/><circle cx="66" cy="14" r="4" fill="#a3e635" stroke="none"/>`,
  },
  lateral_raise: {
    label: 'Lateral / Front Raise',
    start: `<circle cx="54" cy="26" r="6"/><line x1="54" y1="32" x2="54" y2="62"/><line x1="54" y1="62" x2="46" y2="88"/><line x1="54" y1="62" x2="62" y2="88"/><line x1="54" y1="38" x2="44" y2="60"/><line x1="54" y1="38" x2="64" y2="60"/><path d="M38 56 Q28 48 26 38" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/><path d="M70 56 Q80 48 82 38" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="54" cy="26" r="6"/><line x1="54" y1="32" x2="54" y2="62"/><line x1="54" y1="62" x2="46" y2="88"/><line x1="54" y1="62" x2="62" y2="88"/><line x1="54" y1="38" x2="22" y2="38"/><line x1="54" y1="38" x2="86" y2="38"/><circle cx="20" cy="38" r="4" fill="#a3e635" stroke="none"/><circle cx="88" cy="38" r="4" fill="#a3e635" stroke="none"/>`,
  },
  face_pull: {
    label: 'Face Pull / Rear Fly',
    start: `<line x1="16" y1="36" x2="40" y2="38" stroke="#38bdf8" stroke-width="2"/><circle cx="68" cy="30" r="6"/><line x1="68" y1="36" x2="68" y2="66"/><line x1="68" y1="66" x2="60" y2="88"/><line x1="68" y1="66" x2="76" y2="88"/><line x1="68" y1="40" x2="40" y2="38"/><path d="M40 30 L58 30" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="16" y1="36" x2="60" y2="32" stroke="#a3e635" stroke-width="2"/><circle cx="68" cy="30" r="6"/><line x1="68" y1="36" x2="68" y2="66"/><line x1="68" y1="66" x2="60" y2="88"/><line x1="68" y1="66" x2="76" y2="88"/><polyline points="68,40 80,32 60,32"/>`,
  },
  squat: {
    label: 'Squat',
    start: `<circle cx="54" cy="24" r="6"/><line x1="54" y1="30" x2="54" y2="58"/><line x1="54" y1="58" x2="46" y2="88"/><line x1="54" y1="58" x2="62" y2="88"/><line x1="54" y1="36" x2="40" y2="44"/><path d="M74 36 L74 60" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="48" cy="40" r="6"/><line x1="50" y1="46" x2="62" y2="68"/><polyline points="62,68 42,68 46,88"/><polyline points="62,68 46,72 52,88"/><line x1="50" y1="50" x2="36" y2="50"/>`,
  },
  lunge: {
    label: 'Lunge / Split Squat',
    start: `<circle cx="54" cy="24" r="6"/><line x1="54" y1="30" x2="54" y2="58"/><line x1="54" y1="58" x2="42" y2="88"/><line x1="54" y1="58" x2="68" y2="88"/><path d="M78 36 L78 58" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="54" cy="38" r="6"/><line x1="54" y1="44" x2="54" y2="68"/><polyline points="54,68 34,68 34,88"/><polyline points="54,68 68,84 82,84"/>`,
  },
  leg_press: {
    label: 'Leg Press Machine',
    start: `<line x1="20" y1="54" x2="44" y2="80" stroke="var(--muted)" stroke-width="4"/><circle cx="28" cy="52" r="5"/><line x1="32" y1="58" x2="48" y2="76"/><polyline points="48,76 58,56 72,50"/><line x1="76" y1="38" x2="70" y2="62" stroke="#38bdf8" stroke-width="4"/><path d="M76 46 L90 36" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="20" y1="54" x2="44" y2="80" stroke="var(--muted)" stroke-width="4"/><circle cx="28" cy="52" r="5"/><line x1="32" y1="58" x2="48" y2="76"/><line x1="48" y1="76" x2="84" y2="42"/><line x1="90" y1="28" x2="82" y2="52" stroke="#a3e635" stroke-width="4"/>`,
  },
  calf_raise: {
    label: 'Calf Raise',
    start: `<rect x="38" y="84" width="32" height="8" rx="2" fill="var(--muted)" stroke="none"/><circle cx="54" cy="26" r="6"/><line x1="54" y1="32" x2="54" y2="60"/><line x1="54" y1="60" x2="54" y2="84"/><path d="M74 72 L74 52" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<rect x="38" y="84" width="32" height="8" rx="2" fill="var(--muted)" stroke="none"/><circle cx="54" cy="18" r="6"/><line x1="54" y1="24" x2="54" y2="52"/><line x1="54" y1="52" x2="54" y2="76"/><line x1="54" y1="76" x2="58" y2="84" stroke="#a3e635"/>`,
  },
  bicep_curl: {
    label: 'Bicep / Hammer Curl',
    start: `<circle cx="54" cy="24" r="6"/><line x1="54" y1="30" x2="54" y2="62"/><line x1="54" y1="62" x2="48" y2="88"/><line x1="54" y1="62" x2="60" y2="88"/><line x1="54" y1="38" x2="46" y2="62"/><circle cx="46" cy="64" r="4" fill="#38bdf8" stroke="none"/><path d="M36 60 Q28 48 36 38" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="54" cy="24" r="6"/><line x1="54" y1="30" x2="54" y2="62"/><line x1="54" y1="62" x2="48" y2="88"/><line x1="54" y1="62" x2="60" y2="88"/><polyline points="54,38 50,52 40,38"/><circle cx="40" cy="36" r="4" fill="#a3e635" stroke="none"/>`,
  },
  tricep_push: {
    label: 'Tricep Cable Pushdown',
    start: `<line x1="34" y1="10" x2="34" y2="48" stroke="#38bdf8" stroke-width="2"/><circle cx="62" cy="26" r="6"/><line x1="62" y1="32" x2="62" y2="64"/><line x1="62" y1="64" x2="56" y2="88"/><line x1="62" y1="64" x2="68" y2="88"/><polyline points="62,38 58,50 38,48"/><path d="M34 54 L38 70" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="34" y1="10" x2="50" y2="70" stroke="#a3e635" stroke-width="2"/><circle cx="62" cy="26" r="6"/><line x1="62" y1="32" x2="62" y2="64"/><line x1="62" y1="64" x2="56" y2="88"/><line x1="62" y1="64" x2="68" y2="88"/><line x1="62" y1="38" x2="52" y2="70"/>`,
  },
  tricep_over: {
    label: 'Overhead Tricep Extension',
    start: `<circle cx="54" cy="30" r="6"/><line x1="54" y1="36" x2="54" y2="66"/><line x1="54" y1="66" x2="46" y2="88"/><line x1="54" y1="66" x2="62" y2="88"/><polyline points="54,42 50,22 64,28"/><circle cx="66" cy="28" r="4" fill="#38bdf8" stroke="none"/><path d="M66 22 Q62 12 52 12" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="54" cy="30" r="6"/><line x1="54" y1="36" x2="54" y2="66"/><line x1="54" y1="66" x2="46" y2="88"/><line x1="54" y1="66" x2="62" y2="88"/><line x1="54" y1="42" x2="50" y2="14"/><circle cx="50" cy="12" r="4" fill="#a3e635" stroke="none"/>`,
  },
  forearm: {
    label: 'Forearm / Grip Work',
    start: `<line x1="20" y1="66" x2="66" y2="66" stroke="var(--muted)" stroke-width="4"/><line x1="24" y1="60" x2="66" y2="60"/><line x1="66" y1="60" x2="80" y2="72"/><circle cx="82" cy="74" r="5" fill="#38bdf8" stroke="none"/><path d="M84 64 L84 46" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="20" y1="66" x2="66" y2="66" stroke="var(--muted)" stroke-width="4"/><line x1="24" y1="60" x2="66" y2="60"/><line x1="66" y1="60" x2="80" y2="48"/><circle cx="82" cy="46" r="5" fill="#a3e635" stroke="none"/>`,
  },
  crunch: {
    label: 'Core / Dead Bug',
    start: `<line x1="14" y1="82" x2="94" y2="82" stroke="var(--muted)" stroke-width="2"/><circle cx="26" cy="72" r="5"/><line x1="32" y1="76" x2="64" y2="76"/><polyline points="64,76 64,56 80,56"/><line x1="40" y1="76" x2="40" y2="52"/><path d="M82 62 L90 72" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="14" y1="82" x2="94" y2="82" stroke="var(--muted)" stroke-width="2"/><circle cx="26" cy="72" r="5"/><line x1="32" y1="76" x2="64" y2="76"/><line x1="64" y1="76" x2="92" y2="72"/><line x1="40" y1="76" x2="18" y2="62"/>`,
  },
  plank: {
    label: 'Plank / Bird-Dog',
    start: `<line x1="14" y1="82" x2="94" y2="82" stroke="var(--muted)" stroke-width="2"/><circle cx="26" cy="56" r="5"/><line x1="32" y1="60" x2="72" y2="60"/><line x1="36" y1="60" x2="36" y2="80"/><line x1="68" y1="60" x2="68" y2="80"/><path d="M74 52 L90 52" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="14" y1="82" x2="94" y2="82" stroke="var(--muted)" stroke-width="2"/><circle cx="32" cy="56" r="5"/><line x1="38" y1="60" x2="70" y2="60"/><line x1="38" y1="60" x2="18" y2="54" stroke="#a3e635"/><line x1="70" y1="60" x2="92" y2="54" stroke="#a3e635"/><line x1="42" y1="60" x2="42" y2="80"/><line x1="66" y1="60" x2="66" y2="80"/>`,
  },
  pallof: {
    label: 'Pallof / Anti-Rotation',
    start: `<line x1="16" y1="48" x2="54" y2="48" stroke="#38bdf8" stroke-width="2"/><circle cx="62" cy="26" r="6"/><line x1="62" y1="32" x2="62" y2="62"/><polyline points="62,62 52,78 68,84"/><polyline points="62,42 54,48"/><path d="M48 40 L34 40" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="16" y1="48" x2="34" y2="48" stroke="#a3e635" stroke-width="2"/><circle cx="62" cy="26" r="6"/><line x1="62" y1="32" x2="62" y2="62"/><polyline points="62,62 52,78 68,84"/><line x1="62" y1="42" x2="34" y2="48"/>`,
  },
  cardio_treadmill: {
    label: 'Incline Treadmill Walk',
    start: `<line x1="18" y1="84" x2="88" y2="74" stroke="#38bdf8" stroke-width="4"/><circle cx="54" cy="26" r="6"/><line x1="54" y1="32" x2="52" y2="56"/><line x1="52" y1="56" x2="42" y2="78"/><line x1="52" y1="56" x2="64" y2="75"/><path d="M74 44 L86 40" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<line x1="18" y1="84" x2="88" y2="74" stroke="#a3e635" stroke-width="4"/><circle cx="56" cy="24" r="6"/><line x1="56" y1="30" x2="54" y2="54"/><line x1="54" y1="54" x2="66" y2="76"/><line x1="54" y1="54" x2="42" y2="76"/>`,
  },
  cardio_cycle: {
    label: 'Indoor Cycling',
    start: `<circle cx="38" cy="74" r="12" stroke="#38bdf8" stroke-width="2.5"/><circle cx="72" cy="74" r="12" stroke="#38bdf8" stroke-width="2.5"/><circle cx="48" cy="30" r="5"/><line x1="48" y1="36" x2="46" y2="58"/><line x1="48" y1="40" x2="68" y2="48"/><polyline points="46,58 58,66 54,78"/>`,
    end: `<circle cx="38" cy="74" r="12" stroke="#a3e635" stroke-width="2.5"/><circle cx="72" cy="74" r="12" stroke="#a3e635" stroke-width="2.5"/><circle cx="48" cy="30" r="5"/><line x1="48" y1="36" x2="46" y2="58"/><line x1="48" y1="40" x2="68" y2="48"/><polyline points="46,58 56,74 62,64"/>`,
  },
  stretch: {
    label: 'Mobility & Posture Reset',
    start: `<circle cx="54" cy="28" r="6"/><line x1="54" y1="34" x2="54" y2="66"/><line x1="54" y1="66" x2="46" y2="88"/><line x1="54" y1="66" x2="62" y2="88"/><polyline points="54,42 36,44 36,28"/><polyline points="54,42 72,44 72,28"/><path d="M54 20 L54 10" stroke="#a3e635" stroke-width="2" marker-end="url(#sg-arr)"/>`,
    end: `<circle cx="54" cy="24" r="6"/><line x1="54" y1="30" x2="54" y2="62"/><polyline points="54,62 40,70 40,88"/><polyline points="54,62 66,82 78,84"/><line x1="54" y1="38" x2="54" y2="12" stroke="#a3e635"/>`,
  },
};

export function renderDiagramSvg(key) {
  const item = ARCHETYPES[key] || ARCHETYPES.flat_press;
  return frameSvg(item.start, item.end, item.label);
}

export const DIAGRAM_KEYS = Object.keys(ARCHETYPES);
