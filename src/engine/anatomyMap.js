// SplitGrid Interactive Front & Back SVG Anatomical Muscle Map (18 Individually Addressable Sub-Muscles)

export const SUB_TO_GROUP = {
  chest_upper: 'chest',
  chest_mid: 'chest',
  chest_lower: 'chest',
  back_lats: 'back',
  back_mid: 'back',
  back_lower: 'back',
  shoulders_ant: 'shoulders',
  shoulders_lat: 'shoulders',
  shoulders_rear: 'shoulders',
  legs_quads: 'legs',
  legs_hams: 'legs',
  legs_glutes: 'legs',
  legs_calves: 'legs',
  arms_biceps: 'arms',
  arms_triceps: 'arms',
  arms_forearms: 'arms',
  core_abs: 'core',
  core_obliques: 'core',
};

export const SUB_LABELS = {
  chest_upper: 'Upper Chest',
  chest_mid: 'Mid Chest',
  chest_lower: 'Lower Chest',
  back_lats: 'Lats',
  back_mid: 'Mid-Back / Rhomboids',
  back_lower: 'Lower Back',
  shoulders_ant: 'Anterior Delts',
  shoulders_lat: 'Lateral Delts',
  shoulders_rear: 'Rear Delts',
  legs_quads: 'Quads',
  legs_hams: 'Hamstrings',
  legs_glutes: 'Glutes',
  legs_calves: 'Calves',
  arms_biceps: 'Biceps',
  arms_triceps: 'Triceps',
  arms_forearms: 'Forearms',
  core_abs: 'Abs',
  core_obliques: 'Obliques',
  cardio_steady: 'Steady Cardio',
  cardio_hiit: 'Conditioning / HIIT',
};

/**
 * mode = 'weekly' -> uses trainedGroups (Set) & selectedGroup
 * mode = 'exercise' -> uses primarySubs (Set) & secondarySubs (Set)
 */
export function renderAnatomyMap({
  mode = 'weekly',
  trainedGroups = new Set(),
  selectedGroup = null,
  primarySubs = new Set(),
  secondarySubs = new Set(),
  interactive = true,
} = {}) {
  const cls = (subId) => {
    const groupId = SUB_TO_GROUP[subId];
    const parts = ['muscle-region'];
    if (mode === 'weekly') {
      if (trainedGroups.has(groupId)) parts.push('is-trained');
      else parts.push('is-scheduled');
      if (selectedGroup === groupId) parts.push('is-selected');
    } else {
      if (primarySubs.has(subId)) parts.push('is-primary');
      else if (secondarySubs.has(subId)) parts.push('is-secondary');
      else parts.push('is-idle');
    }
    return parts.join(' ');
  };

  const attrs = (subId) => {
    const g = SUB_TO_GROUP[subId];
    const label = SUB_LABELS[subId];
    const base = `class="${cls(subId)}" data-sub="${subId}" data-group="${g}" aria-label="${label}"`;
    return interactive ? `${base} role="button" tabindex="0"` : base;
  };

  return `<div class="anatomy-wrap ${interactive ? 'anatomy-interactive' : 'anatomy-mini'}">
    <svg viewBox="0 0 340 270" class="anatomy-svg" role="group" aria-label="Front and Back Anatomical Muscle Map">
      <!-- Labels -->
      <text x="85" y="15" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)" letter-spacing="0.08em">FRONT</text>
      <text x="255" y="15" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)" letter-spacing="0.08em">BACK</text>

      <!-- FRONT SILHOUETTE -->
      <g class="body-base">
        <circle cx="85" cy="36" r="13"/>
        <rect x="79" y="48" width="12" height="9" rx="3"/>
        <path d="M58 60 Q85 54 112 60 L118 118 L104 146 L66 146 L52 118 Z"/>
        <path d="M66 146 L83 146 L81 248 L67 248 Z"/>
        <path d="M87 146 L104 146 L103 248 L89 248 Z"/>
        <path d="M44 64 L57 62 L51 138 L40 136 Z"/>
        <path d="M126 64 L113 62 L119 138 L130 136 Z"/>
      </g>

      <!-- FRONT MUSCLES -->
      <!-- Shoulders: Anterior & Lateral -->
      <g ${attrs('shoulders_lat')}>
        <path d="M46 62 Q43 72 48 80 L55 76 Q53 66 56 60 Z"/>
        <path d="M124 62 Q127 72 122 80 L115 76 Q117 66 114 60 Z"/>
      </g>
      <g ${attrs('shoulders_ant')}>
        <path d="M55 60 L64 62 L62 76 L54 75 Z"/>
        <path d="M115 60 L106 62 L108 76 L116 75 Z"/>
      </g>

      <!-- Chest: Upper, Mid, Lower -->
      <g ${attrs('chest_upper')}>
        <path d="M65 62 L84 64 L84 72 L64 71 Z"/>
        <path d="M105 62 L86 64 L86 72 L106 71 Z"/>
      </g>
      <g ${attrs('chest_mid')}>
        <path d="M63 73 L84 73 L84 84 L65 83 Z"/>
        <path d="M107 73 L86 73 L86 84 L105 83 Z"/>
      </g>
      <g ${attrs('chest_lower')}>
        <path d="M66 85 L84 85 L84 92 L69 91 Z"/>
        <path d="M104 85 L86 85 L86 92 L101 91 Z"/>
      </g>

      <!-- Core: Abs & Obliques -->
      <g ${attrs('core_abs')}>
        <rect x="75" y="95" width="9" height="12" rx="2.5"/>
        <rect x="86" y="95" width="9" height="12" rx="2.5"/>
        <rect x="75" y="109" width="9" height="12" rx="2.5"/>
        <rect x="86" y="109" width="9" height="12" rx="2.5"/>
        <rect x="76" y="123" width="8" height="14" rx="3"/>
        <rect x="86" y="123" width="8" height="14" rx="3"/>
      </g>
      <g ${attrs('core_obliques')}>
        <path d="M64 95 L73 96 L73 134 L66 128 Z"/>
        <path d="M106 95 L97 96 L97 134 L104 128 Z"/>
      </g>

      <!-- Arms: Biceps & Forearms -->
      <g ${attrs('arms_biceps')}>
        <path d="M47 82 L56 82 L54 108 L45 106 Z"/>
        <path d="M123 82 L114 82 L116 108 L125 106 Z"/>
      </g>
      <g ${attrs('arms_forearms')}>
        <path d="M44 110 L53 110 L49 138 L41 136 Z"/>
        <path d="M126 110 L117 110 L121 138 L129 136 Z"/>
      </g>

      <!-- Legs: Quads & Front Calves -->
      <g ${attrs('legs_quads')}>
        <path d="M66 146 L83 148 L81 198 L68 196 Z"/>
        <path d="M104 146 L87 148 L89 198 L102 196 Z"/>
      </g>
      <g ${attrs('legs_calves')}>
        <path d="M68 205 L79 205 L78 242 L70 242 Z"/>
        <path d="M102 205 L91 205 L92 242 L100 242 Z"/>
      </g>

      <!-- BACK SILHOUETTE -->
      <g class="body-base">
        <circle cx="255" cy="36" r="13"/>
        <rect x="249" y="48" width="12" height="9" rx="3"/>
        <path d="M228 60 Q255 54 282 60 L288 118 L274 146 L236 146 L222 118 Z"/>
        <path d="M236 146 L253 146 L251 248 L237 248 Z"/>
        <path d="M257 146 L274 146 L273 248 L259 248 Z"/>
        <path d="M214 64 L227 62 L221 138 L210 136 Z"/>
        <path d="M296 64 L283 62 L289 138 L300 136 Z"/>
      </g>

      <!-- BACK MUSCLES -->
      <!-- Shoulders: Rear Delts -->
      <g ${attrs('shoulders_rear')}>
        <path d="M217 62 Q215 73 222 80 L232 76 L230 61 Z"/>
        <path d="M293 62 Q295 73 288 80 L278 76 L280 61 Z"/>
      </g>

      <!-- Back: Mid-Back/Rhomboids, Lats, Lower Back -->
      <g ${attrs('back_mid')}>
        <path d="M245 57 L265 57 L273 84 L255 96 L237 84 Z"/>
      </g>
      <g ${attrs('back_lats')}>
        <path d="M232 78 L244 92 L246 116 L232 108 Z"/>
        <path d="M278 78 L266 92 L264 116 L278 108 Z"/>
      </g>
      <g ${attrs('back_lower')}>
        <path d="M245 108 L265 108 L267 134 L243 134 Z"/>
      </g>

      <!-- Arms: Triceps & Rear Forearms -->
      <g ${attrs('arms_triceps')}>
        <path d="M217 82 L226 82 L224 108 L215 106 Z"/>
        <path d="M293 82 L284 82 L286 108 L295 106 Z"/>
      </g>
      <g ${attrs('arms_forearms')}>
        <path d="M214 110 L223 110 L219 138 L211 136 Z"/>
        <path d="M296 110 L287 110 L291 138 L299 136 Z"/>
      </g>

      <!-- Legs: Glutes, Hamstrings, Calves -->
      <g ${attrs('legs_glutes')}>
        <path d="M235 137 L254 137 L254 162 L235 158 Z"/>
        <path d="M275 137 L256 137 L256 162 L275 158 Z"/>
      </g>
      <g ${attrs('legs_hams')}>
        <path d="M236 164 L253 164 L251 200 L238 198 Z"/>
        <path d="M274 164 L257 164 L259 200 L272 198 Z"/>
      </g>
      <g ${attrs('legs_calves')}>
        <path d="M238 205 L250 205 L249 242 L239 242 Z"/>
        <path d="M272 205 L260 205 L261 242 L271 242 Z"/>
      </g>
    </svg>
  </div>`;
}
