// SplitGrid Production Bundle (v1.0.8) — Mobile-First All-in-Netlify PWA, Bottom Tab Nav, Zero Email/Phone & Privacy-Safe Admin Report
(function () {
  'use strict';

  // ===== src/data/exercises.js =====
// SplitGrid Exercise & Equipment Catalog (14 Equipment Types, 6 Strength Groups + Dedicated Cardio, 139 Exercises + Finishers)

const EQUIPMENT = [
  {
    "id": "bodyweight",
    "label": "Bodyweight",
    "short": "BW",
    "locked": true,
    "category": "Baseline"
  },
  {
    "id": "dumbbells",
    "label": "Dumbbells",
    "short": "DB",
    "locked": false,
    "category": "Free Weights"
  },
  {
    "id": "bar_rod",
    "label": "Bar Rod",
    "short": "Bar",
    "locked": false,
    "category": "Free Weights"
  },
  {
    "id": "ez_curl",
    "label": "EZ Curl Rod",
    "short": "EZ Bar",
    "locked": false,
    "category": "Free Weights"
  },
  {
    "id": "weights",
    "label": "Weight Plates / KB",
    "short": "Plates/KB",
    "locked": false,
    "category": "Free Weights"
  },
  {
    "id": "lat_pull",
    "label": "Lat Pull Machine",
    "short": "Lat Pull",
    "locked": false,
    "category": "Machines"
  },
  {
    "id": "chin_up",
    "label": "Chin-Up Bar",
    "short": "Chin-Up",
    "locked": false,
    "category": "Pull / Hang"
  },
  {
    "id": "cable",
    "label": "Cable Machine",
    "short": "Cable",
    "locked": false,
    "category": "Cables"
  },
  {
    "id": "shoulder_press",
    "label": "Shoulder Press Machine",
    "short": "Shld Mach",
    "locked": false,
    "category": "Machines"
  },
  {
    "id": "leg_press",
    "label": "Leg Press Machine",
    "short": "Leg Press",
    "locked": false,
    "category": "Machines"
  },
  {
    "id": "pecs_fly",
    "label": "Pecs Fly / Pec Deck",
    "short": "Pec Fly",
    "locked": false,
    "category": "Machines"
  },
  {
    "id": "back_pull",
    "label": "Back Pull Weight Machine",
    "short": "Back Mach",
    "locked": false,
    "category": "Machines"
  },
  {
    "id": "treadmill",
    "label": "Treadmill",
    "short": "Treadmill",
    "locked": false,
    "category": "Cardio"
  },
  {
    "id": "cycling",
    "label": "Cycling Indoor",
    "short": "Cycling",
    "locked": false,
    "category": "Cardio"
  }
];

const MUSCLE_GROUPS = {
  "chest": {
    "id": "chest",
    "label": "Chest",
    "color": "#f97316",
    "compoundRank": 3,
    "synergists": [
      "shoulders",
      "arms"
    ],
    "subs": [
      {
        "id": "chest_upper",
        "label": "Upper Chest"
      },
      {
        "id": "chest_mid",
        "label": "Mid Chest"
      },
      {
        "id": "chest_lower",
        "label": "Lower Chest"
      }
    ]
  },
  "back": {
    "id": "back",
    "label": "Back",
    "color": "#38bdf8",
    "compoundRank": 2,
    "synergists": [
      "arms",
      "shoulders"
    ],
    "subs": [
      {
        "id": "back_lats",
        "label": "Lats"
      },
      {
        "id": "back_mid",
        "label": "Mid-Back / Rhomboids"
      },
      {
        "id": "back_lower",
        "label": "Lower Back"
      }
    ]
  },
  "shoulders": {
    "id": "shoulders",
    "label": "Shoulders",
    "color": "#a855f7",
    "compoundRank": 4,
    "synergists": [
      "chest",
      "arms"
    ],
    "subs": [
      {
        "id": "shoulders_ant",
        "label": "Anterior Delts"
      },
      {
        "id": "shoulders_lat",
        "label": "Lateral Delts"
      },
      {
        "id": "shoulders_rear",
        "label": "Rear Delts"
      }
    ]
  },
  "legs": {
    "id": "legs",
    "label": "Legs",
    "color": "#a3e635",
    "compoundRank": 1,
    "synergists": [
      "core",
      "back"
    ],
    "subs": [
      {
        "id": "legs_quads",
        "label": "Quads"
      },
      {
        "id": "legs_hams",
        "label": "Hamstrings"
      },
      {
        "id": "legs_glutes",
        "label": "Glutes"
      },
      {
        "id": "legs_calves",
        "label": "Calves"
      }
    ]
  },
  "arms": {
    "id": "arms",
    "label": "Arms",
    "color": "#ec4899",
    "compoundRank": 5,
    "synergists": [
      "chest",
      "back"
    ],
    "subs": [
      {
        "id": "arms_biceps",
        "label": "Biceps"
      },
      {
        "id": "arms_triceps",
        "label": "Triceps"
      },
      {
        "id": "arms_forearms",
        "label": "Forearms"
      }
    ]
  },
  "core": {
    "id": "core",
    "label": "Core",
    "color": "#14b8a6",
    "compoundRank": 6,
    "synergists": [
      "legs",
      "back"
    ],
    "subs": [
      {
        "id": "core_abs",
        "label": "Abs"
      },
      {
        "id": "core_obliques",
        "label": "Obliques"
      }
    ]
  }
};

const CARDIO_GROUP = {
  "id": "cardio",
  "label": "Cardio",
  "color": "#facc15",
  "compoundRank": 7,
  "synergists": [],
  "subs": [
    {
      "id": "cardio_steady",
      "label": "Steady Cardio"
    },
    {
      "id": "cardio_hiit",
      "label": "Conditioning / HIIT"
    }
  ]
};

const EXERCISES = [
  {
    "id": "ch_u_1",
    "name": "Incline Dumbbell Press (30\u00b0)",
    "group": "chest",
    "sub": "chest_upper",
    "equipment": "dumbbells",
    "diagram": "incline_press",
    "postureSafe": true,
    "primary": [
      "chest_upper"
    ],
    "secondary": [
      "shoulders_ant",
      "arms_triceps"
    ],
    "defaultWeightKg": 5,
    "cue": "Pin shoulder blades down and back; keep elbows tucked ~45\u00b0.",
    "setup": "Set bench to a 30\u00b0 incline, plant feet flat, hold dumbbells at upper chest with palms slightly angled inward.",
    "execution": "Press weights smoothly up and slightly inward without clanking them; lower slowly to upper-chest stretch.",
    "breathing": "Inhale on the controlled descent; exhale as you press through the top.",
    "mistakes": "Setting bench too steep (>45\u00b0), shrugging one shoulder toward your ear, or flaring elbows to 90\u00b0."
  },
  {
    "id": "ch_u_2",
    "name": "Incline Bar Rod Bench Press",
    "group": "chest",
    "sub": "chest_upper",
    "equipment": "bar_rod",
    "diagram": "incline_press",
    "postureSafe": false,
    "primary": [
      "chest_upper"
    ],
    "secondary": [
      "shoulders_ant",
      "arms_triceps"
    ],
    "defaultWeightKg": 15,
    "cue": "Lower bar to upper sternum with even grip symmetry.",
    "setup": "Lie on a 30\u00b0 incline bench, grip the bar slightly wider than shoulder width, retract scapulae firmly.",
    "execution": "Lower the bar with control to the upper chest, pause briefly, and drive evenly upward.",
    "breathing": "Inhale as the bar lowers; exhale steadily on the push.",
    "mistakes": "Bouncing the bar off the chest, uneven left/right press path, or lifting hips off the seat."
  },
  {
    "id": "ch_u_3",
    "name": "Low-to-High Cable Upper Chest Fly",
    "group": "chest",
    "sub": "chest_upper",
    "equipment": "cable",
    "diagram": "chest_fly",
    "postureSafe": true,
    "primary": [
      "chest_upper"
    ],
    "secondary": [
      "shoulders_ant",
      "core_abs"
    ],
    "defaultWeightKg": 10,
    "cue": "Stagger stance and sweep handles upward to collarbone height.",
    "setup": "Set both cable pulleys to the lowest slot, take a staggered stance forward, soft bend in elbows.",
    "execution": "Arc hands upward and inward until wrists meet at upper-chest height; squeeze clavicular pecs for 1 second.",
    "breathing": "Exhale during the upward sweep; inhale smoothly while returning.",
    "mistakes": "Bending elbows into a press or leaning backward to hoist heavy stacks."
  },
  {
    "id": "ch_u_4",
    "name": "High-Seat Pec Deck Upper Focus",
    "group": "chest",
    "sub": "chest_upper",
    "equipment": "pecs_fly",
    "diagram": "chest_fly",
    "postureSafe": true,
    "primary": [
      "chest_upper"
    ],
    "secondary": [
      "shoulders_ant"
    ],
    "defaultWeightKg": 20,
    "cue": "Lower seat slightly so handles align with upper chest.",
    "setup": "Adjust the Pec Deck seat down one notch so grips align near upper sternum; keep spine glued to pad.",
    "execution": "Bring pads/handles together in a smooth hug motion; stop handles in line with torso on return.",
    "breathing": "Exhale on the squeeze; inhale during the controlled opening.",
    "mistakes": "Letting arms drift too far behind torso or rounding shoulders forward at peak contraction."
  },
  {
    "id": "ch_u_5",
    "name": "Plate Incline Squeeze Press",
    "group": "chest",
    "sub": "chest_upper",
    "equipment": "weights",
    "diagram": "incline_press",
    "postureSafe": true,
    "primary": [
      "chest_upper"
    ],
    "secondary": [
      "shoulders_ant",
      "arms_triceps"
    ],
    "defaultWeightKg": 5,
    "cue": "Press palms inward against the weight plate continuously.",
    "setup": "Lie on an incline bench holding a weight plate sandwiched tightly between both palms at upper chest.",
    "execution": "Press straight up while actively crushing the plate inward to keep constant upper-pec tension.",
    "breathing": "Inhale lowering to chest; exhale pressing upward.",
    "mistakes": "Relaxing inward hand pressure or letting wrists bend backward."
  },
  {
    "id": "ch_u_6",
    "name": "Decline-Feet Push-Up",
    "group": "chest",
    "sub": "chest_upper",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "chest_upper"
    ],
    "secondary": [
      "shoulders_ant",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Elevate feet modestly on a low step while locking core tight.",
    "setup": "Place toes on a low step or bench, hands slightly wider than shoulders, glutes and abs braced.",
    "execution": "Lower upper chest toward the floor at a 45\u00b0 elbow angle, then press powerfully to lockout.",
    "breathing": "Inhale descending; exhale driving away from the floor.",
    "mistakes": "Letting lower back sag or craning the neck toward the floor."
  },
  {
    "id": "ch_u_7",
    "name": "Pike-Angle Tempo Push-Up",
    "group": "chest",
    "sub": "chest_upper",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "chest_upper"
    ],
    "secondary": [
      "shoulders_ant",
      "arms_triceps"
    ],
    "defaultWeightKg": 0,
    "cue": "Shift weight forward slightly to load the clavicular chest.",
    "setup": "Start in a high plank, walk feet half a step closer so hips rise slightly, keep spine neutral.",
    "execution": "Lower upper chest smoothly between thumbs over 3 seconds, then press back up evenly.",
    "breathing": "Inhale on the 3-second lower; exhale on the press.",
    "mistakes": "Flaring elbows straight out sideways or rushing the eccentric phase."
  },
  {
    "id": "ch_m_1",
    "name": "Flat Dumbbell Bench Press",
    "group": "chest",
    "sub": "chest_mid",
    "equipment": "dumbbells",
    "diagram": "flat_press",
    "postureSafe": true,
    "primary": [
      "chest_mid"
    ],
    "secondary": [
      "arms_triceps",
      "shoulders_ant"
    ],
    "defaultWeightKg": 7.5,
    "cue": "Use a semi-neutral 45\u00b0 palm angle to keep shoulders happy.",
    "setup": "Lie flat on a bench, feet grounded, shoulder blades tucked down and back, dumbbells over mid-chest.",
    "execution": "Lower dumbbells smoothly to chest level with elbows at 45\u00b0, then drive evenly upward.",
    "breathing": "Inhale lowering; exhale pressing up.",
    "mistakes": "Over-arching lower back or letting one dumbbell drop deeper than the other."
  },
  {
    "id": "ch_m_2",
    "name": "Pec Deck / Pecs Fly Machine",
    "group": "chest",
    "sub": "chest_mid",
    "equipment": "pecs_fly",
    "diagram": "chest_fly",
    "postureSafe": true,
    "primary": [
      "chest_mid"
    ],
    "secondary": [
      "shoulders_ant"
    ],
    "defaultWeightKg": 25,
    "cue": "Keep soft elbows and stop handles flush with your torso.",
    "setup": "Set seat height so handles align with mid-chest; rest head and upper back flat against the pad.",
    "execution": "Sweep handles together smoothly, hold a 1-second center squeeze, and return with control.",
    "breathing": "Exhale on the close; inhale as arms open.",
    "mistakes": "Hyper-stretching shoulders behind the torso line or shrugging traps."
  },
  {
    "id": "ch_m_3",
    "name": "Flat Bar Rod Bench Press",
    "group": "chest",
    "sub": "chest_mid",
    "equipment": "bar_rod",
    "diagram": "flat_press",
    "postureSafe": false,
    "primary": [
      "chest_mid"
    ],
    "secondary": [
      "arms_triceps",
      "shoulders_ant"
    ],
    "defaultWeightKg": 20,
    "cue": "Drive evenly through both palms with wrists stacked over elbows.",
    "setup": "Lie under the bar with eyes beneath the rod, grip slightly wider than shoulders, feet firmly planted.",
    "execution": "Unrack, lower the bar smoothly to mid-sternum, pause cleanly, and press straight back up.",
    "breathing": "Inhale at the top and lower; exhale pushing past the midpoint.",
    "mistakes": "Bouncing off the sternum or letting wrists collapse backward."
  },
  {
    "id": "ch_m_4",
    "name": "Standing Mid-Cable Chest Press",
    "group": "chest",
    "sub": "chest_mid",
    "equipment": "cable",
    "diagram": "flat_press",
    "postureSafe": true,
    "primary": [
      "chest_mid"
    ],
    "secondary": [
      "core_abs",
      "arms_triceps"
    ],
    "defaultWeightKg": 10,
    "cue": "Stagger stance and alternate your lead foot every set.",
    "setup": "Set cables to chest height, step forward in a staggered stance, keep ribs down and core braced.",
    "execution": "Press handles straight forward until hands nearly meet; return smoothly with elbows at 45\u00b0.",
    "breathing": "Exhale pressing forward; inhale returning.",
    "mistakes": "Leaning excessively forward or twisting torso to push uneven loads."
  },
  {
    "id": "ch_m_5",
    "name": "EZ Curl Rod Close-Grip Floor Press",
    "group": "chest",
    "sub": "chest_mid",
    "equipment": "ez_curl",
    "diagram": "flat_press",
    "postureSafe": true,
    "primary": [
      "chest_mid"
    ],
    "secondary": [
      "arms_triceps"
    ],
    "defaultWeightKg": 10,
    "cue": "Use the angled EZ bends for wrist-friendly mid-chest pressing.",
    "setup": "Lie on the floor with knees bent, hold the EZ rod at the inner angled grips directly over mid-chest.",
    "execution": "Lower upper arms gently until triceps tap the floor, pause 1 second, then press to lockout.",
    "breathing": "Inhale lowering to floor; exhale pressing up.",
    "mistakes": "Bouncing elbows off the floor or gripping unevenly along the bends."
  },
  {
    "id": "ch_m_6",
    "name": "Incline-Bench Push-Up",
    "group": "chest",
    "sub": "chest_mid",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "chest_mid"
    ],
    "secondary": [
      "arms_triceps",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Hands elevated on a bench; hold a rigid plank line.",
    "setup": "Place hands shoulder-width on a sturdy bench, step back into a straight head-to-heel plank.",
    "execution": "Lower chest smoothly to the bench edge with elbows at 45\u00b0, then push back cleanly.",
    "breathing": "Inhale lowering; exhale pressing up.",
    "mistakes": "Sagging the hips or letting the head drop ahead of the chest."
  },
  {
    "id": "ch_m_7",
    "name": "Standard Tempo Push-Up",
    "group": "chest",
    "sub": "chest_mid",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "chest_mid"
    ],
    "secondary": [
      "arms_triceps",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Lower over 3 full seconds with glutes and abs locked.",
    "setup": "Hands just outside shoulder width on the floor, fingers spread, body aligned in one straight line.",
    "execution": "Lower mid-chest to an inch above the floor, hold briefly, and press evenly to top.",
    "breathing": "Inhale down; exhale pushing up.",
    "mistakes": "Flaring elbows to a T-shape or dropping hips before the chest."
  },
  {
    "id": "ch_l_1",
    "name": "High-to-Low Cable Crossovers",
    "group": "chest",
    "sub": "chest_lower",
    "equipment": "cable",
    "diagram": "chest_fly",
    "postureSafe": true,
    "primary": [
      "chest_lower"
    ],
    "secondary": [
      "shoulders_ant",
      "core_abs"
    ],
    "defaultWeightKg": 10,
    "cue": "Alternate your staggered front foot every set for pelvic balance.",
    "setup": "Set both pulleys above head height, grab handles, step into a balanced staggered stance.",
    "execution": "Sweep handles downward and inward in front of your hips, squeezing lower pecs cleanly.",
    "breathing": "Exhale on the downward sweep; inhale returning to stretch.",
    "mistakes": "Turning the fly into a downward tricep press or rounding shoulders forward."
  },
  {
    "id": "ch_l_2",
    "name": "Decline Dumbbell Press",
    "group": "chest",
    "sub": "chest_lower",
    "equipment": "dumbbells",
    "diagram": "flat_press",
    "postureSafe": true,
    "primary": [
      "chest_lower"
    ],
    "secondary": [
      "arms_triceps"
    ],
    "defaultWeightKg": 5,
    "cue": "Lower toward lower rib line while keeping hips planted.",
    "setup": "Set a mild 15\u00b0 decline bench (or bridge hips slightly), hold dumbbells with palms angled 45\u00b0.",
    "execution": "Lower dumbbells to the lower-chest line and press straight up above lower sternum.",
    "breathing": "Inhale down; exhale pressing upward.",
    "mistakes": "Using too steep a decline or losing scapular retraction."
  },
  {
    "id": "ch_l_3",
    "name": "Decline Bar Rod Press",
    "group": "chest",
    "sub": "chest_lower",
    "equipment": "bar_rod",
    "diagram": "flat_press",
    "postureSafe": false,
    "primary": [
      "chest_lower"
    ],
    "secondary": [
      "arms_triceps"
    ],
    "defaultWeightKg": 15,
    "cue": "Touch lower sternum smoothly with symmetrical hand spacing.",
    "setup": "Secure legs on a decline bench, retract shoulder blades, grip bar evenly outside shoulders.",
    "execution": "Lower the bar under control to the lower chest line and press evenly back up.",
    "breathing": "Inhale on the descent; exhale on the drive.",
    "mistakes": "Dropping the bar toward the neck or bouncing off the ribs."
  },
  {
    "id": "ch_l_4",
    "name": "High-Seat Pec Deck Lower Sweep",
    "group": "chest",
    "sub": "chest_lower",
    "equipment": "pecs_fly",
    "diagram": "chest_fly",
    "postureSafe": true,
    "primary": [
      "chest_lower"
    ],
    "secondary": [
      "shoulders_ant"
    ],
    "defaultWeightKg": 20,
    "cue": "Raise seat one notch so handles sweep across lower pecs.",
    "setup": "Elevate the Pec Deck seat slightly higher than mid-chest, lock scapulae down against the pad.",
    "execution": "Draw arms together focusing on depressing shoulders and squeezing the lower chest shelf.",
    "breathing": "Exhale squeezing inward; inhale opening slowly.",
    "mistakes": "Allowing elbows to drop below wrists or shrugging upper traps."
  },
  {
    "id": "ch_l_5",
    "name": "Kettlebell / Plate Pullover",
    "group": "chest",
    "sub": "chest_lower",
    "equipment": "weights",
    "diagram": "lat_pull",
    "postureSafe": true,
    "primary": [
      "chest_lower"
    ],
    "secondary": [
      "back_lats",
      "core_abs"
    ],
    "defaultWeightKg": 7.5,
    "cue": "Keep ribs tucked down; stop overhead before lower back arches.",
    "setup": "Lie flat on a bench holding a kettlebell or plate with both hands over your chest, soft elbows.",
    "execution": "Arc the weight slowly behind your head to a comfortable stretch, then pull back over lower chest.",
    "breathing": "Inhale opening overhead; exhale pulling back over chest.",
    "mistakes": "Over-arching the lumbar spine or bending elbows into a skullcrusher."
  },
  {
    "id": "ch_l_6",
    "name": "Parallel / Bench Chest Dip (Leaning)",
    "group": "chest",
    "sub": "chest_lower",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "chest_lower"
    ],
    "secondary": [
      "arms_triceps",
      "shoulders_ant"
    ],
    "defaultWeightKg": 0,
    "cue": "Lean torso gently forward and stop when upper arms hit parallel.",
    "setup": "Support yourself on parallel bars or sturdy bench edges with shoulders depressed away from ears.",
    "execution": "Lean slightly forward, lower steadily until elbows reach 90\u00b0, then drive back up.",
    "breathing": "Inhale lowering; exhale pressing upward.",
    "mistakes": "Shrugging shoulders up toward ears or dipping past safe shoulder depth."
  },
  {
    "id": "ch_l_7",
    "name": "Wide-Grip Elevated Push-Up",
    "group": "chest",
    "sub": "chest_lower",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "chest_lower"
    ],
    "secondary": [
      "chest_mid",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Hands on elevated bench edge; pull lower chest right to the bar.",
    "setup": "Set hands slightly wider than shoulders on an elevated bench or rail, core tightly braced.",
    "execution": "Lower the bottom of your sternum toward the edge, pause, and drive back to lockout.",
    "breathing": "Inhale descending; exhale pressing away.",
    "mistakes": "Letting hips sag or bouncing out of the bottom."
  },
  {
    "id": "bk_lt_1",
    "name": "Wide-Grip Front Lat Pulldown",
    "group": "back",
    "sub": "back_lats",
    "equipment": "lat_pull",
    "diagram": "lat_pull",
    "postureSafe": true,
    "primary": [
      "back_lats"
    ],
    "secondary": [
      "arms_biceps",
      "back_mid"
    ],
    "defaultWeightKg": 20,
    "cue": "Pull strictly to the FRONT of upper chest; depress right scapula first.",
    "setup": "Lock knees under pad, grip bar just outside shoulders, sit tall with a slight 10\u00b0 chest lean.",
    "execution": "Pull elbows down toward your hips until bar nears upper chest; return slowly without shrugging.",
    "breathing": "Exhale pulling down; inhale lengthening overhead.",
    "mistakes": "Pulling behind the neck, swinging backward with momentum, or hiking one shoulder."
  },
  {
    "id": "bk_lt_2",
    "name": "Neutral Close-Grip Front Pulldown",
    "group": "back",
    "sub": "back_lats",
    "equipment": "lat_pull",
    "diagram": "lat_pull",
    "postureSafe": true,
    "primary": [
      "back_lats"
    ],
    "secondary": [
      "arms_biceps",
      "back_mid"
    ],
    "defaultWeightKg": 20,
    "cue": "Safer front-only swap for behind-the-neck pulldowns; drives lower lats.",
    "setup": "Attach a neutral V-handle to the Lat Pull machine, lock legs in, keep chest lifted.",
    "execution": "Drive elbows straight down alongside your rib cage to upper sternum; stretch slowly upward.",
    "breathing": "Exhale on the pull; inhale on the return.",
    "mistakes": "Rounding upper back at the bottom or jerking the stack with body weight."
  },
  {
    "id": "bk_lt_3",
    "name": "Straight-Arm Cable Lat Pulldown",
    "group": "back",
    "sub": "back_lats",
    "equipment": "cable",
    "diagram": "cable_pull",
    "postureSafe": true,
    "primary": [
      "back_lats"
    ],
    "secondary": [
      "core_abs",
      "arms_triceps"
    ],
    "defaultWeightKg": 15,
    "cue": "Sweep from shoulder height to thighs with zero spinal compression.",
    "setup": "Set high cable with straight bar or rope, step back, soft knees, slight hip hinge, arms long.",
    "execution": "Keep elbows softly unlocked and sweep handle down to thighs by squeezing lats hard.",
    "breathing": "Exhale sweeping downward; inhale returning to eye level.",
    "mistakes": "Bending elbows into a tricep pushdown or overarching the lower back."
  },
  {
    "id": "bk_lt_4",
    "name": "Assisted or Bodyweight Chin-Up",
    "group": "back",
    "sub": "back_lats",
    "equipment": "chin_up",
    "diagram": "pullup",
    "postureSafe": true,
    "primary": [
      "back_lats"
    ],
    "secondary": [
      "arms_biceps",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Initiate by pulling shoulder blades down before bending elbows.",
    "setup": "Grip chin-up bar shoulder-width (supinated or neutral), hang tall with core gently braced.",
    "execution": "Pull chest toward bar until chin clears smoothly; lower over 3 seconds into full hang.",
    "breathing": "Exhale pulling upward; inhale descending cleanly.",
    "mistakes": "Kipping with legs or stopping halfway down."
  },
  {
    "id": "bk_lt_5",
    "name": "Single-Arm Dumbbell Lat Row",
    "group": "back",
    "sub": "back_lats",
    "equipment": "dumbbells",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "back_lats"
    ],
    "secondary": [
      "back_mid",
      "arms_biceps"
    ],
    "defaultWeightKg": 10,
    "cue": "Pull dumbbell back toward your hip pocket, not straight up.",
    "setup": "Plant opposite hand and knee solidly on a flat bench, spine neutral, dumbbell hanging under shoulder.",
    "execution": "Sweep elbow smoothly back toward your hip pocket; pause 1 second and lower cleanly.",
    "breathing": "Exhale rowing back; inhale lowering.",
    "mistakes": "Twisting the torso open or shrugging the working shoulder toward the ear."
  },
  {
    "id": "bk_lt_6",
    "name": "Doorframe / Towel Bodyweight Lat Pull",
    "group": "back",
    "sub": "back_lats",
    "equipment": "bodyweight",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "back_lats"
    ],
    "secondary": [
      "back_mid",
      "arms_biceps"
    ],
    "defaultWeightKg": 0,
    "cue": "Lean back with straight spine and pull chest smoothly to hands.",
    "setup": "Anchor a sturdy towel or grip a solid doorframe edge at chest height, feet planted forward.",
    "execution": "Drive elbows down and back toward your ribs while keeping ribs stacked over pelvis.",
    "breathing": "Exhale pulling in; inhale lowering slowly.",
    "mistakes": "Jerking with the hips or letting shoulders roll forward."
  },
  {
    "id": "bk_lt_7",
    "name": "Prone Floor Lat Pullover Slide",
    "group": "back",
    "sub": "back_lats",
    "equipment": "bodyweight",
    "diagram": "lat_pull",
    "postureSafe": true,
    "primary": [
      "back_lats"
    ],
    "secondary": [
      "back_mid",
      "shoulders_rear"
    ],
    "defaultWeightKg": 0,
    "cue": "Lie face-down and drag elbows sharply down toward your waist.",
    "setup": "Lie prone on a mat with arms extended overhead, forehead hovering an inch above the floor.",
    "execution": "Lift forearms slightly and pull elbows forcefully toward your hips, squeezing lats for 2 seconds.",
    "breathing": "Exhale pulling elbows back; inhale extending overhead.",
    "mistakes": "Craning the neck upward or overarching the lower back."
  },
  {
    "id": "bk_m_1",
    "name": "Seated Back Pull Weight Machine Row",
    "group": "back",
    "sub": "back_mid",
    "equipment": "back_pull",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "back_mid"
    ],
    "secondary": [
      "back_lats",
      "arms_biceps"
    ],
    "defaultWeightKg": 30,
    "cue": "Sit tall with chest braced on pad; retract shoulder blades first.",
    "setup": "Adjust seat and chest pad on the Back Pull machine so neutral handles align with mid-sternum.",
    "execution": "Squeeze shoulder blades down and together before driving elbows straight back; pause 1 second.",
    "breathing": "Exhale pulling back; inhale returning under control.",
    "mistakes": "Leaning away from the pad or shrugging upper traps."
  },
  {
    "id": "bk_m_2",
    "name": "Seated Low-Cable Row (Sit & Pull)",
    "group": "back",
    "sub": "back_mid",
    "equipment": "cable",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "back_mid"
    ],
    "secondary": [
      "back_lats",
      "arms_biceps"
    ],
    "defaultWeightKg": 30,
    "cue": "Soft knees, tall chest\u2014zero backward torso sway.",
    "setup": "Sit upright at the low cable pulley with knees slightly bent and spine long and neutral.",
    "execution": "Retract scapulae down and back, pulling the handle to your lower ribs with control.",
    "breathing": "Exhale on the row; inhale letting shoulder blades protract gently.",
    "mistakes": "Rocking backward at the waist to heave heavy weight."
  },
  {
    "id": "bk_m_3",
    "name": "Chest-Supported Incline DB Row",
    "group": "back",
    "sub": "back_mid",
    "equipment": "dumbbells",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "back_mid"
    ],
    "secondary": [
      "shoulders_rear",
      "back_lats"
    ],
    "defaultWeightKg": 5,
    "cue": "Chest flat on 30\u201345\u00b0 bench completely unloads your lower spine.",
    "setup": "Lie chest-down on an incline bench with dumbbells hanging straight beneath your shoulders.",
    "execution": "Row both dumbbells toward lower ribs while pinching shoulder blades smoothly together.",
    "breathing": "Exhale rowing up; inhale lowering slowly.",
    "mistakes": "Lifting your chest off the bench or swinging the weights."
  },
  {
    "id": "bk_m_4",
    "name": "EZ Curl Rod Underhand Bent-Over Row",
    "group": "back",
    "sub": "back_mid",
    "equipment": "ez_curl",
    "diagram": "row",
    "postureSafe": false,
    "primary": [
      "back_mid"
    ],
    "secondary": [
      "back_lats",
      "arms_biceps"
    ],
    "defaultWeightKg": 15,
    "cue": "Use a 45\u00b0 hip hinge with neutral spine and angled EZ grip.",
    "setup": "Hold EZ bar with an underhand grip on the comfortable bends, hinge at hips with flat back.",
    "execution": "Pull the bar smoothly into your lower ribs, squeezing mid-back before lowering cleanly.",
    "breathing": "Exhale pulling to ribs; inhale lowering.",
    "mistakes": "Rounding the lower back or standing too upright into a shrug."
  },
  {
    "id": "bk_m_5",
    "name": "Bar Rod Pendlay / Bent Row",
    "group": "back",
    "sub": "back_mid",
    "equipment": "bar_rod",
    "diagram": "row",
    "postureSafe": false,
    "primary": [
      "back_mid"
    ],
    "secondary": [
      "back_lats",
      "back_lower"
    ],
    "defaultWeightKg": 20,
    "cue": "Brace core tightly; pull bar evenly to lower chest.",
    "setup": "Hinge at the hips with soft knees and flat neutral spine, holding bar rod just outside knees.",
    "execution": "Drive elbows back smoothly to touch bar near lower ribs; lower under full control.",
    "breathing": "Exhale on the pull; inhale on the lower.",
    "mistakes": "Jerking with the lower back or letting one arm pull ahead of the other."
  },
  {
    "id": "bk_m_6",
    "name": "Prone Floor Y-T-W Scapular Raises",
    "group": "back",
    "sub": "back_mid",
    "equipment": "bodyweight",
    "diagram": "face_pull",
    "postureSafe": true,
    "primary": [
      "back_mid"
    ],
    "secondary": [
      "shoulders_rear",
      "back_lower"
    ],
    "defaultWeightKg": 0,
    "cue": "Pinch shoulder blades flat against rib cage; thumbs pointing up.",
    "setup": "Lie face-down on a mat with forehead resting lightly and neck long.",
    "execution": "Raise arms slowly into a Y, then T, then W shape, holding each scapular squeeze for 2 seconds.",
    "breathing": "Exhale on each lift; inhale lowering.",
    "mistakes": "Shrugging shoulders toward ears or lifting the chest excessively."
  },
  {
    "id": "bk_m_7",
    "name": "Inverted Chin-Up Bar / Table Row",
    "group": "back",
    "sub": "back_mid",
    "equipment": "bodyweight",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "back_mid"
    ],
    "secondary": [
      "arms_biceps",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Keep body rigid like a plank while pulling sternum to bar.",
    "setup": "Set a low bar or sturdy edge at waist height, hang underneath with heels planted and hips up.",
    "execution": "Pull your mid-chest cleanly to the bar by squeezing rhomboids; lower slowly.",
    "breathing": "Exhale pulling up; inhale lowering.",
    "mistakes": "Letting hips sag toward the floor or craning neck forward."
  },
  {
    "id": "bk_lo_1",
    "name": "Bird-Dog (2-Second Pause)",
    "group": "back",
    "sub": "back_lower",
    "equipment": "bodyweight",
    "diagram": "plank",
    "postureSafe": true,
    "primary": [
      "back_lower"
    ],
    "secondary": [
      "core_abs",
      "legs_glutes"
    ],
    "defaultWeightKg": 0,
    "cue": "Zero hip tilt\u2014keep pelvis strictly level like balancing a cup.",
    "setup": "Start on hands and knees with wrists under shoulders, knees under hips, spine neutral.",
    "execution": "Extend opposite arm and leg straight out, pause 2 seconds bracing core, then switch smoothly.",
    "breathing": "Exhale extending; inhale returning to center.",
    "mistakes": "Arching the lower back or rotating the lifted hip upward."
  },
  {
    "id": "bk_lo_2",
    "name": "Glute-Driven Superman Hold",
    "group": "back",
    "sub": "back_lower",
    "equipment": "bodyweight",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "back_lower"
    ],
    "secondary": [
      "legs_glutes",
      "back_mid"
    ],
    "defaultWeightKg": 0,
    "cue": "Lift only a few inches with long neck\u2014squeeze glutes, not lumbar.",
    "setup": "Lie prone on a mat with arms bent by your ears and toes lightly pointed.",
    "execution": "Gently lengthen and lift chest and legs 2\u20133 inches off the floor, hold 2 seconds, lower slowly.",
    "breathing": "Exhale on the controlled lift; inhale lowering.",
    "mistakes": "Hyperextending the neck or yanking the lower back up sharply."
  },
  {
    "id": "bk_lo_3",
    "name": "Kettlebell / Plate Hip Hinge Good Morning",
    "group": "back",
    "sub": "back_lower",
    "equipment": "weights",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "back_lower"
    ],
    "secondary": [
      "legs_hams",
      "legs_glutes"
    ],
    "defaultWeightKg": 7.5,
    "cue": "Hug plate tightly to chest to keep zero direct neck/axial load.",
    "setup": "Stand hip-width holding a weight plate hugged flat against your sternum, soft knee bend.",
    "execution": "Push hips straight back with a flat neutral spine until torso reaches ~45\u00b0, then squeeze glutes up.",
    "breathing": "Inhale hinging back; exhale standing tall.",
    "mistakes": "Rounding the upper or lower back or locking knees completely rigid."
  },
  {
    "id": "bk_lo_4",
    "name": "Dumbbell Romanian Deadlift (Light-Mod)",
    "group": "back",
    "sub": "back_lower",
    "equipment": "dumbbells",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "back_lower"
    ],
    "secondary": [
      "legs_hams",
      "legs_glutes"
    ],
    "defaultWeightKg": 7.5,
    "cue": "Slide dumbbells close to shins; hinge strictly from the hips.",
    "setup": "Stand tall holding dumbbells at your thighs, shoulders pulled back, core braced.",
    "execution": "Push hips backward until you feel a clean hamstring stretch with a flat back; drive hips forward.",
    "breathing": "Inhale hinging down; exhale standing up.",
    "mistakes": "Letting dumbbells drift away from legs or rounding lumbar vertebrae."
  },
  {
    "id": "bk_lo_5",
    "name": "Low-Cable Pull-Through",
    "group": "back",
    "sub": "back_lower",
    "equipment": "cable",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "back_lower"
    ],
    "secondary": [
      "legs_glutes",
      "legs_hams"
    ],
    "defaultWeightKg": 15,
    "cue": "Spine stays completely unloaded while glutes and erectors lock out.",
    "setup": "Attach a rope to a low pulley, face away with rope passing between legs, step forward for tension.",
    "execution": "Hinge hips back cleanly with a flat spine, then drive hips forward to tall standing posture.",
    "breathing": "Inhale hinging back; exhale squeezing glutes upright.",
    "mistakes": "Pulling with the arms or hyperextending lower back at the top."
  },
  {
    "id": "bk_lo_6",
    "name": "Bar Rod Rack Pull (Knee Height)",
    "group": "back",
    "sub": "back_lower",
    "equipment": "bar_rod",
    "diagram": "hinge",
    "postureSafe": false,
    "primary": [
      "back_lower"
    ],
    "secondary": [
      "legs_glutes",
      "back_mid"
    ],
    "defaultWeightKg": 20,
    "cue": "Pull from knee height with a rigid braced trunk and even grip.",
    "setup": "Set bar rod on safeties at knee level, grip evenly outside thighs, brace abs firmly.",
    "execution": "Drive hips forward to stand tall without leaning back; return bar smoothly to pins.",
    "breathing": "Inhale bracing; exhale locking out.",
    "mistakes": "Jerking the bar off pins or leaning backward at lockout."
  },
  {
    "id": "bk_lo_7",
    "name": "Back Pull Machine Isometric Posture Hold",
    "group": "back",
    "sub": "back_lower",
    "equipment": "back_pull",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "back_lower"
    ],
    "secondary": [
      "back_mid",
      "core_abs"
    ],
    "defaultWeightKg": 20,
    "cue": "Sit tall and hold neutral thoracic-lumbar posture against light pull.",
    "setup": "Sit upright on the Back Pull machine without leaning on the pad, knees soft, spine long.",
    "execution": "Retract handles halfway and hold an isometric 5-second spinal brace per rep.",
    "breathing": "Steady diaphragmatic rib-cage breaths throughout each hold.",
    "mistakes": "Collapsing the chest forward or leaning backward."
  },
  {
    "id": "sh_a_1",
    "name": "Seated Neutral-Grip DB Press (75\u00b0)",
    "group": "shoulders",
    "sub": "shoulders_ant",
    "equipment": "dumbbells",
    "diagram": "overhead_press",
    "postureSafe": true,
    "primary": [
      "shoulders_ant"
    ],
    "secondary": [
      "shoulders_lat",
      "arms_triceps"
    ],
    "defaultWeightKg": 5,
    "cue": "Back supported at 75\u00b0; neutral palms keep the right shoulder down.",
    "setup": "Sit on a high-incline bench (~75\u00b0), back pressed flat, dumbbells at ear level with palms facing in.",
    "execution": "Depress both shoulder blades, press dumbbells smoothly overhead without flaring ribs; lower cleanly.",
    "breathing": "Exhale pressing up; inhale lowering.",
    "mistakes": "Arching lower back off the pad or shrugging the dominant shoulder."
  },
  {
    "id": "sh_a_2",
    "name": "Shoulder Press Machine (Neutral)",
    "group": "shoulders",
    "sub": "shoulders_ant",
    "equipment": "shoulder_press",
    "diagram": "overhead_press",
    "postureSafe": true,
    "primary": [
      "shoulders_ant"
    ],
    "secondary": [
      "shoulders_lat",
      "arms_triceps"
    ],
    "defaultWeightKg": 15,
    "cue": "Keep head and lower back glued to the backrest throughout.",
    "setup": "Adjust seat so handles start at ear height, grip neutral handles if available, brace abs.",
    "execution": "Press evenly upward stopping just short of hard elbow lockout; lower slowly.",
    "breathing": "Exhale pushing overhead; inhale lowering.",
    "mistakes": "Pushing harder with one arm or shrugging neck muscles."
  },
  {
    "id": "sh_a_3",
    "name": "Arnold (Rolling) Dumbbell Press",
    "group": "shoulders",
    "sub": "shoulders_ant",
    "equipment": "dumbbells",
    "diagram": "overhead_press",
    "postureSafe": true,
    "primary": [
      "shoulders_ant"
    ],
    "secondary": [
      "shoulders_lat",
      "arms_triceps"
    ],
    "defaultWeightKg": 5,
    "cue": "Rotate strictly from the shoulder joint without twisting your ribs.",
    "setup": "Sit tall with back support, start dumbbells in front of shoulders with palms facing your chest.",
    "execution": "Smoothly rotate palms forward as you press overhead in one fluid arc; reverse cleanly down.",
    "breathing": "Exhale pressing and rotating up; inhale lowering.",
    "mistakes": "Dropping elbows too low past ribs or leaning sideways."
  },
  {
    "id": "sh_a_4",
    "name": "Low-Cable Single-Arm Front Raise",
    "group": "shoulders",
    "sub": "shoulders_ant",
    "equipment": "cable",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "shoulders_ant"
    ],
    "secondary": [
      "core_abs"
    ],
    "defaultWeightKg": 5,
    "cue": "Stagger stance; raise smoothly to eye level with zero torso swing.",
    "setup": "Stand facing away from a low cable pulley holding single handle in one hand, arm by thigh.",
    "execution": "Raise straight arm smoothly forward to eye height with thumb slightly up; lower slowly.",
    "breathing": "Exhale lifting; inhale lowering.",
    "mistakes": "Swinging hips forward or shrugging shoulder at top."
  },
  {
    "id": "sh_a_5",
    "name": "EZ Curl Rod Front Raise",
    "group": "shoulders",
    "sub": "shoulders_ant",
    "equipment": "ez_curl",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "shoulders_ant"
    ],
    "secondary": [
      "shoulders_lat",
      "core_abs"
    ],
    "defaultWeightKg": 5,
    "cue": "Grip symmetrical bends on the EZ rod for wrist-friendly raises.",
    "setup": "Stand tall with braced core, grip the EZ bar evenly at shoulder width resting in front of thighs.",
    "execution": "Raise the bar smoothly to eye level with soft elbows; lower over 2\u20133 seconds.",
    "breathing": "Exhale lifting; inhale lowering.",
    "mistakes": "Leaning backward to lift the rod or uneven hand placement."
  },
  {
    "id": "sh_a_6",
    "name": "Plate Steering-Wheel Front Raise",
    "group": "shoulders",
    "sub": "shoulders_ant",
    "equipment": "weights",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "shoulders_ant"
    ],
    "secondary": [
      "shoulders_lat",
      "core_abs"
    ],
    "defaultWeightKg": 5,
    "cue": "Hold plate at eye height and rotate cleanly without rib flare.",
    "setup": "Hold a weight plate at 3 and 9 o'clock with soft elbows, glutes and core engaged.",
    "execution": "Raise plate to shoulder height, gently turn left and right once, then lower smoothly.",
    "breathing": "Exhale raising; steady breath on turn; inhale lowering.",
    "mistakes": "Arching lumbar spine or hiking shoulders toward ears."
  },
  {
    "id": "sh_a_7",
    "name": "Elevated Pike Shoulder Push-Up",
    "group": "shoulders",
    "sub": "shoulders_ant",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "shoulders_ant"
    ],
    "secondary": [
      "arms_triceps",
      "shoulders_lat"
    ],
    "defaultWeightKg": 0,
    "cue": "Hinge hips high into an inverted V to shift load onto front delts.",
    "setup": "Start in downward-dog pike with hands shoulder-width and knees softly bent if hamstrings are tight.",
    "execution": "Lower top of head smoothly toward a spot ahead of your fingers, then press back up.",
    "breathing": "Inhale lowering; exhale pressing up.",
    "mistakes": "Letting elbows flare wide or rushing the drop."
  },
  {
    "id": "sh_a_8",
    "name": "Wall-Slide Overhead Reach",
    "group": "shoulders",
    "sub": "shoulders_ant",
    "equipment": "bodyweight",
    "diagram": "overhead_press",
    "postureSafe": true,
    "primary": [
      "shoulders_ant"
    ],
    "secondary": [
      "back_mid",
      "shoulders_lat"
    ],
    "defaultWeightKg": 0,
    "cue": "Keep wrists, elbows, and lower back gently touching the wall.",
    "setup": "Stand with back against a wall, feet 6 inches forward, arms bent in a goalpost against wall.",
    "execution": "Slide arms slowly overhead keeping shoulder blades depressed; return smoothly to W-shape.",
    "breathing": "Exhale sliding up; inhale returning.",
    "mistakes": "Arching lower back off the wall or shrugging upper traps."
  },
  {
    "id": "sh_l_1",
    "name": "Unilateral Dumbbell Lateral Flyes",
    "group": "shoulders",
    "sub": "shoulders_lat",
    "equipment": "dumbbells",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "shoulders_lat"
    ],
    "secondary": [
      "shoulders_ant"
    ],
    "defaultWeightKg": 5,
    "cue": "One arm at a time\u2014watch symmetry so the right shoulder stays down.",
    "setup": "Stand tall with a 10\u00b0 forward lean, hold one dumbbell at your side, free hand steadying core.",
    "execution": "Lead with your elbow to sweep arm out to shoulder height (30\u00b0 forward of torso); lower slowly.",
    "breathing": "Exhale raising; inhale lowering.",
    "mistakes": "Swinging torso, raising above shoulder height, or shrugging traps."
  },
  {
    "id": "sh_l_2",
    "name": "Low-Cable Lateral Raise",
    "group": "shoulders",
    "sub": "shoulders_lat",
    "equipment": "cable",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "shoulders_lat"
    ],
    "secondary": [
      "core_obliques"
    ],
    "defaultWeightKg": 5,
    "cue": "Continuous cable tension right from the bottom stretch.",
    "setup": "Stand sideways to a low cable pulley holding the handle in your far hand across your thigh.",
    "execution": "Sweep arm smoothly out to the side until parallel with the floor; lower with 3-second control.",
    "breathing": "Exhale sweeping up; inhale lowering.",
    "mistakes": "Twisting torso away from the pulley or bending elbow excessively."
  },
  {
    "id": "sh_l_3",
    "name": "EZ Curl Rod Wide Upright Row",
    "group": "shoulders",
    "sub": "shoulders_lat",
    "equipment": "ez_curl",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "shoulders_lat"
    ],
    "secondary": [
      "shoulders_ant",
      "back_mid"
    ],
    "defaultWeightKg": 7.5,
    "cue": "Use wide grip on outer bends; stop elbows at chest height.",
    "setup": "Hold the EZ rod with a wider shoulder-width grip on the ergonomic bends, chest proud.",
    "execution": "Lead with elbows pulling bar straight up to mid-chest height; lower slowly.",
    "breathing": "Exhale lifting; inhale lowering.",
    "mistakes": "Pulling elbows higher than shoulders (impingement risk) or gripping too narrow."
  },
  {
    "id": "sh_l_4",
    "name": "Bar Rod Wide-Grip Upright Pull",
    "group": "shoulders",
    "sub": "shoulders_lat",
    "equipment": "bar_rod",
    "diagram": "row",
    "postureSafe": false,
    "primary": [
      "shoulders_lat"
    ],
    "secondary": [
      "shoulders_ant",
      "back_mid"
    ],
    "defaultWeightKg": 10,
    "cue": "Wide hand spacing keeps shoulder capsules open and safe.",
    "setup": "Stand tall holding a light bar rod slightly wider than shoulder width in front of thighs.",
    "execution": "Drive elbows out and up until the bar reaches mid-chest; lower evenly.",
    "breathing": "Exhale pulling up; inhale lowering.",
    "mistakes": "Using momentum from knees or hiking shoulders toward neck."
  },
  {
    "id": "sh_l_5",
    "name": "Shoulder Press Machine Wide-Grip Press",
    "group": "shoulders",
    "sub": "shoulders_lat",
    "equipment": "shoulder_press",
    "diagram": "overhead_press",
    "postureSafe": true,
    "primary": [
      "shoulders_lat"
    ],
    "secondary": [
      "shoulders_ant",
      "arms_triceps"
    ],
    "defaultWeightKg": 15,
    "cue": "Wide outer handles emphasize lateral delts with full back support.",
    "setup": "Sit upright on the Shoulder Press machine using the wider pronated handles, core braced.",
    "execution": "Press evenly overhead while keeping shoulder blades anchored down; lower smoothly.",
    "breathing": "Exhale pushing up; inhale lowering.",
    "mistakes": "Letting elbows flare straight backward behind the shoulder line."
  },
  {
    "id": "sh_l_6",
    "name": "Plate Lateral Hold & Pulse",
    "group": "shoulders",
    "sub": "shoulders_lat",
    "equipment": "weights",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "shoulders_lat"
    ],
    "secondary": [
      "shoulders_ant"
    ],
    "defaultWeightKg": 2.5,
    "cue": "Light plates with strict 2-second pause at shoulder level.",
    "setup": "Hold light weight plates at your sides with soft elbows and braced core.",
    "execution": "Raise smoothly to 30\u00b0 scapular plane, hold 2 seconds with depressed traps, lower cleanly.",
    "breathing": "Exhale raising; inhale lowering.",
    "mistakes": "Using heavy plates that force swinging or neck tension."
  },
  {
    "id": "sh_l_7",
    "name": "Side-Lying Bodyweight Wall Press-Out",
    "group": "shoulders",
    "sub": "shoulders_lat",
    "equipment": "bodyweight",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "shoulders_lat"
    ],
    "secondary": [
      "core_obliques"
    ],
    "defaultWeightKg": 0,
    "cue": "Isometric lateral delt activation against a doorway or wall.",
    "setup": "Stand sideways beside a wall or doorframe with the back of your wrist pressed gently against it.",
    "execution": "Drive the back of your hand outward into the wall at 60\u201370% effort for 6 seconds; release.",
    "breathing": "Steady breathing throughout each isometric hold.",
    "mistakes": "Leaning your torso into the wall or shrugging the shoulder."
  },
  {
    "id": "sh_l_8",
    "name": "Bodyweight Arm-Circle Burnout",
    "group": "shoulders",
    "sub": "shoulders_lat",
    "equipment": "bodyweight",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "shoulders_lat"
    ],
    "secondary": [
      "shoulders_ant",
      "shoulders_rear"
    ],
    "defaultWeightKg": 0,
    "cue": "Keep arms strictly at shoulder height with depressed shoulder blades.",
    "setup": "Stand tall with arms extended out to sides, palms down, scapulae tucked down and back.",
    "execution": "Perform 15 controlled small forward circles then 15 backward circles without dropping arms.",
    "breathing": "Smooth continuous nasal/mouth breathing.",
    "mistakes": "Shrugging shoulders up toward ears as delts fatigue."
  },
  {
    "id": "sh_r_1",
    "name": "Rope Cable Face Pulls",
    "group": "shoulders",
    "sub": "shoulders_rear",
    "equipment": "cable",
    "diagram": "face_pull",
    "postureSafe": true,
    "primary": [
      "shoulders_rear"
    ],
    "secondary": [
      "back_mid"
    ],
    "defaultWeightKg": 10,
    "cue": "Pull rope toward nose bridge with external rotation\u2014posture MVP.",
    "setup": "Set cable pulley to upper-chest height with rope attachment, grip with thumbs pointing back.",
    "execution": "Pull rope straight toward your forehead while splitting handles apart; hold squeeze 1 second.",
    "breathing": "Exhale pulling toward face; inhale extending smoothly.",
    "mistakes": "Leaning back with body weight or letting elbows drop below wrists."
  },
  {
    "id": "sh_r_2",
    "name": "Reverse Pec Deck Rear Delt Fly",
    "group": "shoulders",
    "sub": "shoulders_rear",
    "equipment": "pecs_fly",
    "diagram": "face_pull",
    "postureSafe": true,
    "primary": [
      "shoulders_rear"
    ],
    "secondary": [
      "back_mid"
    ],
    "defaultWeightKg": 15,
    "cue": "Chest against pad; sweep arms wide with neutral thumbs-up grip.",
    "setup": "Flip Pec Deck handles to rear-delt position, sit facing the pad with chest resting lightly on it.",
    "execution": "Sweep arms back in a wide arc until hands align with shoulders; return slowly.",
    "breathing": "Exhale sweeping back; inhale returning.",
    "mistakes": "Squeezing traps upward or pulling arms far behind the torso."
  },
  {
    "id": "sh_r_3",
    "name": "Chest-Supported Incline DB Rear Fly",
    "group": "shoulders",
    "sub": "shoulders_rear",
    "equipment": "dumbbells",
    "diagram": "face_pull",
    "postureSafe": true,
    "primary": [
      "shoulders_rear"
    ],
    "secondary": [
      "back_mid"
    ],
    "defaultWeightKg": 2.5,
    "cue": "Chest flat on incline bench protects spine while isolating rear delts.",
    "setup": "Lie face-down on a 30\u00b0 incline bench holding light dumbbells hanging straight down.",
    "execution": "Raise arms wide out to the sides with soft elbows and neutral palms; pause at top.",
    "breathing": "Exhale raising wide; inhale lowering slowly.",
    "mistakes": "Using heavy weights that turn the fly into a row."
  },
  {
    "id": "sh_r_4",
    "name": "High-Angle Back Pull Machine Rear Row",
    "group": "shoulders",
    "sub": "shoulders_rear",
    "equipment": "back_pull",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "shoulders_rear"
    ],
    "secondary": [
      "back_mid"
    ],
    "defaultWeightKg": 20,
    "cue": "Use wide overhand handles with elbows flared ~60\u00b0 to hit rear delts.",
    "setup": "Sit tall with chest braced on the Back Pull machine, grab the upper wide pronated handles.",
    "execution": "Pull elbows wide and back in line with shoulders without shrugging; return smoothly.",
    "breathing": "Exhale pulling; inhale extending.",
    "mistakes": "Shrugging upper traps or leaning away from the chest pad."
  },
  {
    "id": "sh_r_5",
    "name": "Lat Pull Wide Rope High Pull",
    "group": "shoulders",
    "sub": "shoulders_rear",
    "equipment": "lat_pull",
    "diagram": "face_pull",
    "postureSafe": true,
    "primary": [
      "shoulders_rear"
    ],
    "secondary": [
      "back_mid"
    ],
    "defaultWeightKg": 15,
    "cue": "Lean slightly back and pull rope cleanly toward collarbone.",
    "setup": "Attach rope to Lat Pull machine, sit tall with a 15\u00b0 lean, hold rope ends with thumbs up.",
    "execution": "Pull elbows wide and back toward ears/collarbone, squeezing rear delts cleanly.",
    "breathing": "Exhale on the pull; inhale returning.",
    "mistakes": "Swinging back into a low row or shrugging."
  },
  {
    "id": "sh_r_6",
    "name": "Prone Bodyweight Floor T-Raises",
    "group": "shoulders",
    "sub": "shoulders_rear",
    "equipment": "bodyweight",
    "diagram": "face_pull",
    "postureSafe": true,
    "primary": [
      "shoulders_rear"
    ],
    "secondary": [
      "back_mid"
    ],
    "defaultWeightKg": 0,
    "cue": "Thumbs pointing to ceiling; squeeze strictly behind shoulders.",
    "setup": "Lie face-down on a mat with arms out in a T-shape, forehead resting lightly.",
    "execution": "Lift both arms smoothly off the mat with thumbs up, hold 2 seconds at top, lower gently.",
    "breathing": "Exhale lifting; inhale lowering.",
    "mistakes": "Arching lower back or jerking arms off the floor."
  },
  {
    "id": "sh_r_7",
    "name": "Standing Bent-Over Bodyweight W-Hold",
    "group": "shoulders",
    "sub": "shoulders_rear",
    "equipment": "bodyweight",
    "diagram": "face_pull",
    "postureSafe": true,
    "primary": [
      "shoulders_rear"
    ],
    "secondary": [
      "back_mid",
      "back_lower"
    ],
    "defaultWeightKg": 0,
    "cue": "Hinge cleanly at hips and drive thumbs back in a strong W.",
    "setup": "Stand with soft knees, hinge torso 45\u00b0 forward with flat neutral spine, arms hanging.",
    "execution": "Pull elbows back into a crisp W-shape rotating thumbs upward; hold 2 seconds per rep.",
    "breathing": "Exhale squeezing into W; inhale lowering.",
    "mistakes": "Rounding upper back or craning neck upward."
  },
  {
    "id": "lg_q_1",
    "name": "Bodyweight Tempo Squats",
    "group": "legs",
    "sub": "legs_quads",
    "equipment": "bodyweight",
    "diagram": "squat",
    "postureSafe": true,
    "primary": [
      "legs_quads"
    ],
    "secondary": [
      "legs_glutes",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Tall chest; stop just above any lower-back rounding (butt wink).",
    "setup": "Stand slightly wider than hip-width, toes angled gently out, core braced tall.",
    "execution": "Sit hips back and down until thighs near parallel, knees tracking over middle toes; drive up.",
    "breathing": "Inhale descending; exhale standing tall.",
    "mistakes": "Letting knees cave inward or tucking the tailbone under at the bottom."
  },
  {
    "id": "lg_q_2",
    "name": "Leg Press Machine (Spine-Supported)",
    "group": "legs",
    "sub": "legs_quads",
    "equipment": "leg_press",
    "diagram": "leg_press",
    "postureSafe": true,
    "primary": [
      "legs_quads"
    ],
    "secondary": [
      "legs_glutes"
    ],
    "defaultWeightKg": 30,
    "cue": "Keep tailbone and lower back glued flat against the backrest.",
    "setup": "Sit in the Leg Press with feet shoulder-width mid-sled, lower back firmly anchored to pad.",
    "execution": "Lower sled smoothly until knees reach ~90\u00b0 without lifting tailbone; press through mid-foot.",
    "breathing": "Inhale lowering sled; exhale driving sled up.",
    "mistakes": "Locking knees violently at top or letting hips curl off the pad at bottom."
  },
  {
    "id": "lg_q_3",
    "name": "Dumbbell Walking or Reverse Lunges",
    "group": "legs",
    "sub": "legs_quads",
    "equipment": "dumbbells",
    "diagram": "lunge",
    "postureSafe": true,
    "primary": [
      "legs_quads"
    ],
    "secondary": [
      "legs_glutes",
      "core_abs"
    ],
    "defaultWeightKg": 5,
    "cue": "Vertical torso; front knee tracks cleanly over middle toes.",
    "setup": "Hold dumbbells at your sides (zero axial spine compression), stand tall with square hips.",
    "execution": "Step backward or forward into a controlled 90\u00b0/90\u00b0 lunge; drive evenly through front heel.",
    "breathing": "Inhale stepping down; exhale standing up.",
    "mistakes": "Leaning torso forward or letting the front knee collapse inward."
  },
  {
    "id": "lg_q_4",
    "name": "Goblet Squat (Kettlebell / Plate)",
    "group": "legs",
    "sub": "legs_quads",
    "equipment": "weights",
    "diagram": "squat",
    "postureSafe": true,
    "primary": [
      "legs_quads"
    ],
    "secondary": [
      "legs_glutes",
      "core_abs"
    ],
    "defaultWeightKg": 10,
    "cue": "Hold weight tight at chest to keep torso naturally upright.",
    "setup": "Cup a kettlebell or plate firmly against your sternum, elbows pointing down, stance shoulder-width.",
    "execution": "Squat steadily between your knees keeping spine neutral; drive smoothly back to standing.",
    "breathing": "Inhale down; exhale driving up.",
    "mistakes": "Letting elbows drop forward and rounding the upper back."
  },
  {
    "id": "lg_q_5",
    "name": "Bar Rod Front / Box Squat (Light)",
    "group": "legs",
    "sub": "legs_quads",
    "equipment": "bar_rod",
    "diagram": "squat",
    "postureSafe": false,
    "primary": [
      "legs_quads"
    ],
    "secondary": [
      "legs_glutes",
      "core_abs"
    ],
    "defaultWeightKg": 15,
    "cue": "Sit smoothly to a bench/box to guarantee depth without lumbar tuck.",
    "setup": "Rest light bar cleanly across front shoulders or upper back, stand in front of a knee-height box.",
    "execution": "Descend under control until glutes lightly tap the box, brace core, and drive straight up.",
    "breathing": "Inhale descending; exhale rising.",
    "mistakes": "Plopping onto the box or pitching forward onto toes."
  },
  {
    "id": "lg_q_6",
    "name": "Low-Cable Goblet Split Squat",
    "group": "legs",
    "sub": "legs_quads",
    "equipment": "cable",
    "diagram": "lunge",
    "postureSafe": true,
    "primary": [
      "legs_quads"
    ],
    "secondary": [
      "legs_glutes",
      "core_abs"
    ],
    "defaultWeightKg": 15,
    "cue": "Cable pulls slightly forward to help counterbalance upright posture.",
    "setup": "Hold a low-cable rope handle at chest height, step into a split stance facing the stack.",
    "execution": "Lower back knee smoothly toward the floor keeping front shin steady; press up cleanly.",
    "breathing": "Inhale lowering; exhale driving up.",
    "mistakes": "Letting the cable yank shoulders forward."
  },
  {
    "id": "lg_q_7",
    "name": "Bodyweight Split Squat / Wall Sit",
    "group": "legs",
    "sub": "legs_quads",
    "equipment": "bodyweight",
    "diagram": "lunge",
    "postureSafe": true,
    "primary": [
      "legs_quads"
    ],
    "secondary": [
      "legs_glutes"
    ],
    "defaultWeightKg": 0,
    "cue": "Zero spinal load; builds balanced unilateral quad endurance.",
    "setup": "Take a staggered split stance with hands on hips and torso strictly vertical.",
    "execution": "Lower straight down until both knees near 90\u00b0, pause 1 second, and drive up evenly.",
    "breathing": "Inhale lowering; exhale pushing up.",
    "mistakes": "Shifting weight onto the front toes or twisting pelvis."
  },
  {
    "id": "lg_h_1",
    "name": "Single-Leg Dumbbell RDL (Supported)",
    "group": "legs",
    "sub": "legs_hams",
    "equipment": "dumbbells",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_hams"
    ],
    "secondary": [
      "legs_glutes",
      "back_lower"
    ],
    "defaultWeightKg": 5,
    "cue": "Kickstand back toe lightly for balance; keep hips square to floor.",
    "setup": "Hold dumbbell in opposite hand to working leg, soft knee, back toe resting lightly as kickstand.",
    "execution": "Hinge hips straight back feeling a deep hamstring stretch; squeeze glute and hamstring to stand.",
    "breathing": "Inhale hinging back; exhale standing tall.",
    "mistakes": "Opening the hips sideways or rounding the lower back."
  },
  {
    "id": "lg_h_2",
    "name": "High-Foot Leg Press (Hamstring Bias)",
    "group": "legs",
    "sub": "legs_hams",
    "equipment": "leg_press",
    "diagram": "leg_press",
    "postureSafe": true,
    "primary": [
      "legs_hams"
    ],
    "secondary": [
      "legs_glutes"
    ],
    "defaultWeightKg": 25,
    "cue": "Place feet high on sled and drive through heels while keeping spine flat.",
    "setup": "Position feet near the upper third of the Leg Press platform, hip-width apart.",
    "execution": "Lower sled smoothly until hips flex cleanly (tailbone still glued), press through heels.",
    "breathing": "Inhale lowering; exhale pressing through heels.",
    "mistakes": "Allowing the lower back to peel off the seat pad."
  },
  {
    "id": "lg_h_3",
    "name": "Low-Cable Stiff-Leg Pull-Through",
    "group": "legs",
    "sub": "legs_hams",
    "equipment": "cable",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_hams"
    ],
    "secondary": [
      "legs_glutes",
      "back_lower"
    ],
    "defaultWeightKg": 15,
    "cue": "Constant horizontal tension loads hamstrings without vertical spine load.",
    "setup": "Face away from low cable holding rope between thighs, soft knee bend, flat spine.",
    "execution": "Hinge hips backward until torso is ~45\u00b0 and hamstrings load deeply; snap hips cleanly upright.",
    "breathing": "Inhale hinging; exhale standing.",
    "mistakes": "Squatting instead of hinging or leaning back at top."
  },
  {
    "id": "lg_h_4",
    "name": "Kettlebell / Plate Sumo RDL",
    "group": "legs",
    "sub": "legs_hams",
    "equipment": "weights",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_hams"
    ],
    "secondary": [
      "legs_glutes"
    ],
    "defaultWeightKg": 10,
    "cue": "Wide stance hits hamstrings and inner thighs with weight hanging low.",
    "setup": "Take a wide stance with toes angled 30\u00b0 out, hold a kettlebell or plate hanging between hips.",
    "execution": "Push hips back keeping shins nearly vertical and back flat; squeeze glutes to stand.",
    "breathing": "Inhale hinging down; exhale standing up.",
    "mistakes": "Rounding upper spine or letting knees cave inward."
  },
  {
    "id": "lg_h_5",
    "name": "Bar Rod Romanian Deadlift",
    "group": "legs",
    "sub": "legs_hams",
    "equipment": "bar_rod",
    "diagram": "hinge",
    "postureSafe": false,
    "primary": [
      "legs_hams"
    ],
    "secondary": [
      "legs_glutes",
      "back_lower"
    ],
    "defaultWeightKg": 20,
    "cue": "Shave the bar along thighs; stop as soon as hips stop traveling back.",
    "setup": "Hold bar rod with even shoulder-width overhand grip against thighs, lats engaged.",
    "execution": "Push hips backward with soft knees until bar reaches mid-shin; drive hips forward cleanly.",
    "breathing": "Inhale lowering; exhale standing.",
    "mistakes": "Dropping bar too low by rounding the lumbar spine."
  },
  {
    "id": "lg_h_6",
    "name": "Hamstring Walkout Glute Bridge",
    "group": "legs",
    "sub": "legs_hams",
    "equipment": "bodyweight",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_hams"
    ],
    "secondary": [
      "legs_glutes",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Keep hips elevated as you walk heels out and back slowly.",
    "setup": "Lie on your back with knees bent, lift hips into a neutral glute bridge with ribs tucked.",
    "execution": "Take 3\u20134 small heel steps forward until legs nearly straighten, then walk heels back in.",
    "breathing": "Steady breathing while keeping core braced.",
    "mistakes": "Dropping hips to the floor or overarching lower back."
  },
  {
    "id": "lg_h_7",
    "name": "Single-Leg Elevated Heel Bridge",
    "group": "legs",
    "sub": "legs_hams",
    "equipment": "bodyweight",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_hams"
    ],
    "secondary": [
      "legs_glutes"
    ],
    "defaultWeightKg": 0,
    "cue": "Drive strictly through the planted heel for deep hamstring activation.",
    "setup": "Lie supine with one heel on a low bench or floor, opposite knee tucked gently toward chest.",
    "execution": "Press heel down to lift hips in line with knee and shoulder; pause 2 seconds and lower.",
    "breathing": "Exhale lifting; inhale lowering.",
    "mistakes": "Flaring ribs upward to fake extra hip height."
  },
  {
    "id": "lg_g_1",
    "name": "Bench-Supported Dumbbell Hip Thrust",
    "group": "legs",
    "sub": "legs_glutes",
    "equipment": "dumbbells",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_glutes"
    ],
    "secondary": [
      "legs_hams",
      "core_abs"
    ],
    "defaultWeightKg": 10,
    "cue": "Zero spinal compression; chin tucked, ribs down at top lockout.",
    "setup": "Rest upper back across a sturdy bench, place a dumbbell across hip crease, feet hip-width.",
    "execution": "Drive through heels to lift hips parallel with knees, squeeze glutes hard for 1 second, lower.",
    "breathing": "Exhale thrusting up; inhale lowering.",
    "mistakes": "Over-arching lower back at top or throwing head backward."
  },
  {
    "id": "lg_g_2",
    "name": "Wide-Stance Sumo Squat (KB / Plate)",
    "group": "legs",
    "sub": "legs_glutes",
    "equipment": "weights",
    "diagram": "squat",
    "postureSafe": true,
    "primary": [
      "legs_glutes"
    ],
    "secondary": [
      "legs_quads",
      "legs_hams"
    ],
    "defaultWeightKg": 10,
    "cue": "Push knees out over flared toes; torso stays proud.",
    "setup": "Stand wide holding a kettlebell or plate hanging between your legs, chest lifted.",
    "execution": "Lower hips straight down until thighs hit parallel; squeeze glutes firmly on the rise.",
    "breathing": "Inhale descending; exhale driving up.",
    "mistakes": "Tipping forward from the waist or letting knees collapse inward."
  },
  {
    "id": "lg_g_3",
    "name": "Single-Leg Leg Press (Glute Focus)",
    "group": "legs",
    "sub": "legs_glutes",
    "equipment": "leg_press",
    "diagram": "leg_press",
    "postureSafe": true,
    "primary": [
      "legs_glutes"
    ],
    "secondary": [
      "legs_quads",
      "legs_hams"
    ],
    "defaultWeightKg": 15,
    "cue": "High single foot placement balances left/right glute strength safely.",
    "setup": "Sit in Leg Press with one foot high on the sled, opposite leg relaxed off to the side.",
    "execution": "Lower smoothly keeping pelvis flat on the pad, then drive evenly through the heel.",
    "breathing": "Inhale lowering; exhale pressing.",
    "mistakes": "Letting working hip lift off the seat at bottom."
  },
  {
    "id": "lg_g_4",
    "name": "Low-Cable Glute Kickback",
    "group": "legs",
    "sub": "legs_glutes",
    "equipment": "cable",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_glutes"
    ],
    "secondary": [
      "legs_hams",
      "core_abs"
    ],
    "defaultWeightKg": 10,
    "cue": "Brace torso upright; move strictly from the hip joint without lumbar arch.",
    "setup": "Attach ankle cuff to low cable, hold frame lightly with both hands, soft bend in standing knee.",
    "execution": "Extend working leg smoothly backward squeezing glute at peak; return under control.",
    "breathing": "Exhale extending back; inhale returning.",
    "mistakes": "Swinging leg using lower-back momentum."
  },
  {
    "id": "lg_g_5",
    "name": "Bar Rod Glute Bridge",
    "group": "legs",
    "sub": "legs_glutes",
    "equipment": "bar_rod",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_glutes"
    ],
    "secondary": [
      "legs_hams"
    ],
    "defaultWeightKg": 20,
    "cue": "Pad bar across hip crease; pause 1 second at full glute squeeze.",
    "setup": "Lie on a mat with knees bent and padded bar rod resting across hips, hands steadying bar.",
    "execution": "Drive heels into the floor to elevate hips into a straight shoulder-to-knee line; lower cleanly.",
    "breathing": "Exhale driving up; inhale lowering.",
    "mistakes": "Pushing through toes or arching the lumbar spine."
  },
  {
    "id": "lg_g_6",
    "name": "Bodyweight Step-Ups (Knee-Height Box)",
    "group": "legs",
    "sub": "legs_glutes",
    "equipment": "bodyweight",
    "diagram": "lunge",
    "postureSafe": true,
    "primary": [
      "legs_glutes"
    ],
    "secondary": [
      "legs_quads"
    ],
    "defaultWeightKg": 0,
    "cue": "Drive strictly from the top leg\u2014don't bounce off the floor foot.",
    "setup": "Stand facing a sturdy knee-height bench or step, place one entire foot flat on top.",
    "execution": "Lean slightly forward over the top heel and stand tall smoothly; step down slowly.",
    "breathing": "Exhale stepping up; inhale stepping down.",
    "mistakes": "Pushing off the trailing toes or letting the top knee cave in."
  },
  {
    "id": "lg_g_7",
    "name": "Frog-Pump Glute Bridges",
    "group": "legs",
    "sub": "legs_glutes",
    "equipment": "bodyweight",
    "diagram": "hinge",
    "postureSafe": true,
    "primary": [
      "legs_glutes"
    ],
    "secondary": [
      "legs_hams"
    ],
    "defaultWeightKg": 0,
    "cue": "Soles of feet together, knees open\u2014pure glute max isolation.",
    "setup": "Lie supine, press soles of feet together letting knees open wide, chin tucked slightly.",
    "execution": "Press outer edges of feet into floor to lift hips cleanly, squeezing glutes hard at top.",
    "breathing": "Exhale lifting; inhale lowering.",
    "mistakes": "Rushing reps without holding peak contraction."
  },
  {
    "id": "lg_c_1",
    "name": "Leg Press Sled Calf Raise",
    "group": "legs",
    "sub": "legs_calves",
    "equipment": "leg_press",
    "diagram": "calf_raise",
    "postureSafe": true,
    "primary": [
      "legs_calves"
    ],
    "secondary": [],
    "defaultWeightKg": 30,
    "cue": "Full 2-second stretch at bottom and pause at top; knees softly unlocked.",
    "setup": "Place balls of feet near the bottom edge of the Leg Press sled, safety catches engaged.",
    "execution": "Press smoothly through big-toe mounds to full plantar flexion, pause, then stretch heels down.",
    "breathing": "Exhale pushing up; inhale stretching down.",
    "mistakes": "Bouncing rapidly at the bottom or locking knees hyper-straight."
  },
  {
    "id": "lg_c_2",
    "name": "Standing Dumbbell Calf Raise",
    "group": "legs",
    "sub": "legs_calves",
    "equipment": "dumbbells",
    "diagram": "calf_raise",
    "postureSafe": true,
    "primary": [
      "legs_calves"
    ],
    "secondary": [],
    "defaultWeightKg": 5,
    "cue": "Full pause at top strengthens foot arch and ankle alignment.",
    "setup": "Stand with balls of feet on a low plate or step holding dumbbells evenly at your sides.",
    "execution": "Rise high onto balls of feet, hold 1 second, then lower heels slowly into a gentle stretch.",
    "breathing": "Exhale rising; inhale lowering.",
    "mistakes": "Rolling ankles outward onto pinky toes."
  },
  {
    "id": "lg_c_3",
    "name": "Single-Leg Plate Calf Raise",
    "group": "legs",
    "sub": "legs_calves",
    "equipment": "weights",
    "diagram": "calf_raise",
    "postureSafe": true,
    "primary": [
      "legs_calves"
    ],
    "secondary": [],
    "defaultWeightKg": 5,
    "cue": "Hold rack for balance; matches left and right ankle stability.",
    "setup": "Stand on one foot on a raised edge holding a plate in same-side hand, free hand on support.",
    "execution": "Drive smoothly up to full tip-toe height, pause 1 second, lower smoothly below neutral.",
    "breathing": "Exhale rising; inhale lowering.",
    "mistakes": "Cutting range of motion short at the bottom."
  },
  {
    "id": "lg_c_4",
    "name": "Seated Bar Rod Calf Raise",
    "group": "legs",
    "sub": "legs_calves",
    "equipment": "bar_rod",
    "diagram": "calf_raise",
    "postureSafe": true,
    "primary": [
      "legs_calves"
    ],
    "secondary": [],
    "defaultWeightKg": 15,
    "cue": "Bent knees specifically target the deeper soleus muscle.",
    "setup": "Sit tall on a bench with balls of feet on a block and padded bar resting across lower thighs.",
    "execution": "Lift heels smoothly as high as possible, pause 1 second, then lower slowly.",
    "breathing": "Exhale lifting; inhale stretching.",
    "mistakes": "Bouncing the bar off the bottom."
  },
  {
    "id": "lg_c_5",
    "name": "Low-Cable Standing Calf Raise",
    "group": "legs",
    "sub": "legs_calves",
    "equipment": "cable",
    "diagram": "calf_raise",
    "postureSafe": true,
    "primary": [
      "legs_calves"
    ],
    "secondary": [
      "core_abs"
    ],
    "defaultWeightKg": 15,
    "cue": "Hold straight bar at thighs with smooth vertical resistance.",
    "setup": "Stand tall facing a low cable holding bar at thighs, balls of feet on a low block.",
    "execution": "Press cleanly onto balls of feet keeping spine upright; pause and lower slowly.",
    "breathing": "Exhale lifting; inhale lowering.",
    "mistakes": "Pulling upward with arms instead of ankles."
  },
  {
    "id": "lg_c_6",
    "name": "Bodyweight Slow-Tempo Calf Raises",
    "group": "legs",
    "sub": "legs_calves",
    "equipment": "bodyweight",
    "diagram": "calf_raise",
    "postureSafe": true,
    "primary": [
      "legs_calves"
    ],
    "secondary": [],
    "defaultWeightKg": 0,
    "cue": "2 seconds up, 2-second pause, 3 seconds down\u2014zero bounce.",
    "setup": "Stand tall on a step edge holding a wall lightly for balance, feet hip-width.",
    "execution": "Rise smoothly to peak height, pause 2 full seconds, and lower heels deliberately.",
    "breathing": "Exhale rising; inhale descending.",
    "mistakes": "Bouncing off the Achilles tendon."
  },
  {
    "id": "lg_c_7",
    "name": "Single-Leg Bodyweight Step Calf Raise",
    "group": "legs",
    "sub": "legs_calves",
    "equipment": "bodyweight",
    "diagram": "calf_raise",
    "postureSafe": true,
    "primary": [
      "legs_calves"
    ],
    "secondary": [],
    "defaultWeightKg": 0,
    "cue": "Unilateral ankle strength improves knee tracking on lunges.",
    "setup": "Balance on one foot on a step edge with light fingertip wall support.",
    "execution": "Lift straight up through the big-toe mound, hold 1 second, lower gently into stretch.",
    "breathing": "Exhale rising; inhale lowering.",
    "mistakes": "Bending the working knee to cheat reps."
  },
  {
    "id": "ar_b_1",
    "name": "Alternating Dumbbell Bicep Curls",
    "group": "arms",
    "sub": "arms_biceps",
    "equipment": "dumbbells",
    "diagram": "bicep_curl",
    "postureSafe": true,
    "primary": [
      "arms_biceps"
    ],
    "secondary": [
      "arms_forearms"
    ],
    "defaultWeightKg": 5,
    "cue": "Pin elbows to ribs; keep right shoulder relaxed at peak squeeze.",
    "setup": "Stand tall or sit with back support, dumbbells at sides, palms neutral.",
    "execution": "Curl one dumbbell upward while rotating palm up; lower slowly before alternating arms.",
    "breathing": "Exhale curling up; inhale lowering.",
    "mistakes": "Swinging elbows forward or hiking the shoulder up."
  },
  {
    "id": "ar_b_2",
    "name": "EZ Curl Rod Standing Bicep Curl",
    "group": "arms",
    "sub": "arms_biceps",
    "equipment": "ez_curl",
    "diagram": "bicep_curl",
    "postureSafe": true,
    "primary": [
      "arms_biceps"
    ],
    "secondary": [
      "arms_forearms"
    ],
    "defaultWeightKg": 10,
    "cue": "Ergonomic angled bends relieve wrist and forearm torque.",
    "setup": "Stand tall gripping the outer or inner EZ bends symmetrically, elbows pinned to ribs.",
    "execution": "Curl the rod smoothly toward shoulders without leaning back; lower over 3 seconds.",
    "breathing": "Exhale curling; inhale lowering.",
    "mistakes": "Rocking hips forward to heave the bar."
  },
  {
    "id": "ar_b_3",
    "name": "Low-Cable Straight-Bar Bicep Curl",
    "group": "arms",
    "sub": "arms_biceps",
    "equipment": "cable",
    "diagram": "bicep_curl",
    "postureSafe": true,
    "primary": [
      "arms_biceps"
    ],
    "secondary": [
      "arms_forearms"
    ],
    "defaultWeightKg": 10,
    "cue": "Continuous tension even at the bottom stretch; keep wrists straight.",
    "setup": "Stand facing a low cable pulley holding straight or EZ attachment with elbows tucked at sides.",
    "execution": "Curl handle smoothly toward upper chest keeping wrists neutral; lower with control.",
    "breathing": "Exhale curling; inhale extending.",
    "mistakes": "Bending wrists backward or letting elbows flare outward."
  },
  {
    "id": "ar_b_4",
    "name": "Bar Rod Strict Standing Curl",
    "group": "arms",
    "sub": "arms_biceps",
    "equipment": "bar_rod",
    "diagram": "bicep_curl",
    "postureSafe": false,
    "primary": [
      "arms_biceps"
    ],
    "secondary": [
      "arms_forearms"
    ],
    "defaultWeightKg": 10,
    "cue": "Back lightly against a wall prevents torso swing.",
    "setup": "Stand tall holding a bar rod shoulder-width with palms up, glutes and core braced.",
    "execution": "Curl smoothly to chest height while keeping upper arms stationary; lower cleanly.",
    "breathing": "Exhale curling; inhale lowering.",
    "mistakes": "Arching lower back on the final reps."
  },
  {
    "id": "ar_b_5",
    "name": "Underhand Chin-Up Bar Bicep Hold / Pull",
    "group": "arms",
    "sub": "arms_biceps",
    "equipment": "chin_up",
    "diagram": "pullup",
    "postureSafe": true,
    "primary": [
      "arms_biceps"
    ],
    "secondary": [
      "back_lats",
      "arms_forearms"
    ],
    "defaultWeightKg": 0,
    "cue": "Supinated close grip heavily recruits both bicep heads.",
    "setup": "Grip chin-up bar shoulder-width with palms facing you; use band/step assist if needed.",
    "execution": "Pull smoothly until chin nears bar focusing on elbow flexion; lower slowly over 3\u20134 seconds.",
    "breathing": "Exhale pulling up; inhale descending.",
    "mistakes": "Dropping fast out of the top or flaring elbows wide."
  },
  {
    "id": "ar_b_6",
    "name": "Bodyweight Towel / Doorway Isometric Curl",
    "group": "arms",
    "sub": "arms_biceps",
    "equipment": "bodyweight",
    "diagram": "bicep_curl",
    "postureSafe": true,
    "primary": [
      "arms_biceps"
    ],
    "secondary": [
      "arms_forearms"
    ],
    "defaultWeightKg": 0,
    "cue": "Self-resisted curl\u2014pull strongly against leg or towel for 6 seconds.",
    "setup": "Loop a towel under one raised thigh while standing or seated tall, palms facing up.",
    "execution": "Curl upward strongly against steady downward leg resistance for 6 seconds; release cleanly.",
    "breathing": "Steady breathing during each isometric contraction.",
    "mistakes": "Rounding upper back or shrugging shoulders."
  },
  {
    "id": "ar_b_7",
    "name": "Underhand Bodyweight Inverted Curl-Row",
    "group": "arms",
    "sub": "arms_biceps",
    "equipment": "bodyweight",
    "diagram": "row",
    "postureSafe": true,
    "primary": [
      "arms_biceps"
    ],
    "secondary": [
      "back_lats",
      "arms_forearms"
    ],
    "defaultWeightKg": 0,
    "cue": "Curl forehead toward a low bar while keeping body rigid.",
    "setup": "Set a sturdy bar at waist height, hang underneath with palms facing you and core locked.",
    "execution": "Keep elbows high and curl your forehead smoothly toward your hands; lower slowly.",
    "breathing": "Exhale curling; inhale lowering.",
    "mistakes": "Letting hips drop or pulling only with lats."
  },
  {
    "id": "ar_t_1",
    "name": "High-Cable Tricep Pushdown",
    "group": "arms",
    "sub": "arms_triceps",
    "equipment": "cable",
    "diagram": "tricep_push",
    "postureSafe": true,
    "primary": [
      "arms_triceps"
    ],
    "secondary": [],
    "defaultWeightKg": 15,
    "cue": "Elbows glued to ribs; move strictly through the forearms.",
    "setup": "Stand facing high cable with straight bar or rope, slight hip hinge, shoulders depressed.",
    "execution": "Press handle smoothly down to thighs until triceps lock cleanly; return to 90\u00b0 bend.",
    "breathing": "Exhale pushing down; inhale returning.",
    "mistakes": "Letting elbows drift forward or leaning body weight onto the bar."
  },
  {
    "id": "ar_t_2",
    "name": "Staggered Overhead Cable Tricep Extension",
    "group": "arms",
    "sub": "arms_triceps",
    "equipment": "cable",
    "diagram": "tricep_over",
    "postureSafe": true,
    "primary": [
      "arms_triceps"
    ],
    "secondary": [
      "core_abs"
    ],
    "defaultWeightKg": 10,
    "cue": "Facing away from stack\u2014alternate lead foot each set for hip symmetry.",
    "setup": "Face away from high pulley holding rope behind head, stagger stance, brace abs tight.",
    "execution": "Extend forearms forward and slightly upward keeping upper arms steady; stretch slowly back.",
    "breathing": "Exhale extending; inhale bending back.",
    "mistakes": "Arching lower back or flaring elbows wide."
  },
  {
    "id": "ar_t_3",
    "name": "Single-Arm DB Tricep Kickback / Extension",
    "group": "arms",
    "sub": "arms_triceps",
    "equipment": "dumbbells",
    "diagram": "tricep_over",
    "postureSafe": true,
    "primary": [
      "arms_triceps"
    ],
    "secondary": [
      "core_abs"
    ],
    "defaultWeightKg": 5,
    "cue": "Evens out left/right strength; brace core to stop lumbar arching.",
    "setup": "Sit tall (overhead) or brace one hand on bench (kickback), upper arm locked steady.",
    "execution": "Extend forearm smoothly to full tricep squeeze without moving the shoulder; lower cleanly.",
    "breathing": "Exhale extending; inhale lowering.",
    "mistakes": "Swinging the upper arm to create momentum."
  },
  {
    "id": "ar_t_4",
    "name": "EZ Curl Rod Skullcrusher (Bench)",
    "group": "arms",
    "sub": "arms_triceps",
    "equipment": "ez_curl",
    "diagram": "tricep_over",
    "postureSafe": true,
    "primary": [
      "arms_triceps"
    ],
    "secondary": [],
    "defaultWeightKg": 10,
    "cue": "Angled EZ grip protects elbows and wrists on long-head extensions.",
    "setup": "Lie flat on a bench holding EZ bar overhead at inner bends, upper arms angled slightly back.",
    "execution": "Bend strictly at elbows lowering bar behind forehead; extend smoothly back to top.",
    "breathing": "Inhale lowering; exhale extending.",
    "mistakes": "Flaring elbows wide or bouncing at the bottom."
  },
  {
    "id": "ar_t_5",
    "name": "Lat Pull Rope Tricep Pressdown",
    "group": "arms",
    "sub": "arms_triceps",
    "equipment": "lat_pull",
    "diagram": "tricep_push",
    "postureSafe": true,
    "primary": [
      "arms_triceps"
    ],
    "secondary": [],
    "defaultWeightKg": 15,
    "cue": "Stand tall at the Lat Pull pulley for crisp rope pressdowns.",
    "setup": "Attach rope to the high Lat Pull cable, stand tall facing stack with elbows pinned to sides.",
    "execution": "Drive handles down and gently split rope ends at your thighs; return smoothly to chest.",
    "breathing": "Exhale pressing down; inhale returning.",
    "mistakes": "Shrugging shoulders forward at lockout."
  },
  {
    "id": "ar_t_6",
    "name": "Bench Tricep Dips (Controlled Depth)",
    "group": "arms",
    "sub": "arms_triceps",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "arms_triceps"
    ],
    "secondary": [
      "shoulders_ant"
    ],
    "defaultWeightKg": 0,
    "cue": "Keep back close to bench edge; stop right at 90\u00b0 elbows.",
    "setup": "Place palms on bench edge behind hips, knees bent (easier) or straight, shoulders depressed.",
    "execution": "Lower hips straight down close to bench until elbows reach 90\u00b0; press back smoothly.",
    "breathing": "Inhale lowering; exhale pressing up.",
    "mistakes": "Dropping too deep (front shoulder strain) or letting shoulders shrug."
  },
  {
    "id": "ar_t_7",
    "name": "Close-Grip / Diamond Incline Push-Up",
    "group": "arms",
    "sub": "arms_triceps",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "arms_triceps"
    ],
    "secondary": [
      "chest_mid",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Hands close on bench edge; keep elbows brushing your ribs.",
    "setup": "Place hands inside shoulder-width on an elevated bench or floor, body in crisp plank.",
    "execution": "Lower chest smoothly toward thumbs keeping elbows tucked tight; drive up through triceps.",
    "breathing": "Inhale lowering; exhale pressing up.",
    "mistakes": "Flaring elbows out or sagging the lower back."
  },
  {
    "id": "ar_f_1",
    "name": "Dumbbell Hammer Curls",
    "group": "arms",
    "sub": "arms_forearms",
    "equipment": "dumbbells",
    "diagram": "bicep_curl",
    "postureSafe": true,
    "primary": [
      "arms_forearms"
    ],
    "secondary": [
      "arms_biceps"
    ],
    "defaultWeightKg": 5,
    "cue": "Neutral palms-in grip builds brachioradialis and row/hang grip.",
    "setup": "Stand tall holding dumbbells at sides with thumbs pointing straight forward.",
    "execution": "Curl smoothly toward shoulders keeping wrists completely neutral; lower slowly.",
    "breathing": "Exhale curling; inhale lowering.",
    "mistakes": "Twisting wrists outward or swinging elbows forward."
  },
  {
    "id": "ar_f_2",
    "name": "EZ Curl Rod Reverse-Grip Curl",
    "group": "arms",
    "sub": "arms_forearms",
    "equipment": "ez_curl",
    "diagram": "bicep_curl",
    "postureSafe": true,
    "primary": [
      "arms_forearms"
    ],
    "secondary": [
      "arms_biceps"
    ],
    "defaultWeightKg": 7.5,
    "cue": "Overhand angled grip strengthens forearm extensors and wrist stability.",
    "setup": "Hold EZ bar with palms facing down on outer bends, elbows pinned at ribs.",
    "execution": "Curl bar smoothly to chest height keeping knuckles aligned with forearms; lower slowly.",
    "breathing": "Exhale curling; inhale lowering.",
    "mistakes": "Letting wrists droop downward under load."
  },
  {
    "id": "ar_f_3",
    "name": "Weight Plate Pinch Hold",
    "group": "arms",
    "sub": "arms_forearms",
    "equipment": "weights",
    "diagram": "forearm",
    "postureSafe": true,
    "primary": [
      "arms_forearms"
    ],
    "secondary": [],
    "defaultWeightKg": 5,
    "cue": "Pinch smooth plate between thumb and fingers for pure grip endurance.",
    "setup": "Stand tall gripping a 2.5\u20135 kg weight plate by its smooth rim between thumb and fingers.",
    "execution": "Hold steadily at your side with depressed shoulders for 25\u201330 seconds per set.",
    "breathing": "Relaxed, steady breathing throughout the hold.",
    "mistakes": "Leaning sideways or shrugging the holding shoulder."
  },
  {
    "id": "ar_f_4",
    "name": "Chin-Up Bar Active / Dead Hang",
    "group": "arms",
    "sub": "arms_forearms",
    "equipment": "chin_up",
    "diagram": "pullup",
    "postureSafe": true,
    "primary": [
      "arms_forearms"
    ],
    "secondary": [
      "back_lats"
    ],
    "defaultWeightKg": 0,
    "cue": "Builds iron grip while gently decompressing the entire spine.",
    "setup": "Grip chin-up bar shoulder-width with full thumb wrap, step smoothly off support.",
    "execution": "Hang calmly for 20\u201330 seconds with relaxed jaw and long spine; step down gently.",
    "breathing": "Deep, slow diaphragmatic breaths into the rib cage.",
    "mistakes": "Jumping down abruptly instead of stepping off cleanly."
  },
  {
    "id": "ar_f_5",
    "name": "Low-Cable Rope Hammer Curl",
    "group": "arms",
    "sub": "arms_forearms",
    "equipment": "cable",
    "diagram": "bicep_curl",
    "postureSafe": true,
    "primary": [
      "arms_forearms"
    ],
    "secondary": [
      "arms_biceps"
    ],
    "defaultWeightKg": 10,
    "cue": "Neutral rope grip keeps steady tension on brachioradialis.",
    "setup": "Hold low-cable rope with palms facing each other, elbows anchored at sides.",
    "execution": "Curl rope ends smoothly toward shoulders without splitting arms wide; lower slowly.",
    "breathing": "Exhale curling; inhale extending.",
    "mistakes": "Swinging hips or moving elbows forward."
  },
  {
    "id": "ar_f_6",
    "name": "Bar Rod Seated Wrist Curl",
    "group": "arms",
    "sub": "arms_forearms",
    "equipment": "bar_rod",
    "diagram": "forearm",
    "postureSafe": true,
    "primary": [
      "arms_forearms"
    ],
    "secondary": [],
    "defaultWeightKg": 7.5,
    "cue": "Rest forearms flat on thighs so only wrists flex and extend.",
    "setup": "Sit on a bench resting forearms along thighs with palms up, wrists just past knees.",
    "execution": "Lower bar smoothly toward fingertips, then curl wrists upward cleanly.",
    "breathing": "Exhale curling wrists up; inhale lowering.",
    "mistakes": "Lifting forearms off thighs."
  },
  {
    "id": "ar_f_7",
    "name": "Bodyweight Fingertip Wall Push-Out",
    "group": "arms",
    "sub": "arms_forearms",
    "equipment": "bodyweight",
    "diagram": "forearm",
    "postureSafe": true,
    "primary": [
      "arms_forearms"
    ],
    "secondary": [],
    "defaultWeightKg": 0,
    "cue": "Strengthens finger flexors and wrist stabilizers safely anywhere.",
    "setup": "Stand arm's length from a wall, place strong slightly-curved fingertips against wall.",
    "execution": "Lean gently forward over fingertips, hold 2 seconds, then press smoothly back.",
    "breathing": "Inhale leaning in; exhale pressing back.",
    "mistakes": "Collapsing finger joints flat against the wall."
  },
  {
    "id": "ar_f_8",
    "name": "Bodyweight Towel Wringing Squeeze",
    "group": "arms",
    "sub": "arms_forearms",
    "equipment": "bodyweight",
    "diagram": "forearm",
    "postureSafe": true,
    "primary": [
      "arms_forearms"
    ],
    "secondary": [],
    "defaultWeightKg": 0,
    "cue": "Alternating maximal twists build full-range wrist & forearm endurance.",
    "setup": "Hold a folded gym towel horizontally in front of chest with both hands.",
    "execution": "Twist towel firmly in opposite directions for 3 seconds, then reverse twist for 3 seconds.",
    "breathing": "Steady breathing throughout.",
    "mistakes": "Shrugging shoulders up toward neck."
  },
  {
    "id": "cr_a_1",
    "name": "Dead Bugs (Slow Tempo)",
    "group": "core",
    "sub": "core_abs",
    "equipment": "bodyweight",
    "diagram": "crunch",
    "postureSafe": true,
    "primary": [
      "core_abs"
    ],
    "secondary": [
      "core_obliques"
    ],
    "defaultWeightKg": 0,
    "cue": "Keep lower back gently pressed flat into the mat\u2014spine-safe gold standard.",
    "setup": "Lie on your back, arms straight above shoulders, knees bent 90\u00b0 above hips.",
    "execution": "Slowly extend opposite arm and leg hovering above floor while keeping low back flat; switch.",
    "breathing": "Exhale fully as limbs extend; inhale returning to center.",
    "mistakes": "Letting the lower back arch off the mat as the leg lowers."
  },
  {
    "id": "cr_a_2",
    "name": "Forearm Plank (Ribs-Tucked)",
    "group": "core",
    "sub": "core_abs",
    "equipment": "bodyweight",
    "diagram": "plank",
    "postureSafe": true,
    "primary": [
      "core_abs"
    ],
    "secondary": [
      "core_obliques",
      "back_lower"
    ],
    "defaultWeightKg": 0,
    "cue": "Squeeze glutes and pull elbows gently toward toes to ignite abs.",
    "setup": "Support yourself on forearms and toes, elbows directly under shoulders, body straight.",
    "execution": "Hold 30\u201345 seconds keeping ribs tucked down and neck neutral.",
    "breathing": "Slow, controlled breaths through the rib cage.",
    "mistakes": "Letting hips sag or hiking buttocks high in the air."
  },
  {
    "id": "cr_a_3",
    "name": "Kneeling Cable Ab Crunch",
    "group": "core",
    "sub": "core_abs",
    "equipment": "cable",
    "diagram": "crunch",
    "postureSafe": true,
    "primary": [
      "core_abs"
    ],
    "secondary": [
      "core_obliques"
    ],
    "defaultWeightKg": 15,
    "cue": "Curl rib cage toward pelvis\u2014keep hips locked stationary.",
    "setup": "Kneel facing a high cable holding a rope beside your ears, hips stacked above knees.",
    "execution": "Flex ribs smoothly downward toward thighs squeezing abs hard; return under control.",
    "breathing": "Exhale crunching down; inhale returning.",
    "mistakes": "Sitting hips back toward heels instead of curling the torso."
  },
  {
    "id": "cr_a_4",
    "name": "Hanging Chin-Up Bar Knee Raises",
    "group": "core",
    "sub": "core_abs",
    "equipment": "chin_up",
    "diagram": "pullup",
    "postureSafe": true,
    "primary": [
      "core_abs"
    ],
    "secondary": [
      "arms_forearms",
      "core_obliques"
    ],
    "defaultWeightKg": 0,
    "cue": "Zero swing\u2014curl pelvis gently upward while decompressing spine.",
    "setup": "Hang tall from chin-up bar with shoulders gently engaged and legs straight.",
    "execution": "Draw knees smoothly up toward waist with a slight pelvic curl; lower slowly with zero sway.",
    "breathing": "Exhale raising knees; inhale lowering.",
    "mistakes": "Swinging legs using momentum."
  },
  {
    "id": "cr_a_5",
    "name": "Weighted Plate Hollow Hold",
    "group": "core",
    "sub": "core_abs",
    "equipment": "weights",
    "diagram": "crunch",
    "postureSafe": true,
    "primary": [
      "core_abs"
    ],
    "secondary": [
      "core_obliques"
    ],
    "defaultWeightKg": 5,
    "cue": "Press low back firmly into floor; bend knees slightly if needed.",
    "setup": "Lie supine holding a light plate straight above chest, lift shoulder blades slightly off floor.",
    "execution": "Extend legs to a challenging angle where lower back stays flat; hold 20\u201330 seconds.",
    "breathing": "Short, steady braced breaths.",
    "mistakes": "Letting the lower back pop off the floor."
  },
  {
    "id": "cr_a_6",
    "name": "Dumbbell Dead-Bug Overhead Hold",
    "group": "core",
    "sub": "core_abs",
    "equipment": "dumbbells",
    "diagram": "crunch",
    "postureSafe": true,
    "primary": [
      "core_abs"
    ],
    "secondary": [
      "core_obliques"
    ],
    "defaultWeightKg": 2.5,
    "cue": "Holding light dumbbells adds extra anti-extension core challenge.",
    "setup": "Lie supine holding light dumbbells straight over chest, knees bent 90\u00b0 in tabletop.",
    "execution": "Lower one heel smoothly toward floor keeping dumbbells steady and low back flat; alternate.",
    "breathing": "Exhale lowering heel; inhale returning.",
    "mistakes": "Arching lumbar spine or rushing leg swaps."
  },
  {
    "id": "cr_a_7",
    "name": "Lat Pull Seated Rope Ab Flexion",
    "group": "core",
    "sub": "core_abs",
    "equipment": "lat_pull",
    "diagram": "crunch",
    "postureSafe": true,
    "primary": [
      "core_abs"
    ],
    "secondary": [
      "core_obliques"
    ],
    "defaultWeightKg": 15,
    "cue": "Seated support isolates upper abs with controlled resistance.",
    "setup": "Sit facing away on the Lat Pull seat holding rope handles over shoulders, feet planted.",
    "execution": "Curl ribs smoothly forward and down toward hips without leaning with momentum; return tall.",
    "breathing": "Exhale crunching; inhale returning upright.",
    "mistakes": "Pulling with arms instead of flexing abs."
  },
  {
    "id": "cr_o_1",
    "name": "Half-Kneeling Cable Pallof Press",
    "group": "core",
    "sub": "core_obliques",
    "equipment": "cable",
    "diagram": "pallof",
    "postureSafe": true,
    "primary": [
      "core_obliques"
    ],
    "secondary": [
      "core_abs"
    ],
    "defaultWeightKg": 10,
    "cue": "Anti-rotation champion\u2014resist the cable trying to twist your torso.",
    "setup": "Kneel sideways to a chest-height cable, clasp handle at sternum, tall neutral spine.",
    "execution": "Press handle straight out in front of chest, hold 2 seconds resisting twist, return smoothly.",
    "breathing": "Exhale pressing out; inhale drawing back.",
    "mistakes": "Letting shoulders rotate toward the stack or leaning sideways."
  },
  {
    "id": "cr_o_2",
    "name": "Side Planks (Knees or Feet)",
    "group": "core",
    "sub": "core_obliques",
    "equipment": "bodyweight",
    "diagram": "plank",
    "postureSafe": true,
    "primary": [
      "core_obliques"
    ],
    "secondary": [
      "core_abs",
      "legs_glutes"
    ],
    "defaultWeightKg": 0,
    "cue": "Balances left/right lateral trunk stability with zero spinal twisting.",
    "setup": "Lie on your side propped on forearm under shoulder, stack hips cleanly, lift into straight line.",
    "execution": "Hold 25\u201330 seconds per side keeping ribs stacked and top shoulder relaxed.",
    "breathing": "Steady controlled breathing.",
    "mistakes": "Letting hips sag toward the floor or rolling top hip forward."
  },
  {
    "id": "cr_o_3",
    "name": "Standing Opposite Elbow-to-Knee Drives",
    "group": "core",
    "sub": "core_obliques",
    "equipment": "bodyweight",
    "diagram": "crunch",
    "postureSafe": true,
    "primary": [
      "core_obliques"
    ],
    "secondary": [
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Drive knee high to meet elbow\u2014do not yank on your neck.",
    "setup": "Stand tall with light fingertips behind ears, feet hip-width, core braced.",
    "execution": "Lift one knee smoothly across toward opposite elbow with controlled trunk brace; alternate.",
    "breathing": "Exhale on each knee drive; inhale stepping down.",
    "mistakes": "Rounding shoulders forward aggressively or losing balance."
  },
  {
    "id": "cr_o_4",
    "name": "Unilateral Dumbbell Suitcase Carry / Tilt",
    "group": "core",
    "sub": "core_obliques",
    "equipment": "dumbbells",
    "diagram": "pallof",
    "postureSafe": true,
    "primary": [
      "core_obliques"
    ],
    "secondary": [
      "arms_forearms",
      "core_abs"
    ],
    "defaultWeightKg": 7.5,
    "cue": "Walk tall resisting side-bend\u2014trains lateral core asymmetrically.",
    "setup": "Hold one dumbbell in a single hand at your side, shoulders completely level, core braced.",
    "execution": "Walk slowly 20 steps (or perform mild controlled side tilts) keeping shoulders square; switch.",
    "breathing": "Steady braced breaths.",
    "mistakes": "Letting the loaded shoulder slump downward."
  },
  {
    "id": "cr_o_5",
    "name": "Kettlebell / Plate Controlled Side Bends",
    "group": "core",
    "sub": "core_obliques",
    "equipment": "weights",
    "diagram": "pallof",
    "postureSafe": true,
    "primary": [
      "core_obliques"
    ],
    "secondary": [
      "core_abs"
    ],
    "defaultWeightKg": 5,
    "cue": "Strict moderate sideways range\u2014zero twisting while bent.",
    "setup": "Stand tall holding a kettlebell or plate in one hand, free hand on waist, hips square.",
    "execution": "Glide weight smoothly a few inches down your thigh, then engage opposite oblique to stand tall.",
    "breathing": "Inhale tilting slightly; exhale returning upright.",
    "mistakes": "Bending excessively far or twisting the torso."
  },
  {
    "id": "cr_o_6",
    "name": "Bar Rod / Stick Thoracic Rotations",
    "group": "core",
    "sub": "core_obliques",
    "equipment": "bar_rod",
    "diagram": "pallof",
    "postureSafe": true,
    "primary": [
      "core_obliques"
    ],
    "secondary": [
      "back_mid"
    ],
    "defaultWeightKg": 0,
    "cue": "Lock hips dead-forward; rotate gently through upper back only.",
    "setup": "Rest a light stick or unloaded bar across upper shoulders/chest, knees soft, hips locked forward.",
    "execution": "Rotate smoothly through the thoracic spine side to side without twisting your pelvis.",
    "breathing": "Exhale on each gentle turn; inhale passing center.",
    "mistakes": "Swinging hips or twisting rapidly with heavy load."
  },
  {
    "id": "cr_o_7",
    "name": "Hanging Chin-Up Bar Alternating Knee Tuck",
    "group": "core",
    "sub": "core_obliques",
    "equipment": "chin_up",
    "diagram": "pullup",
    "postureSafe": true,
    "primary": [
      "core_obliques"
    ],
    "secondary": [
      "core_abs",
      "arms_forearms"
    ],
    "defaultWeightKg": 0,
    "cue": "Controlled diagonal knee lift while decompressing the spine.",
    "setup": "Hang cleanly from chin-up bar with shoulders gently packed.",
    "execution": "Lift knees smoothly slightly toward left hip, lower cleanly, then toward right hip.",
    "breathing": "Exhale lifting; inhale lowering.",
    "mistakes": "Swinging like a pendulum."
  },
  {
    "id": "cr_a_8",
    "name": "Hollow-Body Marching Hold",
    "group": "core",
    "sub": "core_abs",
    "equipment": "bodyweight",
    "diagram": "crunch",
    "postureSafe": true,
    "primary": [
      "core_abs"
    ],
    "secondary": [
      "core_obliques"
    ],
    "defaultWeightKg": 0,
    "cue": "Keep lower back sealed to the mat as heels alternate lightly.",
    "setup": "Lie supine with head and shoulders lifted slightly, knees bent in tabletop, arms at sides.",
    "execution": "Tap one heel gently toward the floor while bracing abs hard, return, and alternate legs.",
    "breathing": "Exhale on each heel tap; inhale returning.",
    "mistakes": "Arching lumbar spine off the floor or straining the neck."
  },
  {
    "id": "cr_o_8",
    "name": "Side-Lying Clamshell Plank Lift",
    "group": "core",
    "sub": "core_obliques",
    "equipment": "bodyweight",
    "diagram": "plank",
    "postureSafe": true,
    "primary": [
      "core_obliques"
    ],
    "secondary": [
      "legs_glutes",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "cue": "Drive bottom hip upward while lifting top knee for oblique + glute control.",
    "setup": "Lie on your side propped on forearm, knees bent at 90\u00b0 stacked neatly.",
    "execution": "Lift hips off floor into a knee side-plank while opening top knee smoothly; lower gently.",
    "breathing": "Exhale lifting hips and knee; inhale lowering.",
    "mistakes": "Rolling pelvis backward or collapsing into the bottom shoulder."
  },
  {
    "id": "cd_s_1",
    "name": "Incline Treadmill Power Walk (8%)",
    "group": "cardio",
    "sub": "cardio_steady",
    "equipment": "treadmill",
    "diagram": "cardio_treadmill",
    "postureSafe": true,
    "primary": [
      "legs_glutes",
      "legs_calves"
    ],
    "secondary": [
      "legs_hams",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "defaultReps": "10 min @ 4.5 km/h",
    "cue": "Avoid gripping handrails; lean slightly from ankles with level shoulders.",
    "setup": "Set treadmill to 4.5 km/h and 4\u20138% incline, stand tall with relaxed shoulders.",
    "execution": "Walk briskly pumping arms naturally for 8\u201312 minutes without hanging onto side rails.",
    "breathing": "Rhythmic nasal inhale and steady mouth exhale.",
    "mistakes": "Holding onto front rails, hunching upper back, or hiking one shoulder."
  },
  {
    "id": "cd_s_2",
    "name": "Steady Brisk Treadmill Walk",
    "group": "cardio",
    "sub": "cardio_steady",
    "equipment": "treadmill",
    "diagram": "cardio_treadmill",
    "postureSafe": true,
    "primary": [
      "legs_calves",
      "legs_quads"
    ],
    "secondary": [
      "legs_glutes"
    ],
    "defaultWeightKg": 0,
    "defaultReps": "12 min @ 5 km/h",
    "cue": "Tall upright posture; smooth heel-to-toe stride for active flush.",
    "setup": "Set flat or 2% incline at 4.5\u20135.0 km/h with relaxed jaw and level pelvis.",
    "execution": "Maintain a steady brisk walking pace for 10\u201315 minutes to build aerobic base.",
    "breathing": "Conversational steady pace\u2014able to speak in short sentences.",
    "mistakes": "Overstriding heavily onto locked knees or looking down at your phone."
  },
  {
    "id": "cd_s_3",
    "name": "Indoor Cycling Steady Endurance",
    "group": "cardio",
    "sub": "cardio_steady",
    "equipment": "cycling",
    "diagram": "cardio_cycle",
    "postureSafe": true,
    "primary": [
      "legs_quads",
      "legs_hams"
    ],
    "secondary": [
      "legs_calves"
    ],
    "defaultWeightKg": 0,
    "defaultReps": "12 min \u00b7 Mod Pace",
    "cue": "Seat height allows slight knee bend at bottom; zero spinal impact.",
    "setup": "Adjust seat so leg has a 10\u201315\u00b0 soft knee bend at the bottom of the pedal stroke.",
    "execution": "Pedal smoothly at moderate cadence (70\u201385 RPM) with light-to-moderate resistance.",
    "breathing": "Deep steady aerobic breaths throughout.",
    "mistakes": "Seat too low (knee strain) or rounding lower back heavily over handlebars."
  },
  {
    "id": "cd_s_4",
    "name": "Indoor Cycling Interval Spin",
    "group": "cardio",
    "sub": "cardio_steady",
    "equipment": "cycling",
    "diagram": "cardio_cycle",
    "postureSafe": true,
    "primary": [
      "legs_quads",
      "legs_glutes"
    ],
    "secondary": [
      "legs_calves",
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "defaultReps": "10 min \u00b7 1m/1m",
    "cue": "Alternate 1 min brisk push with 1 min easy recovery spin.",
    "setup": "Sit tall on indoor bike with hands resting lightly on handlebars, core engaged.",
    "execution": "Push resistance up slightly for 60 seconds brisk cadence, then dial back for 60 seconds recovery \u00d7 5 rounds.",
    "breathing": "Exhale steadily through hard intervals; recover with slow deep breaths.",
    "mistakes": "Bouncing hips in the saddle or gripping bars with shrugged shoulders."
  },
  {
    "id": "cd_h_1",
    "name": "Incline Platform Burpees",
    "group": "cardio",
    "sub": "cardio_hiit",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": true,
    "primary": [
      "core_abs",
      "legs_quads"
    ],
    "secondary": [
      "chest_mid",
      "shoulders_ant"
    ],
    "defaultWeightKg": 0,
    "defaultReps": "4 \u00d7 20\u201325 reps",
    "cue": "Hands on sturdy bench/platform reduces lumbar bending; lock plank tight.",
    "setup": "Stand facing a sturdy bench or raised platform, feet hip-width apart.",
    "execution": "Place hands firmly on bench, step or hop back into rigid plank, hop feet back, stand tall smoothly.",
    "breathing": "Exhale stepping/hopping back and standing up.",
    "mistakes": "Letting hips sag into lower-back arch during the plank phase."
  },
  {
    "id": "cd_h_2",
    "name": "Jumping Jacks (Soft Landing)",
    "group": "cardio",
    "sub": "cardio_hiit",
    "equipment": "bodyweight",
    "diagram": "lateral_raise",
    "postureSafe": true,
    "primary": [
      "legs_calves",
      "shoulders_lat"
    ],
    "secondary": [
      "core_abs"
    ],
    "defaultWeightKg": 0,
    "defaultReps": "4 \u00d7 25 reps",
    "cue": "Land softly on balls of feet with soft knees; keep core braced.",
    "setup": "Stand tall with feet together, hands at sides, shoulders relaxed away from ears.",
    "execution": "Hop feet out smoothly while sweeping arms overhead, land softly and return in rhythm.",
    "breathing": "Rhythmic steady breathing matching your cadence.",
    "mistakes": "Slamming heels hard on floor or arching lumbar spine as arms lift."
  },
  {
    "id": "cd_h_3",
    "name": "Controlled Floor Burpees",
    "group": "cardio",
    "sub": "cardio_hiit",
    "equipment": "bodyweight",
    "diagram": "pushup",
    "postureSafe": false,
    "primary": [
      "legs_quads",
      "core_abs"
    ],
    "secondary": [
      "chest_mid",
      "shoulders_ant"
    ],
    "defaultWeightKg": 0,
    "defaultReps": "3 \u00d7 10 reps",
    "cue": "Step or jump softly with braced abs\u2014zero sagging hips in plank.",
    "setup": "Stand tall with feet shoulder-width and clear mat space.",
    "execution": "Squat hands to floor, step/jump to crisp plank, return feet under hips, and stand/hop softly.",
    "breathing": "Exhale on plank brace and on the rise.",
    "mistakes": "Stomping landings or letting lower back collapse in plank."
  },
  {
    "id": "cd_h_4",
    "name": "Lateral Cross-Walk & High-Knee March",
    "group": "cardio",
    "sub": "cardio_hiit",
    "equipment": "bodyweight",
    "diagram": "lunge",
    "postureSafe": true,
    "primary": [
      "legs_glutes",
      "core_abs"
    ],
    "secondary": [
      "legs_quads",
      "legs_calves"
    ],
    "defaultWeightKg": 0,
    "defaultReps": "3 \u00d7 60 sec",
    "cue": "Low-impact lateral steps fire hip stabilizers and raise heart rate safely.",
    "setup": "Stand tall with soft knees, hands at guard height, ribs stacked over pelvis.",
    "execution": "Alternate 10 brisk lateral side-steps/cross-walks with 10 tall high-knee marches for 60 seconds.",
    "breathing": "Smooth, continuous aerobic breathing.",
    "mistakes": "Leaning backward when driving knees up or letting knees cave inward."
  }
];

const FINISHERS = [
  {
    "id": "fin_treadmill",
    "name": "Incline Treadmill Flush Walk",
    "equipment": "treadmill",
    "duration": "10 min",
    "prescription": "4.5 km/h \u00b7 4\u20138% incline \u00b7 Upright posture",
    "cue": "Avoid gripping handrails; lean slightly from ankles with level shoulders.",
    "diagram": "cardio_treadmill"
  },
  {
    "id": "fin_cycling",
    "name": "Indoor Cycling Active Cooldown",
    "equipment": "cycling",
    "duration": "10 min",
    "prescription": "Moderate cadence \u00b7 Light resistance",
    "cue": "Low-impact blood-flow flush for knees, hips, and lactic-acid clearance.",
    "diagram": "cardio_cycle"
  },
  {
    "id": "fin_deadhang",
    "name": "Spinal Decompression Dead Hang",
    "equipment": "chin_up",
    "duration": "2 \u00d7 25\u201330s",
    "prescription": "Passive hang \u00b7 Deep rib-cage breaths",
    "cue": "Lets gravity gently elongate thoracic and lumbar vertebrae after loading.",
    "diagram": "pullup"
  },
  {
    "id": "fin_stretch",
    "name": "Doorway Chest & Hip-Flexor Reset",
    "equipment": "bodyweight",
    "duration": "5 min",
    "prescription": "45s/side doorway pec + half-kneeling hip flexor stretch",
    "cue": "Tuck tailbone gently under on hip-flexor stretch to reset pelvic alignment.",
    "diagram": "stretch"
  }
];


  // ===== src/engine/scheduler.js =====
// SplitGrid Pure Domain Engine: Flexible Daily Selector, Double-Up Catch-Up, Cardio+Core, Zero-Repeat Swaps & Habit Analytics

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const ALL_GROUPS = Object.keys(MUSCLE_GROUPS);
const ALL_WORKOUT_GROUPS = { ...MUSCLE_GROUPS, cardio: CARDIO_GROUP };

const LEVEL_CONFIG = {
  beginner: { label: 'Beginner', sets: 3, reps: '12–15', restSec: 60 },
  intermediate: { label: 'Intermediate', sets: 3, reps: '10–12', restSec: 75 },
  advanced: { label: 'Advanced', sets: 4, reps: '8–12', restSec: 90 },
};

const SPLIT_PRESETS = {
  classic_flex: {
    id: 'classic_flex',
    label: 'Flexible Week · Fri Cardio+Core, Sun Rest',
    subtitle: 'Mon Chest · Tue Back · Wed Shoulders · Thu Arms · Fri Cardio+Core · Sat Legs · Sun Rest',
    schedule: [
      { dayIndex: 0, groups: ['chest'], cardio: false, missed: false },
      { dayIndex: 1, groups: ['back'], cardio: false, missed: false },
      { dayIndex: 2, groups: ['shoulders'], cardio: false, missed: false },
      { dayIndex: 3, groups: ['arms'], cardio: false, missed: false },
      { dayIndex: 4, groups: ['core'], cardio: true, missed: false },
      { dayIndex: 5, groups: ['legs'], cardio: false, missed: false },
      { dayIndex: 6, groups: [], cardio: false, missed: false },
    ],
  },
  hybrid_back_shoulders: {
    id: 'hybrid_back_shoulders',
    label: 'Back + Shoulders Double Day (5 Days)',
    subtitle: 'Mon Chest · Tue Rest · Wed Back+Shoulders · Thu Arms · Fri Cardio+Core · Sat Legs · Sun Rest',
    schedule: [
      { dayIndex: 0, groups: ['chest'], cardio: false, missed: false },
      { dayIndex: 1, groups: [], cardio: false, missed: false },
      { dayIndex: 2, groups: ['back', 'shoulders'], cardio: false, missed: false },
      { dayIndex: 3, groups: ['arms'], cardio: false, missed: false },
      { dayIndex: 4, groups: ['core'], cardio: true, missed: false },
      { dayIndex: 5, groups: ['legs'], cardio: false, missed: false },
      { dayIndex: 6, groups: [], cardio: false, missed: false },
    ],
  },
  single_6: {
    id: 'single_6',
    label: 'Single Muscle / Day (6 Days)',
    subtitle: '1 primary group per day · 1 Mid-Week Rest Day · Optimal synergist spacing',
    schedule: [
      { dayIndex: 0, groups: ['chest'], cardio: false, missed: false },
      { dayIndex: 1, groups: ['back'], cardio: false, missed: false },
      { dayIndex: 2, groups: ['legs'], cardio: false, missed: false },
      { dayIndex: 3, groups: [], cardio: false, missed: false },
      { dayIndex: 4, groups: ['shoulders'], cardio: false, missed: false },
      { dayIndex: 5, groups: ['arms'], cardio: false, missed: false },
      { dayIndex: 6, groups: ['core'], cardio: false, missed: false },
    ],
  },
  double_4: {
    id: 'double_4',
    label: 'Balanced Double Split (4 Days)',
    subtitle: 'Chest+Arms & Back+Shoulders paired · 3 Rest Days',
    schedule: [
      { dayIndex: 0, groups: ['chest', 'arms'], cardio: false, missed: false },
      { dayIndex: 1, groups: ['back', 'shoulders'], cardio: false, missed: false },
      { dayIndex: 2, groups: [], cardio: false, missed: false },
      { dayIndex: 3, groups: ['legs'], cardio: false, missed: false },
      { dayIndex: 4, groups: ['core'], cardio: true, missed: false },
      { dayIndex: 5, groups: [], cardio: false, missed: false },
      { dayIndex: 6, groups: [], cardio: false, missed: false },
    ],
  },
  double_3: {
    id: 'double_3',
    label: '3-Day Power Double Split (3 Days)',
    subtitle: 'All 6 groups in 3 paired days · 4 Rest Days',
    schedule: [
      { dayIndex: 0, groups: ['back', 'shoulders'], cardio: false, missed: false },
      { dayIndex: 1, groups: [], cardio: false, missed: false },
      { dayIndex: 2, groups: ['chest', 'arms'], cardio: false, missed: false },
      { dayIndex: 3, groups: [], cardio: false, missed: false },
      { dayIndex: 4, groups: ['legs', 'core'], cardio: true, missed: false },
      { dayIndex: 5, groups: [], cardio: false, missed: false },
      { dayIndex: 6, groups: [], cardio: false, missed: false },
    ],
  },
};

function orderGroupsCompoundFirst(groups) {
  return [...groups].sort((a, b) => {
    const rankA = ALL_WORKOUT_GROUPS[a]?.compoundRank ?? 99;
    const rankB = ALL_WORKOUT_GROUPS[b]?.compoundRank ?? 99;
    return rankA - rankB;
  });
}

function normalizeSchedule(schedule) {
  return schedule.map((day, idx) => ({
    dayIndex: idx,
    groups: orderGroupsCompoundFirst((day.groups || []).filter((g) => Boolean(MUSCLE_GROUPS[g]))),
    cardio: Boolean(day.cardio),
    missed: Boolean(day.missed) && (day.groups || []).length === 0 && !day.cardio,
  }));
}

function getUnassignedGroups(schedule) {
  const assigned = new Set();
  for (const day of schedule || []) {
    for (const g of day.groups || []) {
      if (MUSCLE_GROUPS[g]) assigned.add(g);
    }
  }
  return ALL_GROUPS.filter((g) => !assigned.has(g));
}

function getDayActiveSections(day) {
  if (!day) return [];
  const sections = [...(day.groups || [])];
  if (day.cardio) sections.push('cardio');
  return sections;
}

/**
 * Hard schedule invariant validator for the 6 strength muscle groups:
 * 1. Exactly 7 days.
 * 2. Each day has 0, 1, or 2 primary strength muscle groups (plus optional cardio flag).
 * 3. Zero weekly repetition (no strength group appears more than once).
 * 4. Complete coverage (all 6 strength groups scheduled unless allowUnassigned is passed).
 */
function validateSchedule(schedule, options = {}) {
  const allowUnassigned = Boolean(options.allowUnassigned);
  const errors = [];
  if (!Array.isArray(schedule) || schedule.length !== 7) {
    return { valid: false, errors: ['Schedule must contain exactly 7 days.'] };
  }
  const flatGroups = [];
  for (let i = 0; i < schedule.length; i++) {
    const groups = schedule[i]?.groups;
    if (!Array.isArray(groups)) {
      errors.push(`Day ${i} missing groups array.`);
      continue;
    }
    if (groups.length > 2) {
      errors.push(`Day ${DAY_NAMES[i]} has ${groups.length} groups (max 2 strength groups allowed).`);
    }
    for (const g of groups) {
      if (!MUSCLE_GROUPS[g]) {
        errors.push(`Unknown muscle group "${g}" on ${DAY_NAMES[i]}.`);
      }
      flatGroups.push(g);
    }
  }
  const unique = new Set(flatGroups);
  if (unique.size !== flatGroups.length) {
    errors.push('Weekly muscle repetition detected: a muscle group is scheduled on multiple days.');
  }
  if (!allowUnassigned && unique.size !== ALL_GROUPS.length) {
    const missing = ALL_GROUPS.filter((g) => !unique.has(g));
    errors.push(`Missing muscle groups in week: ${missing.join(', ')}.`);
  }
  return { valid: errors.length === 0, errors };
}

/**
 * Move or pair a strength muscle group onto targetDayIndex while preserving zero weekly repetition.
 */
function moveGroupToDay(schedule, groupId, targetDayIndex) {
  const next = normalizeSchedule(schedule);
  const targetDay = next[targetDayIndex];
  if (!targetDay) return { ok: false, reason: 'Invalid day index.', schedule };
  if (targetDay.groups.includes(groupId)) return { ok: true, schedule: next };
  if (targetDay.groups.length >= 2) {
    return { ok: false, reason: `${DAY_NAMES[targetDayIndex]} already has 2 strength muscle groups paired.`, schedule };
  }
  for (const day of next) {
    day.groups = day.groups.filter((g) => g !== groupId);
  }
  targetDay.groups.push(groupId);
  targetDay.missed = false;
  const normalized = normalizeSchedule(next);
  const check = validateSchedule(normalized, { allowUnassigned: true });
  if (!check.valid) return { ok: false, reason: check.errors[0], schedule };
  return { ok: true, schedule: normalized };
}

/**
 * Flexible Today Selector: toggle any strength group (or 'cardio') directly on dayIndex.
 * - Toggling a strength group ON automatically moves it from its prior day (zero weekly repetition).
 * - Toggling a strength group OFF frees it into Unassigned Groups so you can place it on another day.
 * - Toggling 'cardio' turns dedicated Cardio ON/OFF for that day (e.g., Friday Cardio + Core).
 */
function toggleGroupForDay(schedule, dayIndex, groupId) {
  const next = normalizeSchedule(schedule);
  const day = next[dayIndex];
  if (!day) return { ok: false, reason: 'Invalid day index.', schedule };

  if (groupId === 'cardio') {
    day.cardio = !day.cardio;
    if (day.cardio) day.missed = false;
    return { ok: true, schedule: normalizeSchedule(next), action: day.cardio ? 'added' : 'removed' };
  }

  if (!MUSCLE_GROUPS[groupId]) {
    return { ok: false, reason: 'Unknown muscle group.', schedule };
  }

  if (day.groups.includes(groupId)) {
    day.groups = day.groups.filter((g) => g !== groupId);
    return { ok: true, schedule: normalizeSchedule(next), action: 'removed' };
  }

  if (day.groups.length >= 2) {
    return {
      ok: false,
      reason: `${DAY_NAMES[dayIndex]} already has 2 strength muscle groups (${day.groups.map((g) => MUSCLE_GROUPS[g].label).join(' + ')}). Remove one first or toggle Cardio.`,
      schedule,
    };
  }

  for (const d of next) {
    d.groups = d.groups.filter((g) => g !== groupId);
  }
  day.groups.push(groupId);
  day.missed = false;
  return { ok: true, schedule: normalizeSchedule(next), action: 'added' };
}

/**
 * Couldn't Attend / Skip Day -> Double Up Next Available Day!
 * Example: Tue (Back) missed -> Tue becomes Missed/Rest, Wed (Shoulders) becomes Double Muscle (Back + Shoulders).
 */
function skipDayAndDoubleNext(schedule, dayIndex) {
  const next = normalizeSchedule(schedule);
  const day = next[dayIndex];
  if (!day) return { ok: false, reason: 'Invalid day index.', schedule };

  const toMove = [...day.groups];
  const hadCardio = day.cardio;
  day.groups = [];
  day.cardio = false;
  day.missed = true;

  if (toMove.length === 0 && !hadCardio) {
    return { ok: true, schedule: normalizeSchedule(next), movedGroups: [], targetDayIndex: null };
  }

  let movedTo = null;
  for (const g of toMove) {
    let placed = false;
    for (let offset = 1; offset <= 6; offset++) {
      const candidateIdx = (dayIndex + offset) % 7;
      if (next[candidateIdx].groups.length < 2) {
        next[candidateIdx].groups.push(g);
        next[candidateIdx].missed = false;
        movedTo = candidateIdx;
        placed = true;
        break;
      }
    }
    if (!placed) {
      return { ok: false, reason: 'No other weekday has space (<2 muscle groups) to double up.', schedule };
    }
  }

  if (hadCardio) {
    const cardioDest = movedTo !== null ? movedTo : (dayIndex + 1) % 7;
    next[cardioDest].cardio = true;
    next[cardioDest].missed = false;
    if (movedTo === null) movedTo = cardioDest;
  }

  return {
    ok: true,
    schedule: normalizeSchedule(next),
    movedGroups: toMove,
    movedCardio: hadCardio,
    targetDayIndex: movedTo,
  };
}

/**
 * Mark a day as Rest / Clear (moves its groups to Unassigned so user can pick where to do them).
 */
function markDayAsRest(schedule, dayIndex, asMissed = false) {
  const next = normalizeSchedule(schedule);
  const day = next[dayIndex];
  if (!day) return { ok: false, reason: 'Invalid day index.', schedule };
  const cleared = [...day.groups];
  day.groups = [];
  day.cardio = false;
  day.missed = Boolean(asMissed);
  return { ok: true, schedule: normalizeSchedule(next), clearedGroups: cleared };
}

/**
 * Split a paired day by moving its second group to the first available Rest Day.
 */
function splitPairedDay(schedule, dayIndex) {
  const next = normalizeSchedule(schedule);
  const day = next[dayIndex];
  if (!day || day.groups.length < 2) {
    return { ok: false, reason: 'This day does not have two paired groups.', schedule };
  }
  const restDay = next.find((d) => d.groups.length === 0 && !d.missed) || next.find((d) => d.groups.length === 0);
  if (!restDay) {
    return { ok: false, reason: 'No open Rest Day available to split into.', schedule };
  }
  const movedGroup = day.groups.pop();
  restDay.groups.push(movedGroup);
  restDay.missed = false;
  return { ok: true, schedule: normalizeSchedule(next), movedGroup, toDay: restDay.dayIndex };
}

/**
 * Swap two weekdays in the weekly schedule (useful for moving Rest Days cleanly).
 */
function swapDays(schedule, dayA, dayB) {
  if (dayA === dayB || !schedule[dayA] || !schedule[dayB]) return schedule;
  const next = normalizeSchedule(schedule);
  const tmpGroups = next[dayA].groups;
  const tmpCardio = next[dayA].cardio;
  const tmpMissed = next[dayA].missed;
  next[dayA].groups = next[dayB].groups;
  next[dayA].cardio = next[dayB].cardio;
  next[dayA].missed = next[dayB].missed;
  next[dayB].groups = tmpGroups;
  next[dayB].cardio = tmpCardio;
  next[dayB].missed = tmpMissed;
  return normalizeSchedule(next);
}

/**
 * Non-blocking synergist recovery hints when consecutive days overlap stabilizers.
 */
function getSynergistHints(schedule) {
  const hints = [];
  for (let i = 0; i < 7; i++) {
    const today = schedule[i]?.groups || [];
    const tomorrow = schedule[(i + 1) % 7]?.groups || [];
    if (!today.length || !tomorrow.length) continue;
    for (const g1 of today) {
      const syn = MUSCLE_GROUPS[g1]?.synergists || [];
      for (const g2 of tomorrow) {
        if (g1 !== g2 && syn.includes(g2)) {
          hints.push({
            fromDay: DAY_NAMES[i],
            toDay: DAY_NAMES[(i + 1) % 7],
            message: `${MUSCLE_GROUPS[g1].label} (${DAY_NAMES[i]}) shares stabilizers with ${MUSCLE_GROUPS[g2].label} (${DAY_NAMES[(i + 1) % 7]}). Consider separating with a Rest Day or Legs/Core if joints feel fatigued.`,
          });
        }
      }
    }
  }
  return hints;
}

function rankExercise(ex, equipmentSet, postureSafeMode) {
  let score = 0;
  if (postureSafeMode && ex.postureSafe) score += 100;
  const hasGymEquipment = equipmentSet.size > 1;
  if (hasGymEquipment && ex.equipment !== 'bodyweight') score += 30;
  if (ex.equipment === 'dumbbells' || ex.equipment === 'cable') score += 5;
  return score;
}

/**
 * Subgroup-diversified exercise generator:
 * - Single strength group: 5 or 6 exercises (default 6), round-robin across every subgroup first.
 * - Double strength groups: 3 or 4 exercises per group (6–8 total), ordered compound-heavy group first.
 * - Cardio section (if includeCardio is true or 'cardio' is in groups): 2–3 diversified cardio exercises
 *   (or 4 if Cardio-only day), matching Treadmill / Cycling / Bodyweight.
 * - Zero duplicate exercises guaranteed.
 */
function generateDayExercises(groups, equipmentList, options = {}) {
  const equipSet = new Set(['bodyweight', ...(equipmentList || [])]);
  const postureSafeMode = options.postureSafeMode ?? true;
  const balancedLength = options.balancedLength ?? true;
  const singleCount = options.dailyExerciseCount === 5 ? 5 : 6;
  const includeCardio = Boolean(options.includeCardio) || (groups || []).includes('cardio');

  const strengthGroups = orderGroupsCompoundFirst((groups || []).filter((g) => Boolean(MUSCLE_GROUPS[g])));
  const isDoubleStrength = strengthGroups.length === 2;
  const perStrengthTarget = isDoubleStrength ? (balancedLength ? 3 : 4) : singleCount;

  const sections = [...strengthGroups];
  if (includeCardio) sections.push('cardio');

  const selected = [];
  const usedIds = new Set();

  for (const groupId of sections) {
    const groupMeta = ALL_WORKOUT_GROUPS[groupId];
    if (!groupMeta) continue;
    const subs = groupMeta.subs;
    const targetCount = groupId === 'cardio'
      ? (strengthGroups.length === 0 ? 4 : 3)
      : perStrengthTarget;

    const poolsBySub = subs.map((sub) => {
      const list = EXERCISES.filter(
        (ex) => ex.group === groupId && ex.sub === sub.id && equipSet.has(ex.equipment)
      );
      list.sort((a, b) => rankExercise(b, equipSet, postureSafeMode) - rankExercise(a, equipSet, postureSafeMode));
      return { subId: sub.id, pool: list, cursor: 0 };
    });

    let addedForGroup = 0;
    let progress = true;
    while (addedForGroup < targetCount && progress) {
      progress = false;
      for (const bucket of poolsBySub) {
        if (addedForGroup >= targetCount) break;
        while (bucket.cursor < bucket.pool.length && usedIds.has(bucket.pool[bucket.cursor].id)) {
          bucket.cursor++;
        }
        if (bucket.cursor < bucket.pool.length) {
          const picked = bucket.pool[bucket.cursor++];
          usedIds.add(picked.id);
          selected.push(picked);
          addedForGroup++;
          progress = true;
        }
      }
    }
  }

  return selected;
}

/**
 * Strict Zero-Repeat Swap Engine:
 * - Strictly excludes EVERY exercise currently present in that day's active set (`!activeIds.has(candidate.id)`).
 * - Preserves subgroup diversification (same subgroup first, then least-represented subgroup in the same group).
 */
function swapExercise(currentExercises, indexToSwap, equipmentList, options = {}) {
  if (!Array.isArray(currentExercises) || indexToSwap < 0 || indexToSwap >= currentExercises.length) {
    return { swapped: false, exercises: currentExercises, reason: 'Invalid exercise index.' };
  }
  const target = currentExercises[indexToSwap];
  const equipSet = new Set(['bodyweight', ...(equipmentList || [])]);
  const postureSafeMode = options.postureSafeMode ?? true;
  const recentExcluded = new Set(options.recentlySwappedIds || []);
  const activeIds = new Set(currentExercises.map((e) => e.id));

  const groupUnused = EXERCISES.filter(
    (ex) => ex.group === target.group && equipSet.has(ex.equipment) && !activeIds.has(ex.id)
  );

  if (groupUnused.length === 0) {
    return {
      swapped: false,
      exercises: currentExercises,
      reason: 'All compatible exercises for this group are already in today’s workout. Add more equipment in Settings for extra swaps.',
    };
  }

  const scoreCandidate = (ex) => {
    let s = rankExercise(ex, equipSet, postureSafeMode);
    if (recentExcluded.has(ex.id)) s -= 50;
    return s;
  };

  const sameSub = groupUnused.filter((ex) => ex.sub === target.sub);
  let chosen = null;

  if (sameSub.length > 0) {
    sameSub.sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    chosen = sameSub[0];
  } else {
    const subCounts = {};
    const groupMeta = ALL_WORKOUT_GROUPS[target.group];
    for (const sub of groupMeta?.subs || []) {
      subCounts[sub.id] = 0;
    }
    currentExercises.forEach((ex, idx) => {
      if (idx !== indexToSwap && ex.group === target.group) {
        subCounts[ex.sub] = (subCounts[ex.sub] || 0) + 1;
      }
    });
    groupUnused.sort((a, b) => {
      const diff = (subCounts[a.sub] ?? 0) - (subCounts[b.sub] ?? 0);
      if (diff !== 0) return diff;
      return scoreCandidate(b) - scoreCandidate(a);
    });
    chosen = groupUnused[0];
  }

  const nextExercises = [...currentExercises];
  nextExercises[indexToSwap] = chosen;
  return { swapped: true, exercises: nextExercises, replacedWith: chosen };
}

/**
 * Manual Exercise Picker: replace a specific slot with a user-selected exercise (zero duplicates allowed).
 */
function pickExerciseForSlot(currentExercises, slotIndex, newExerciseId) {
  if (!Array.isArray(currentExercises) || slotIndex < 0 || slotIndex >= currentExercises.length) {
    return { ok: false, exercises: currentExercises, reason: 'Invalid slot index.' };
  }
  const chosen = EXERCISES.find((e) => e.id === newExerciseId);
  if (!chosen) return { ok: false, exercises: currentExercises, reason: 'Exercise not found.' };

  const duplicateIdx = currentExercises.findIndex((e, idx) => idx !== slotIndex && e.id === newExerciseId);
  if (duplicateIdx !== -1) {
    return { ok: false, exercises: currentExercises, reason: `${chosen.name} is already in today’s workout.` };
  }
  const next = [...currentExercises];
  next[slotIndex] = chosen;
  return { ok: true, exercises: next, chosen };
}

/**
 * Add an extra user-chosen exercise to today's workout (zero duplicates allowed).
 */
function addExerciseToDay(currentExercises, newExerciseId) {
  const chosen = EXERCISES.find((e) => e.id === newExerciseId);
  if (!chosen) return { ok: false, exercises: currentExercises, reason: 'Exercise not found.' };
  if (currentExercises.some((e) => e.id === newExerciseId)) {
    return { ok: false, exercises: currentExercises, reason: `${chosen.name} is already in today’s workout.` };
  }
  return { ok: true, exercises: [...currentExercises, chosen], chosen };
}

/**
 * Remove an exercise from today's workout (keeps at least 1 exercise per active section).
 */
function removeExerciseFromDay(currentExercises, slotIndex) {
  if (!Array.isArray(currentExercises) || slotIndex < 0 || slotIndex >= currentExercises.length) {
    return { ok: false, exercises: currentExercises, reason: 'Invalid slot index.' };
  }
  const target = currentExercises[slotIndex];
  const sameGroupCount = currentExercises.filter((e) => e.group === target.group).length;
  if (sameGroupCount <= 1) {
    return { ok: false, exercises: currentExercises, reason: 'Keep at least 1 exercise in this section (or turn the group off above).' };
  }
  const next = currentExercises.filter((_, idx) => idx !== slotIndex);
  return { ok: true, exercises: next, removed: target };
}

function getDayFinishers(equipmentList, postureSafeMode = true) {
  const equipSet = new Set(['bodyweight', ...(equipmentList || [])]);
  return FINISHERS.filter((f) => {
    if (!equipSet.has(f.equipment)) return false;
    if (f.id === 'fin_deadhang' && !postureSafeMode && !equipSet.has('chin_up')) return false;
    return true;
  });
}

function getPrescription(level, isDoubleDay, balancedLength) {
  const base = LEVEL_CONFIG[level] || LEVEL_CONFIG.intermediate;
  const sets = isDoubleDay && balancedLength ? Math.max(2, base.sets - 1) : base.sets;
  return { sets, reps: base.reps, restSec: base.restSec };
}

function estimateSessionMinutes(exerciseCount, setsPerEx, restSec, finisherCount) {
  const workAndRest = exerciseCount * setsPerEx * (0.75 + restSec / 60);
  const finisherMin = finisherCount * 6;
  return Math.round(5 + workAndRest + finisherMin);
}

function getIsoDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getMondayOfWeek(date = new Date()) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = copy.getDay(); // 0=Sun..6=Sat
  const diff = day === 0 ? -6 : 1 - day;
  copy.setDate(copy.getDate() + diff);
  return copy;
}

function getWeekDates(referenceDate = new Date()) {
  const monday = getMondayOfWeek(referenceDate);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    return { dayIndex: i, dayName: DAY_NAMES[i], iso: getIsoDate(d), dateObj: d };
  });
}

/**
 * Compute habit analytics:
 * - Current Streak (consecutive active training days completed; Rest & rescheduled Missed days preserve streak)
 * - Weekly Completion % (completed active days / total active scheduled training days this week)
 * - Total Workouts Completed
 * - Weekly Strength Groups Trained (0..6)
 */
function computeWorkoutStats(logs = {}, schedule = SPLIT_PRESETS.classic_flex.schedule, referenceDate = new Date()) {
  const weekDates = getWeekDates(referenceDate);
  const isDayActive = (d) => Boolean((d?.groups?.length || 0) > 0 || d?.cardio);
  const activeTrainingDays = schedule.filter(isDayActive).length;

  let completedTrainingDaysThisWeek = 0;
  const trainedGroupsThisWeek = new Set();

  for (const wd of weekDates) {
    const dayPlan = schedule[wd.dayIndex];
    const log = logs[wd.iso];
    if (!log) continue;
    if (Array.isArray(log.completedGroups)) {
      for (const g of log.completedGroups) {
        if (MUSCLE_GROUPS[g]) trainedGroupsThisWeek.add(g);
      }
    }
    if (log.completed && isDayActive(dayPlan)) {
      completedTrainingDaysThisWeek++;
      for (const g of dayPlan.groups || []) {
        if (MUSCLE_GROUPS[g]) trainedGroupsThisWeek.add(g);
      }
    }
  }

  const weeklyPct = activeTrainingDays > 0
    ? Math.min(100, Math.round((completedTrainingDaysThisWeek / activeTrainingDays) * 100))
    : 0;

  const totalWorkouts = Object.values(logs).filter((l) => l && l.completed).length;

  let streak = 0;
  const cursor = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  for (let back = 0; back < 365; back++) {
    const iso = getIsoDate(cursor);
    const jsDay = cursor.getDay();
    const monIdx = jsDay === 0 ? 6 : jsDay - 1;
    const isRest = !isDayActive(schedule[monIdx]);
    const log = logs[iso];

    if (log && log.completed) {
      streak++;
    } else if (isRest) {
      // Scheduled Rest or skipped-and-rescheduled day preserves streak
    } else if (back === 0) {
      // Today not finished yet does not break yesterday's active streak
    } else {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    streak,
    weeklyPct,
    completedTrainingDaysThisWeek,
    activeTrainingDays,
    totalWorkouts,
    trainedGroupsThisWeek: Array.from(trainedGroupsThisWeek),
  };
}


  // ===== src/engine/diagrams.js =====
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

function renderDiagramSvg(key) {
  const item = ARCHETYPES[key] || ARCHETYPES.flat_press;
  return frameSvg(item.start, item.end, item.label);
}

const DIAGRAM_KEYS = Object.keys(ARCHETYPES);


  // ===== src/engine/anatomyMap.js =====
// SplitGrid Interactive Front & Back SVG Anatomical Muscle Map (18 Individually Addressable Sub-Muscles)

const SUB_TO_GROUP = {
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

const SUB_LABELS = {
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
function renderAnatomyMap({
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


  // ===== src/engine/storage.js =====
// SplitGrid Per-User State Schema (v4), Profile Defaults & Backup Export/Import


const SCHEMA_VERSION = 5;

const GOAL_CONFIG = {
  general_recovery: { label: 'General Fitness & Active Recovery', minFactor: 1.2, optMin: 1.4, optMax: 1.6 },
  muscle_gain: { label: 'Muscle Gain / Hypertrophy', minFactor: 1.6, optMin: 1.8, optMax: 2.0 },
  lean_cut: { label: 'Fat Loss / Lean Recomp', minFactor: 1.6, optMin: 1.8, optMax: 2.2 },
  strength_mobility: { label: 'Strength & Spine Mobility', minFactor: 1.4, optMin: 1.5, optMax: 1.8 },
};

function createDefaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    onboarded: false,
    theme: 'dark',
    profile: {
      userId: '',
      username: '',
      displayName: '',
      reportAlias: '',
      weightKg: 70,
      heightCm: 170,
      goal: 'general_recovery',
      notes: '',
      autoLockMinutes: 30,
      createdAt: '',
    },
    equipment: EQUIPMENT.map((e) => e.id),
    level: 'intermediate',
    postureSafeMode: true,
    dailyExerciseCount: 6,
    balancedLength: true,
    splitPresetId: 'classic_flex',
    schedule: normalizeSchedule(SPLIT_PRESETS.classic_flex.schedule),
    dayPlans: {},
    customDayCounts: {},
    swapHistory: {},
    logs: {},
    weightHistory: {},
  };
}

function computeProteinTargets(weightKg, goalKey = 'general_recovery') {
  const wt = Number(weightKg);
  if (!Number.isFinite(wt) || wt <= 20 || wt > 250) return null;
  const cfg = GOAL_CONFIG[goalKey] || GOAL_CONFIG.general_recovery;
  return {
    minG: Math.round(wt * cfg.minFactor),
    optLowG: Math.round(wt * cfg.optMin),
    optHighG: Math.round(wt * cfg.optMax),
    goalLabel: cfg.label,
  };
}

function migrateAndSanitizeState(parsed) {
  const def = createDefaultState();
  const merged = {
    ...def,
    ...(parsed || {}),
    schemaVersion: SCHEMA_VERSION,
    profile: {
      ...def.profile,
      ...((parsed && parsed.profile) || {}),
    },
  };

  const validEquipIds = new Set(EQUIPMENT.map((e) => e.id));
  const cleanEquip = new Set(['bodyweight']);
  if (Array.isArray(merged.equipment)) {
    for (const id of merged.equipment) {
      if (validEquipIds.has(id)) cleanEquip.add(id);
    }
  }
  merged.equipment = Array.from(cleanEquip);

  const check = validateSchedule(merged.schedule, { allowUnassigned: true });
  if (!check.valid) {
    merged.schedule = normalizeSchedule(SPLIT_PRESETS.classic_flex.schedule);
  } else {
    merged.schedule = normalizeSchedule(merged.schedule);
  }

  merged.logs = merged.logs && typeof merged.logs === 'object' ? merged.logs : {};
  merged.weightHistory = merged.weightHistory && typeof merged.weightHistory === 'object' ? merged.weightHistory : {};
  merged.dayPlans = merged.dayPlans && typeof merged.dayPlans === 'object' ? merged.dayPlans : {};
  merged.customDayCounts = merged.customDayCounts && typeof merged.customDayCounts === 'object' ? merged.customDayCounts : {};
  merged.swapHistory = merged.swapHistory && typeof merged.swapHistory === 'object' ? merged.swapHistory : {};
  return merged;
}

function exportStateAsJson(state) {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: 'SplitGrid PWA',
      schemaVersion: SCHEMA_VERSION,
      owner: state?.profile?.username || 'user',
      data: state,
    },
    null,
    2
  );
}

function parseImportedBackup(jsonString, activeSession) {
  const parsed = JSON.parse(jsonString);
  const payload = parsed && parsed.data ? parsed.data : parsed;
  if (!payload || typeof payload !== 'object' || !Array.isArray(payload.schedule)) {
    throw new Error('Invalid SplitGrid backup file.');
  }
  const sanitized = migrateAndSanitizeState(payload);
  // Always lock imported data to the currently logged-in user's identity
  if (activeSession) {
    sanitized.profile.userId = activeSession.userId;
    sanitized.profile.username = activeSession.username;
  }
  return sanitized;
}

function exportLogsAsCsv(state) {
  const rows = [['Date', 'Completed', 'Muscle Groups Trained', 'Exercises Checked Count']];
  const dates = Object.keys(state.logs || {}).sort();
  for (const iso of dates) {
    const entry = state.logs[iso];
    if (!entry) continue;
    const groups = (entry.completedGroups || []).join(' + ');
    const count = (entry.checkedIds || []).length;
    rows.push([iso, entry.completed ? 'Yes' : 'Partial', `"${groups}"`, String(count)]);
  }
  return rows.map((r) => r.join(',')).join('\n');
}


  // ===== src/engine/auth.js =====
// SplitGrid Authentication & Per-User AES-256-GCM Encrypted Vault Engine
// Guarantees strict per-login data isolation: no profile or workout data is decrypted or displayed without login.

const USERS_INDEX_KEY = 'splitgrid_users_index_v4';
const VAULT_PREFIX = 'splitgrid_vault_v4_';
const SESSION_STORAGE_KEY = 'splitgrid_active_session_v4';
const LEGACY_STATE_KEY = 'splitgrid_pwa_state_v2';

const PBKDF2_ITERATIONS = 120000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 30000;

const failedAttemptTracker = {};

function getCryptoApi() {
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
  if (!c || !c.subtle) {
    throw new Error('Secure Web Crypto API is unavailable. Open SplitGrid over HTTPS (e.g. Netlify) or localhost.');
  }
  return c;
}

function bytesToB64(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin);
}

function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function randomBytes(len) {
  const c = getCryptoApi();
  const buf = new Uint8Array(len);
  c.getRandomValues(buf);
  return buf;
}

function generateUserId() {
  const c = getCryptoApi();
  if (typeof c.randomUUID === 'function') return c.randomUUID();
  return Array.from(randomBytes(16), (b) => b.toString(16).padStart(2, '0')).join('');
}

function normalizeUsername(raw) {
  return String(raw ?? '').trim().toLowerCase();
}

function validateCredentialsInput(username, password) {
  const cleanUser = normalizeUsername(username);
  if (cleanUser.length < 3 || cleanUser.length > 32) {
    return { ok: false, reason: 'Username must be 3 to 32 characters.' };
  }
  if (!/^[a-z0-9._-]+$/.test(cleanUser)) {
    return { ok: false, reason: 'Username can only use letters, numbers, dots, hyphens, or underscores.' };
  }
  if (typeof password !== 'string' || password.length < 6) {
    return { ok: false, reason: 'Password must be at least 6 characters.' };
  }
  return { ok: true, usernameKey: cleanUser };
}

async function deriveAuthHashB64(password, saltBytes) {
  const c = getCryptoApi();
  const enc = new TextEncoder();
  const keyMat = await c.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await c.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBytes, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMat,
    256
  );
  return bytesToB64(new Uint8Array(bits));
}

async function deriveVaultKey(password, encSaltBytes) {
  const c = getCryptoApi();
  const enc = new TextEncoder();
  const keyMat = await c.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return c.subtle.deriveKey(
    { name: 'PBKDF2', salt: encSaltBytes, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMat,
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
}

function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function loadUsersIndex(store = window.localStorage) {
  try {
    const raw = store.getItem(USERS_INDEX_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveUsersIndex(index, store = window.localStorage) {
  store.setItem(USERS_INDEX_KEY, JSON.stringify(index));
}

function getRegisteredUserCount(store = window.localStorage) {
  return Object.keys(loadUsersIndex(store)).length;
}

function hasLegacyUnencryptedData(store = window.localStorage) {
  try {
    return Boolean(store.getItem(LEGACY_STATE_KEY));
  } catch {
    return false;
  }
}

function claimLegacyUnencryptedData(store = window.localStorage) {
  try {
    const raw = store.getItem(LEGACY_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    store.removeItem(LEGACY_STATE_KEY);
    return parsed;
  } catch {
    return null;
  }
}

async function encryptVaultPayload(payloadObj, cryptoKey) {
  const c = getCryptoApi();
  const iv = randomBytes(12);
  const encoded = new TextEncoder().encode(JSON.stringify(payloadObj));
  const cipherBuf = await c.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, encoded);
  return JSON.stringify({
    v: 4,
    ivB64: bytesToB64(iv),
    cipherB64: bytesToB64(new Uint8Array(cipherBuf)),
  });
}

async function decryptVaultPayload(rawVaultStr, cryptoKey) {
  const c = getCryptoApi();
  const parsed = JSON.parse(rawVaultStr);
  if (!parsed || !parsed.ivB64 || !parsed.cipherB64) {
    throw new Error('Corrupted encrypted vault.');
  }
  const iv = b64ToBytes(parsed.ivB64);
  const cipher = b64ToBytes(parsed.cipherB64);
  const plainBuf = await c.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, cipher);
  return JSON.parse(new TextDecoder().decode(plainBuf));
}

async function saveUserVault(userId, stateObj, cryptoKey, store = window.localStorage) {
  if (!userId || !cryptoKey) throw new Error('Cannot save vault without an authenticated session.');
  const encrypted = await encryptVaultPayload(stateObj, cryptoKey);
  store.setItem(`${VAULT_PREFIX}${userId}`, encrypted);
  return true;
}

async function loadUserVault(userId, cryptoKey, store = window.localStorage) {
  if (!userId || !cryptoKey) throw new Error('Authentication required to read user vault.');
  const raw = store.getItem(`${VAULT_PREFIX}${userId}`);
  if (!raw) return null;
  return decryptVaultPayload(raw, cryptoKey);
}

/**
 * Create a new isolated user account and encrypt their initial state vault.
 */
async function registerUser({
  username,
  password,
  displayName,
  initialState,
  store = window.localStorage,
}) {
  const v = validateCredentialsInput(username, password);
  if (!v.ok) return { ok: false, reason: v.reason };

  const index = loadUsersIndex(store);
  if (index[v.usernameKey]) {
    return { ok: false, reason: 'That username is already registered on this device. Please sign in instead.' };
  }

  const userId = generateUserId();
  const saltBytes = randomBytes(16);
  const encSaltBytes = randomBytes(16);
  const authHashB64 = await deriveAuthHashB64(password, saltBytes);
  const cryptoKey = await deriveVaultKey(password, encSaltBytes);

  const cleanDisplay = String(displayName || '').trim() || username.trim();
  const stateWithProfile = {
    ...initialState,
    profile: {
      ...(initialState.profile || {}),
      userId,
      username: v.usernameKey,
      displayName: cleanDisplay,
      createdAt: new Date().toISOString(),
    },
  };

  await saveUserVault(userId, stateWithProfile, cryptoKey, store);

  index[v.usernameKey] = {
    userId,
    usernameKey: v.usernameKey,
    saltB64: bytesToB64(saltBytes),
    encSaltB64: bytesToB64(encSaltBytes),
    authHashB64,
    createdAt: new Date().toISOString(),
  };
  saveUsersIndex(index, store);

  return {
    ok: true,
    session: { userId, username: v.usernameKey, cryptoKey },
    state: stateWithProfile,
  };
}

/**
 * Authenticate a user and decrypt ONLY their isolated vault.
 */
async function loginUser({ username, password, store = window.localStorage }) {
  const cleanUser = normalizeUsername(username);
  if (!cleanUser || !password) {
    return { ok: false, reason: 'Enter both username and password.' };
  }

  const tracker = failedAttemptTracker[cleanUser];
  if (tracker && tracker.lockedUntil && Date.now() < tracker.lockedUntil) {
    const secs = Math.ceil((tracker.lockedUntil - Date.now()) / 1000);
    return { ok: false, reason: `Too many failed attempts. Try again in ${secs}s.` };
  }

  const index = loadUsersIndex(store);
  const record = index[cleanUser];
  if (!record) {
    return { ok: false, reason: 'Invalid username or password.' };
  }

  const candidateHash = await deriveAuthHashB64(password, b64ToBytes(record.saltB64));
  if (!timingSafeEqualStr(candidateHash, record.authHashB64)) {
    const nextCount = (tracker?.count || 0) + 1;
    failedAttemptTracker[cleanUser] = {
      count: nextCount,
      lockedUntil: nextCount >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0,
    };
    return { ok: false, reason: 'Invalid username or password.' };
  }

  delete failedAttemptTracker[cleanUser];
  const cryptoKey = await deriveVaultKey(password, b64ToBytes(record.encSaltB64));
  const decryptedState = await loadUserVault(record.userId, cryptoKey, store);

  return {
    ok: true,
    session: { userId: record.userId, username: cleanUser, cryptoKey },
    state: decryptedState,
  };
}

/**
 * Change the currently logged-in user's password and re-encrypt ONLY their vault.
 */
async function changeUserPassword({
  username,
  currentPassword,
  newPassword,
  currentState,
  store = window.localStorage,
}) {
  const check = validateCredentialsInput(username, newPassword);
  if (!check.ok) return { ok: false, reason: check.reason };

  const auth = await loginUser({ username, password: currentPassword, store });
  if (!auth.ok) return { ok: false, reason: 'Current password is incorrect.' };

  const index = loadUsersIndex(store);
  const record = index[check.usernameKey];
  const newSalt = randomBytes(16);
  const newEncSalt = randomBytes(16);
  const newHash = await deriveAuthHashB64(newPassword, newSalt);
  const newCryptoKey = await deriveVaultKey(newPassword, newEncSalt);

  await saveUserVault(record.userId, currentState, newCryptoKey, store);

  index[check.usernameKey] = {
    ...record,
    saltB64: bytesToB64(newSalt),
    encSaltB64: bytesToB64(newEncSalt),
    authHashB64: newHash,
    updatedAt: new Date().toISOString(),
  };
  saveUsersIndex(index, store);

  return {
    ok: true,
    session: { userId: record.userId, username: check.usernameKey, cryptoKey: newCryptoKey },
  };
}

/**
 * Permanently delete ONLY the currently authenticated user's account and encrypted vault.
 */
async function deleteUserAccount({ username, password, store = window.localStorage }) {
  const auth = await loginUser({ username, password, store });
  if (!auth.ok) return { ok: false, reason: 'Password verification failed. Account was not deleted.' };

  const index = loadUsersIndex(store);
  const cleanUser = normalizeUsername(username);
  const record = index[cleanUser];
  if (record) {
    store.removeItem(`${VAULT_PREFIX}${record.userId}`);
    delete index[cleanUser];
    saveUsersIndex(index, store);
  }
  return { ok: true };
}

/**
 * Persist active tab session in sessionStorage (cleared automatically when tab/browser closes or on Logout).
 */
async function persistTabSession(session, sessStore = window.sessionStorage) {
  try {
    if (!session || !session.cryptoKey) return;
    const c = getCryptoApi();
    const jwk = await c.subtle.exportKey('jwk', session.cryptoKey);
    sessStore.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({ userId: session.userId, username: session.username, jwk })
    );
  } catch {
    // ignore sessionStorage restrictions
  }
}

async function restoreTabSession(sessStore = window.sessionStorage, localStore = window.localStorage) {
  try {
    const raw = sessStore.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.userId || !parsed.username || !parsed.jwk) return null;
    const index = loadUsersIndex(localStore);
    const rec = index[parsed.username];
    if (!rec || rec.userId !== parsed.userId) {
      sessStore.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    const c = getCryptoApi();
    const cryptoKey = await c.subtle.importKey('jwk', parsed.jwk, { name: 'AES-GCM', length: 256 }, true, [
      'encrypt',
      'decrypt',
    ]);
    const state = await loadUserVault(parsed.userId, cryptoKey, localStore);
    return {
      session: { userId: parsed.userId, username: parsed.username, cryptoKey },
      state,
    };
  } catch {
    try {
      sessStore.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    return null;
  }
}

function clearTabSession(sessStore = window.sessionStorage) {
  try {
    sessStore.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // ignore
  }
}


  // ===== src/engine/cloud.js =====
// SplitGrid Cloud Engine (v7 — Native All-in-Netlify Functions + Blobs Backend, plus optional Supabase fallback)
// Username + Password ONLY (zero email ID or phone number collected).
// Strictly separates member private data (owner-only) from non-personal workout & habit continuation reports.

const CLOUD_SESSION_KEY = 'splitgrid_cloud_session_v7';
const SYNTHETIC_AUTH_DOMAIN = 'users.splitgrid.app';

let detectedBackend = 'local'; // 'netlify' | 'supabase' | 'local'

function getCloudConfig() {
  const cfg = (typeof window !== 'undefined' && window.SPLITGRID_CONFIG) || {};
  const supabaseUrl = String(cfg.supabaseUrl || '').trim().replace(/\/+$/, '');
  const supabaseAnonKey = String(cfg.supabaseAnonKey || '').trim();
  const supabaseEnabled = Boolean(supabaseUrl && supabaseAnonKey && /^https?:\/\//i.test(supabaseUrl));
  return { supabaseEnabled, supabaseUrl, supabaseAnonKey };
}

function getActiveBackend() {
  return detectedBackend;
}

function isCloudEnabled() {
  return detectedBackend === 'netlify' || detectedBackend === 'supabase';
}

/**
 * Auto-detects whether SplitGrid is running with its built-in Netlify Functions + Blobs backend.
 * Falls back cleanly to Supabase (if config.js is set) or Local Encrypted Vault Mode.
 */
async function detectCloudBackend() {
  try {
    if (typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;
      try {
        const resp = await fetch('./api/health', {
          method: 'GET',
          cache: 'no-store',
          signal: controller ? controller.signal : undefined,
        });
        if (resp.ok) {
          const data = await resp.json().catch(() => null);
          if (data && data.ok && data.backend === 'netlify') {
            detectedBackend = 'netlify';
            return detectedBackend;
          }
        }
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
  } catch {
    // Not deployed with Netlify Functions; fall through
  }

  const { supabaseEnabled } = getCloudConfig();
  detectedBackend = supabaseEnabled ? 'supabase' : 'local';
  return detectedBackend;
}

function normalizeCloudUsername(raw) {
  return String(raw ?? '').trim().toLowerCase();
}

function validateCloudUsername(raw) {
  const clean = normalizeCloudUsername(raw);
  if (clean.length < 3 || clean.length > 32) {
    return { ok: false, reason: 'Username must be 3 to 32 characters.' };
  }
  if (clean.includes('@')) {
    return { ok: false, reason: 'Do not enter an email address — choose a simple username (e.g. alex_fit).' };
  }
  if (!/^[a-z0-9._-]+$/.test(clean)) {
    return { ok: false, reason: 'Username can only use letters, numbers, dots, hyphens, or underscores.' };
  }
  return { ok: true, username: clean };
}

function usernameToInternalAuthEmail(username) {
  const v = validateCloudUsername(username);
  if (!v.ok) throw new Error(v.reason);
  return `${v.username}@${SYNTHETIC_AUTH_DOMAIN}`;
}

function internalAuthEmailToUsername(value) {
  const s = String(value || '').trim().toLowerCase();
  const suffix = `@${SYNTHETIC_AUTH_DOMAIN}`;
  return s.endsWith(suffix) ? s.slice(0, -suffix.length) : s.split('@')[0];
}

/**
 * Pure builder: produces ONLY non-personal workout completion & habit continuation data.
 * Explicitly excludes email, phone, weightKg, heightCm, goal, notes, equipment, and exercise kg loads.
 */
function buildNonPersonalProgressSummary(userId, state, referenceDate = new Date()) {
  const stats = computeWorkoutStats(state?.logs || {}, state?.schedule, referenceDate);
  const completedDates = Object.entries(state?.logs || {})
    .filter(([, entry]) => entry && entry.completed)
    .map(([iso]) => iso)
    .sort();

  const lastWorkoutDate = completedDates.length ? completedDates[completedDates.length - 1] : null;
  const recentActivityDates = completedDates.slice(-30);
  const memberLabel =
    String(state?.profile?.reportAlias || '').trim() ||
    String(state?.profile?.displayName || '').trim() ||
    String(state?.profile?.username || '').trim() ||
    `Member-${String(userId || '').slice(0, 6)}`;

  return {
    user_id: userId,
    member_label: memberLabel,
    current_streak: stats.streak,
    weekly_completion_pct: stats.weeklyPct,
    completed_days_this_week: stats.completedTrainingDaysThisWeek,
    active_days_this_week: stats.activeTrainingDays,
    groups_trained_this_week: stats.trainedGroupsThisWeek,
    total_workouts: stats.totalWorkouts,
    last_workout_date: lastWorkoutDate,
    recent_activity_dates: recentActivityDates,
    updated_at: new Date().toISOString(),
  };
}

function classifyHabitStatus(row, referenceDate = new Date()) {
  const total = Number(row?.total_workouts || 0);
  if (total === 0 || !row?.last_workout_date) {
    return { code: 'new', label: 'No Workouts Yet', badgeClass: '' };
  }
  const todayMidnight = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  const parts = String(row.last_workout_date).split('-').map(Number);
  const lastDate = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]) : null;
  const daysSince = lastDate ? Math.round((todayMidnight - lastDate) / 86400000) : 999;

  if (daysSince >= 7) {
    return { code: 'inactive', label: `Inactive (${daysSince}d)`, badgeClass: 'badge-missed' };
  }
  if (daysSince >= 3 || (Number(row.current_streak || 0) === 0 && Number(row.weekly_completion_pct || 0) < 40)) {
    return { code: 'at_risk', label: `Streak at Risk (${daysSince}d ago)`, badgeClass: 'badge-amber' };
  }
  return { code: 'on_track', label: 'On Track', badgeClass: 'badge-lime' };
}

function buildLast14DaysActivity(recentDates = [], referenceDate = new Date()) {
  const set = new Set(Array.isArray(recentDates) ? recentDates : []);
  const out = [];
  for (let offset = 13; offset >= 0; offset--) {
    const d = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate() - offset);
    const iso = getIsoDate(d);
    out.push({ iso, done: set.has(iso) });
  }
  return out;
}

function exportAdminReportCsv(rows = [], referenceDate = new Date()) {
  const header = [
    'Member',
    'Habit Status',
    'Current Streak (Active Days)',
    'Weekly Completion %',
    'Completed Days This Week',
    'Scheduled Days This Week',
    'Muscle Groups Trained This Week',
    'Total Workouts',
    'Last Workout Date',
  ];
  const lines = [header.join(',')];
  for (const r of rows) {
    const st = classifyHabitStatus(r, referenceDate);
    const groups = Array.isArray(r.groups_trained_this_week) ? r.groups_trained_this_week.join(' + ') : '';
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    lines.push([
      esc(r.member_label),
      esc(st.label),
      String(r.current_streak ?? 0),
      String(r.weekly_completion_pct ?? 0),
      String(r.completed_days_this_week ?? 0),
      String(r.active_days_this_week ?? 0),
      esc(groups),
      String(r.total_workouts ?? 0),
      esc(r.last_workout_date || 'Never'),
    ].join(','));
  }
  return lines.join('\n');
}

async function netlifyRequest(path, { method = 'GET', body, accessToken } = {}) {
  const headers = {};
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const resp = await fetch(`./api/${path.replace(/^\/+/, '')}`, {
    method,
    headers,
    cache: 'no-store',
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await resp.text();
  let json = null;
  if (text) {
    try { json = JSON.parse(text); } catch { json = null; }
  }
  if (!resp.ok) {
    const err = new Error((json && json.error) || `Request failed (${resp.status})`);
    err.status = resp.status;
    throw err;
  }
  return json;
}

async function sbRequest(path, { method = 'GET', body, accessToken, extraHeaders = {} } = {}) {
  const { supabaseEnabled, supabaseUrl, supabaseAnonKey } = getCloudConfig();
  if (!supabaseEnabled) throw new Error('Cloud sync is not configured.');
  const headers = {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${accessToken || supabaseAnonKey}`,
    ...extraHeaders,
  };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const resp = await fetch(`${supabaseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await resp.text();
  let json = null;
  if (text) {
    try { json = JSON.parse(text); } catch { json = null; }
  }
  if (!resp.ok) {
    const rawMsg =
      (json && (json.error_description || json.msg || json.message || json.error)) ||
      `Cloud request failed (${resp.status})`;
    const err = new Error(rawMsg);
    err.status = resp.status;
    throw err;
  }
  return json;
}

function saveCloudSession(session, store = window.sessionStorage) {
  try {
    if (!session) return;
    store.setItem(CLOUD_SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore
  }
}

function clearCloudSession(store = window.sessionStorage) {
  try {
    store.removeItem(CLOUD_SESSION_KEY);
  } catch {
    // ignore
  }
}

async function cloudSignUp({ username, password, displayName }) {
  const check = validateCloudUsername(username);
  if (!check.ok) return { ok: false, reason: check.reason };
  if (typeof password !== 'string' || password.length < 6) {
    return { ok: false, reason: 'Password must be at least 6 characters.' };
  }
  const cleanUser = check.username;
  const cleanDisplay = String(displayName || '').trim() || cleanUser;

  if (detectedBackend === 'netlify') {
    try {
      const data = await netlifyRequest('auth/signup', {
        method: 'POST',
        body: { username: cleanUser, password, displayName: cleanDisplay },
      });
      return { ok: true, session: data.session };
    } catch (err) {
      return { ok: false, reason: err.message || 'Sign up failed.' };
    }
  }

  const internalEmail = usernameToInternalAuthEmail(cleanUser);
  try {
    const data = await sbRequest('/auth/v1/signup', {
      method: 'POST',
      body: {
        email: internalEmail,
        password,
        data: { username: cleanUser, display_name: cleanDisplay },
      },
    });
    const user = data?.user || data;
    if (!data?.access_token) {
      return {
        ok: false,
        reason: 'Setup required: Turn OFF "Confirm email" in Supabase → Authentication → Providers → Email.',
      };
    }
    const session = {
      mode: 'supabase',
      userId: user.id,
      username: cleanUser,
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: data.expires_at ? data.expires_at * 1000 : Date.now() + (data.expires_in || 3600) * 1000,
      isAdmin: false,
    };
    session.isAdmin = await cloudCheckIsAdmin(session);
    return { ok: true, session };
  } catch (err) {
    const msg = String(err?.message || '');
    if (/already registered|already exists/i.test(msg)) {
      return { ok: false, reason: 'That username is already taken. Choose another username or sign in.' };
    }
    return { ok: false, reason: msg || 'Sign up failed.' };
  }
}

async function cloudSignIn({ username, password }) {
  const check = validateCloudUsername(username);
  if (!check.ok) return { ok: false, reason: check.reason };
  if (!password) return { ok: false, reason: 'Enter both username and password.' };
  const cleanUser = check.username;

  if (detectedBackend === 'netlify') {
    try {
      const data = await netlifyRequest('auth/login', {
        method: 'POST',
        body: { username: cleanUser, password },
      });
      return { ok: true, session: data.session };
    } catch (err) {
      return { ok: false, reason: err.message || 'Invalid username or password.' };
    }
  }

  const internalEmail = usernameToInternalAuthEmail(cleanUser);
  try {
    const data = await sbRequest('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: { email: internalEmail, password },
    });
    const user = data?.user;
    if (!data?.access_token || !user?.id) {
      return { ok: false, reason: 'Invalid username or password.' };
    }
    const resolvedUser = user.user_metadata?.username || internalAuthEmailToUsername(user.email) || cleanUser;
    const session = {
      mode: 'supabase',
      userId: user.id,
      username: resolvedUser,
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: data.expires_at ? data.expires_at * 1000 : Date.now() + (data.expires_in || 3600) * 1000,
      isAdmin: false,
    };
    session.isAdmin = await cloudCheckIsAdmin(session);
    return { ok: true, session };
  } catch (err) {
    const msg = String(err?.message || '');
    if (/invalid login credentials/i.test(msg)) {
      return { ok: false, reason: 'Invalid username or password.' };
    }
    return { ok: false, reason: msg || 'Invalid username or password.' };
  }
}

async function cloudRefreshSession(session) {
  if (!session) return null;
  if (session.mode === 'netlify') {
    try {
      const data = await netlifyRequest('auth/me', { accessToken: session.accessToken });
      if (!data?.session) return null;
      const next = { ...data.session, accessToken: session.accessToken };
      saveCloudSession(next);
      return next;
    } catch {
      return null;
    }
  }
  if (!session.refreshToken) return null;
  try {
    const data = await sbRequest('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: { refresh_token: session.refreshToken },
    });
    if (!data?.access_token || !data?.user?.id) return null;
    const resolvedUser =
      data.user.user_metadata?.username ||
      internalAuthEmailToUsername(data.user.email) ||
      session.username;
    const next = {
      mode: 'supabase',
      userId: data.user.id,
      username: resolvedUser,
      accessToken: data.access_token,
      refreshToken: data.refresh_token || session.refreshToken,
      expiresAt: data.expires_at ? data.expires_at * 1000 : Date.now() + (data.expires_in || 3600) * 1000,
      isAdmin: false,
    };
    next.isAdmin = await cloudCheckIsAdmin(next);
    saveCloudSession(next);
    return next;
  } catch {
    return null;
  }
}

async function ensureFreshCloudSession(session) {
  if (!session || session.mode === 'local') return session;
  if (session.mode === 'netlify') return session;
  if (session.expiresAt && Date.now() < session.expiresAt - 60000) return session;
  const refreshed = await cloudRefreshSession(session);
  return refreshed || session;
}

async function restoreCloudTabSession(store = window.sessionStorage) {
  try {
    const raw = store.getItem(CLOUD_SESSION_KEY);
    if (!raw) return null;
    let session = JSON.parse(raw);
    if (!session || !session.userId || !session.accessToken) return null;
    if (session.mode !== detectedBackend) return null;

    if (session.mode === 'netlify') {
      const verified = await cloudRefreshSession(session);
      if (!verified) {
        store.removeItem(CLOUD_SESSION_KEY);
        return null;
      }
      session = verified;
    } else {
      session = await ensureFreshCloudSession(session);
      if (!session) {
        store.removeItem(CLOUD_SESSION_KEY);
        return null;
      }
      session.isAdmin = await cloudCheckIsAdmin(session);
      saveCloudSession(session, store);
    }
    const state = await cloudLoadMemberState(session);
    return { session, state };
  } catch {
    try { store.removeItem(CLOUD_SESSION_KEY); } catch { /* ignore */ }
    return null;
  }
}

async function cloudSignOut(session) {
  try {
    if (session?.mode === 'supabase' && session?.accessToken) {
      await sbRequest('/auth/v1/logout', { method: 'POST', accessToken: session.accessToken });
    }
  } catch {
    // ignore
  }
  clearCloudSession();
}

async function cloudUpdatePassword(session, { currentPassword, newPassword }) {
  if (typeof newPassword !== 'string' || newPassword.length < 6) {
    return { ok: false, reason: 'New password must be at least 6 characters.' };
  }
  try {
    if (session.mode === 'netlify') {
      await netlifyRequest('auth/password', {
        method: 'POST',
        accessToken: session.accessToken,
        body: { currentPassword, newPassword },
      });
      return { ok: true, session };
    }
    const active = await ensureFreshCloudSession(session);
    await sbRequest('/auth/v1/user', {
      method: 'PUT',
      accessToken: active.accessToken,
      body: { password: newPassword },
    });
    return { ok: true, session: active };
  } catch (err) {
    return { ok: false, reason: err.message || 'Could not update password.' };
  }
}

async function cloudCheckIsAdmin(session) {
  if (session.mode === 'netlify') return Boolean(session.isAdmin);
  try {
    const rows = await sbRequest(
      `/rest/v1/admin_users?user_id=eq.${encodeURIComponent(session.userId)}&select=user_id`,
      { accessToken: session.accessToken }
    );
    return Array.isArray(rows) && rows.length > 0;
  } catch {
    return false;
  }
}

async function cloudLoadMemberState(session) {
  if (session.mode === 'netlify') {
    const data = await netlifyRequest('state', { accessToken: session.accessToken });
    return data?.state || null;
  }
  const active = await ensureFreshCloudSession(session);
  const rows = await sbRequest(
    `/rest/v1/member_private_data?user_id=eq.${encodeURIComponent(active.userId)}&select=app_state,updated_at`,
    { accessToken: active.accessToken }
  );
  if (Array.isArray(rows) && rows[0] && rows[0].app_state) {
    return rows[0].app_state;
  }
  return null;
}

async function cloudSaveMemberStateAndSummary(session, stateObj) {
  const summary = buildNonPersonalProgressSummary(session.userId, stateObj);

  if (session.mode === 'netlify') {
    await netlifyRequest('state', {
      method: 'PUT',
      accessToken: session.accessToken,
      body: { state: stateObj, summary },
    });
    return session;
  }

  const active = await ensureFreshCloudSession(session);
  const nowIso = new Date().toISOString();
  await sbRequest('/rest/v1/member_private_data?on_conflict=user_id', {
    method: 'POST',
    accessToken: active.accessToken,
    extraHeaders: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: { user_id: active.userId, app_state: stateObj, updated_at: nowIso },
  });
  await sbRequest('/rest/v1/member_progress_summary?on_conflict=user_id', {
    method: 'POST',
    accessToken: active.accessToken,
    extraHeaders: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: summary,
  });
  return active;
}

async function cloudDeleteMemberData(session, { password } = {}) {
  if (session.mode === 'netlify') {
    await netlifyRequest('account', {
      method: 'DELETE',
      accessToken: session.accessToken,
      body: { password },
    });
    return { ok: true };
  }
  const active = await ensureFreshCloudSession(session);
  await sbRequest(`/rest/v1/member_private_data?user_id=eq.${encodeURIComponent(active.userId)}`, {
    method: 'DELETE',
    accessToken: active.accessToken,
  });
  await sbRequest(`/rest/v1/member_progress_summary?user_id=eq.${encodeURIComponent(active.userId)}`, {
    method: 'DELETE',
    accessToken: active.accessToken,
  });
  return { ok: true };
}

async function cloudFetchAdminProgressReport(session) {
  if (session.mode === 'netlify') {
    const data = await netlifyRequest('admin/report', { accessToken: session.accessToken });
    return Array.isArray(data?.rows) ? data.rows : [];
  }
  const active = await ensureFreshCloudSession(session);
  const rows = await sbRequest(
    '/rest/v1/member_progress_summary?select=user_id,member_label,current_streak,weekly_completion_pct,completed_days_this_week,active_days_this_week,groups_trained_this_week,total_workouts,last_workout_date,recent_activity_dates,updated_at&order=updated_at.desc',
    { accessToken: active.accessToken }
  );
  return Array.isArray(rows) ? rows : [];
}


  // ===== src/app.js =====
// SplitGrid Production Web PWA Controller (v8 — Mobile-First PWA Layout, Bottom Tab Nav, Bottom Sheets, All-in-Netlify Sync & Privacy-Safe Admin Report)







const EX_BY_ID = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));
const EQUIP_BY_ID = Object.fromEntries(EQUIPMENT.map((e) => [e.id, e]));

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getTodayMonIndex() {
  const jsDay = new Date().getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

function getInitials(name, fallback = 'U') {
  const clean = String(name || '').trim();
  if (!clean) return fallback;
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

const ui = {
  cloudMode: isCloudEnabled(),
  authReady: false,
  session: null, // Local: { mode:'local', userId, username, cryptoKey, isAdmin:false } | Cloud: { mode:'cloud', userId, email, username, accessToken, refreshToken, expiresAt, isAdmin }
  state: null,   // Strictly scoped to ui.session.userId
  authMode: isCloudEnabled() ? 'login' : (getRegisteredUserCount() > 0 ? 'login' : 'register'),
  authBusy: false,
  authError: '',
  authInfo: '',
  syncStatus: '', // '', 'saving', 'saved', 'error'
  // Admin Progress Report state (STRICTLY non-personal summary rows)
  adminReportRows: [],
  adminLoading: false,
  adminError: '',
  adminFilter: 'all', // 'all' | 'on_track' | 'at_risk' | 'inactive'
  adminSort: 'streak', // 'streak' | 'weekly' | 'last_active' | 'name'
  adminSearch: '',
  // Active workspace state
  activeTab: 'workout', // 'plan' | 'workout' | 'habits' | 'profile' | 'admin'
  selectedDayIndex: getTodayMonIndex(),
  selectedMapGroup: null,
  showCustomizer: false,
  showTodaySelector: typeof window !== 'undefined' ? window.innerWidth > 768 : true,
  modalExercise: null,
  pickerModal: null,
  showSettings: false,
  legalTab: 'privacy',
  confirmResetPlan: false,
  calMonth: new Date().getMonth(),
  calYear: new Date().getFullYear(),
  selectedCalIso: getIsoDate(new Date()),
  toastMsg: '',
  toastTimer: null,
  deferredInstallPrompt: null,
  restTimer: { totalSec: 60, remainingSec: 60, running: false, intervalId: null },
  inactivityTimerId: null,
  saveChain: Promise.resolve(),
};

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => { if (reg && reg.update) reg.update(); }).catch(() => {});
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  ui.deferredInstallPrompt = e;
  render();
});

if (window.location.hash === '#plan') ui.activeTab = 'plan';
if (window.location.hash === '#habits') ui.activeTab = 'habits';
if (window.location.hash === '#workout') ui.activeTab = 'workout';
if (window.location.hash === '#profile') ui.activeTab = 'profile';
if (window.location.hash === '#admin') ui.activeTab = 'admin';

function showToast(msg) {
  ui.toastMsg = msg;
  clearTimeout(ui.toastTimer);
  render();
  ui.toastTimer = setTimeout(() => {
    ui.toastMsg = '';
    render();
  }, 3400);
}

/**
 * Serialized persistence:
 * - Cloud Mode: saves full private state to member_private_data + non-personal habit summary to member_progress_summary.
 * - Local Mode: encrypts state into the user's AES-256-GCM local vault.
 */
function persist() {
  if (!ui.session || !ui.state) return;
  const snapshot = JSON.parse(JSON.stringify(ui.state));

  if (ui.session.mode === 'netlify' || ui.session.mode === 'supabase') {
    const activeSession = ui.session;
    ui.syncStatus = 'saving';
    ui.saveChain = ui.saveChain
      .then(async () => {
        const refreshed = await cloudSaveMemberStateAndSummary(activeSession, snapshot);
        if (ui.session && ui.session.userId === refreshed.userId) {
          ui.session = refreshed;
          ui.syncStatus = 'saved';
        }
      })
      .catch(() => {
        ui.syncStatus = 'error';
      });
    return;
  }

  const { userId, cryptoKey } = ui.session;
  ui.saveChain = ui.saveChain
    .then(() => saveUserVault(userId, snapshot, cryptoKey))
    .catch(() => {});
}

function resetInactivityTimer() {
  clearTimeout(ui.inactivityTimerId);
  if (!ui.session || !ui.state) return;
  const mins = Number(ui.state.profile?.autoLockMinutes ?? 30);
  if (!mins || mins <= 0) return;
  ui.inactivityTimerId = setTimeout(() => {
    logoutUserSession('Session automatically locked after inactivity.');
  }, mins * 60 * 1000);
}

async function loadAdminReport(silent = false) {
  if (!ui.session || ui.session.mode === 'local' || !ui.session.isAdmin) return;
  ui.adminLoading = true;
  ui.adminError = '';
  if (!silent) render();
  try {
    ui.adminReportRows = await cloudFetchAdminProgressReport(ui.session);
    ui.adminLoading = false;
    render();
  } catch (err) {
    ui.adminLoading = false;
    ui.adminError = err && err.message ? err.message : 'Unable to fetch member progress report.';
    render();
  }
}

function activateSession(session, rawState) {
  const sanitized = migrateAndSanitizeState(rawState || createDefaultState());
  sanitized.profile.userId = session.userId;
  sanitized.profile.username = session.username;
  if (!sanitized.profile.displayName) {
    sanitized.profile.displayName = session.username.split('@')[0];
  }
  ui.session = session;
  ui.state = sanitized;
  ui.authError = '';
  ui.authInfo = '';
  ui.authBusy = false;
  ui.modalExercise = null;
  ui.pickerModal = null;
  ui.showSettings = false;
  ui.selectedMapGroup = null;
  if (ui.activeTab === 'admin' && !session.isAdmin) ui.activeTab = 'workout';
  document.documentElement.setAttribute('data-theme', ui.state.theme || 'dark');
  if (session.mode === 'netlify' || session.mode === 'supabase') {
    saveCloudSession(session);
  } else {
    persistTabSession(session);
  }
  resetInactivityTimer();
}

async function logoutUserSession(message = 'Signed out. Your private profile is locked.') {
  clearInterval(ui.restTimer.intervalId);
  clearTimeout(ui.inactivityTimerId);
  const prevSession = ui.session;
  ui.restTimer.running = false;
  ui.restTimer.intervalId = null;
  ui.session = null;
  ui.state = null;
  ui.adminReportRows = [];
  ui.adminError = '';
  ui.modalExercise = null;
  ui.pickerModal = null;
  ui.showSettings = false;
  ui.selectedMapGroup = null;
  ui.confirmResetPlan = false;
  ui.authMode = ui.cloudMode ? 'login' : (getRegisteredUserCount() > 0 ? 'login' : 'register');
  ui.authError = '';
  ui.authInfo = '';
  ui.syncStatus = '';
  if (prevSession && (prevSession.mode === 'netlify' || prevSession.mode === 'supabase')) {
    await cloudSignOut(prevSession);
  } else {
    clearTabSession();
    clearCloudSession();
  }
  document.documentElement.setAttribute('data-theme', 'dark');
  showToast(message);
}

function ensureDayPlan(dayIndex, forceRegen = false) {
  if (!ui.state) return [];
  const day = ui.state.schedule[dayIndex];
  const sections = getDayActiveSections(day);
  if (!day || sections.length === 0) {
    ui.state.dayPlans[dayIndex] = [];
    return [];
  }
  const equipSet = new Set(['bodyweight', ...ui.state.equipment]);
  const existingIds = ui.state.dayPlans[dayIndex];
  const hasCustomCount = Boolean(ui.state.customDayCounts?.[dayIndex]);

  const strengthCount = day.groups.length;
  const expectedStrength = strengthCount === 2
    ? (ui.state.balancedLength ? 6 : 8)
    : strengthCount === 1
      ? (ui.state.dailyExerciseCount === 5 ? 5 : 6)
      : 0;
  const expectedCardio = day.cardio ? (strengthCount === 0 ? 4 : 3) : 0;
  const expectedTotal = expectedStrength + expectedCardio;

  if (!forceRegen && Array.isArray(existingIds) && existingIds.length > 0) {
    const valid = existingIds
      .map((id) => EX_BY_ID[id])
      .filter((ex) => ex && sections.includes(ex.group) && (hasCustomCount || equipSet.has(ex.equipment)));
    const uniqueCount = new Set(valid.map((e) => e.id)).size;
    const everySectionHasOne = sections.every((sec) => valid.some((e) => e.group === sec));
    if (
      valid.length === existingIds.length &&
      uniqueCount === valid.length &&
      everySectionHasOne &&
      (hasCustomCount || valid.length === expectedTotal)
    ) {
      return valid;
    }
  }

  const generated = generateDayExercises(day.groups, ui.state.equipment, {
    postureSafeMode: ui.state.postureSafeMode,
    balancedLength: ui.state.balancedLength,
    dailyExerciseCount: ui.state.dailyExerciseCount,
    includeCardio: day.cardio,
  });
  ui.state.dayPlans[dayIndex] = generated.map((e) => e.id);
  ui.state.customDayCounts[dayIndex] = false;
  ui.state.swapHistory[dayIndex] = [];
  persist();
  return generated;
}

function rebuildAllDayPlans() {
  if (!ui.state) return;
  for (let i = 0; i < 7; i++) {
    ui.state.customDayCounts[i] = false;
    ensureDayPlan(i, true);
  }
}

function getIsoForDayIndex(dayIndex) {
  const week = getWeekDates(new Date());
  return week[dayIndex]?.iso || getIsoDate(new Date());
}

function getOrCreateLog(iso) {
  if (!ui.state.logs[iso]) {
    ui.state.logs[iso] = { completed: false, checkedIds: [], completedGroups: [], completedFinishers: [] };
  }
  return ui.state.logs[iso];
}

function syncDayCompletionFromChecks(dayIndex, iso) {
  const day = ui.state.schedule[dayIndex];
  const sections = getDayActiveSections(day);
  const log = getOrCreateLog(iso);
  const exercises = ensureDayPlan(dayIndex);
  const checkedSet = new Set(log.checkedIds || []);
  const completedSections = [];

  for (const sec of sections) {
    const secEx = exercises.filter((e) => e.group === sec);
    if (secEx.length > 0 && secEx.every((e) => checkedSet.has(e.id))) {
      completedSections.push(sec);
    }
  }
  log.completedGroups = completedSections.filter((s) => Boolean(MUSCLE_GROUPS[s]));
  log.completed = sections.length > 0 && completedSections.length === sections.length;
  persist();
}

function playBeep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(784, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
    if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
  } catch {
    // ignore
  }
}

function setRestTimer(seconds, autoStart = false) {
  clearInterval(ui.restTimer.intervalId);
  ui.restTimer.totalSec = seconds;
  ui.restTimer.remainingSec = seconds;
  ui.restTimer.running = false;
  ui.restTimer.intervalId = null;
  if (autoStart) toggleRestTimer();
  else render();
}

function toggleRestTimer() {
  if (ui.restTimer.running) {
    clearInterval(ui.restTimer.intervalId);
    ui.restTimer.running = false;
    ui.restTimer.intervalId = null;
    render();
    return;
  }
  if (ui.restTimer.remainingSec <= 0) {
    ui.restTimer.remainingSec = ui.restTimer.totalSec;
  }
  ui.restTimer.running = true;
  ui.restTimer.intervalId = setInterval(() => {
    ui.restTimer.remainingSec--;
    if (ui.restTimer.remainingSec <= 0) {
      clearInterval(ui.restTimer.intervalId);
      ui.restTimer.remainingSec = 0;
      ui.restTimer.running = false;
      ui.restTimer.intervalId = null;
      playBeep();
      showToast('Rest complete — ready for your next set!');
    } else {
      const clock = document.getElementById('rest-clock');
      if (clock) clock.textContent = formatClock(ui.restTimer.remainingSec);
    }
  }, 1000);
  render();
}

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDayTitle(day) {
  if (!day) return 'Rest';
  const parts = (day.groups || []).map((g) => MUSCLE_GROUPS[g]?.label || g);
  if (day.cardio) parts.push('Cardio');
  if (parts.length === 0) return day.missed ? 'Missed / Rest Day' : 'Rest & Active Recovery';
  return parts.join(' + ');
}

function formatDayPillSub(day) {
  if (!day) return 'Rest';
  const parts = (day.groups || []).map((g) => (MUSCLE_GROUPS[g]?.label || g).slice(0, 4));
  if (day.cardio) parts.push('Card');
  if (parts.length === 0) return day.missed ? 'Miss' : 'Rest';
  return parts.join('+');
}

function performSwap(dayIndex, slotIndex) {
  const exercises = ensureDayPlan(dayIndex);
  const oldEx = exercises[slotIndex];
  const recent = ui.state.swapHistory[dayIndex] || [];
  const res = swapExercise(exercises, slotIndex, ui.state.equipment, {
    postureSafeMode: ui.state.postureSafeMode,
    recentlySwappedIds: recent,
  });
  if (!res.swapped) {
    showToast(res.reason || 'No more unique swaps available for current equipment.');
    return;
  }
  ui.state.dayPlans[dayIndex] = res.exercises.map((e) => e.id);
  ui.state.swapHistory[dayIndex] = [oldEx.id, ...recent].slice(0, 8);
  const iso = getIsoForDayIndex(dayIndex);
  const log = ui.state.logs[iso];
  if (log && Array.isArray(log.checkedIds)) {
    log.checkedIds = log.checkedIds.filter((id) => id !== oldEx.id);
    syncDayCompletionFromChecks(dayIndex, iso);
  }
  persist();
  if (ui.modalExercise && ui.modalExercise.dayIndex === dayIndex && ui.modalExercise.slotIndex === slotIndex) {
    ui.modalExercise = { dayIndex, slotIndex, exercise: res.replacedWith };
  }
  showToast(`Swapped to ${res.replacedWith.name} (0 repeats in today's set)`);
}

function renderAuthGate() {
  const cloud = ui.cloudMode;
  const legacyAvailable = !cloud && hasLegacyUnencryptedData();
  const hasCrypto = cloud || Boolean(window.crypto && window.crypto.subtle);
  const isRegister = ui.authMode === 'register';

  return `
    <div class="auth-shell">
      <div class="card">
        <div class="brand" style="justify-content:center;margin-bottom:8px;">
          <div class="brand-mark" aria-hidden="true">
            <span style="background:#a3e635"></span><span style="background:#38bdf8"></span><span style="background:#a3e635"></span>
            <span style="background:#38bdf8"></span><span style="background:#a3e635"></span><span style="background:#34d399"></span>
          </div>
          <div>
            <div class="brand-title">SplitGrid</div>
            <div class="brand-sub">${cloud ? 'Multi-Phone Cloud Sync · Protected Member Profiles' : 'Private, Login-Protected Fitness Profiles'}</div>
          </div>
        </div>

        <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px;">
          <span class="badge badge-lime">No Email ID or Phone Required</span>
          <span class="badge ${cloud ? 'badge-safe' : 'badge-sky'}">
            ${getActiveBackend() === 'netlify' ? 'All-in-Netlify Cloud Active' : (cloud ? 'Cloud Sync Active' : 'Local Device Vault Mode')}
          </span>
        </div>

        ${!hasCrypto ? `
          <div class="auth-error" style="margin-top:12px;">
            Secure encryption requires HTTPS (e.g. Netlify) or localhost. Please open SplitGrid over HTTPS to sign in.
          </div>
        ` : ''}

        <div class="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button class="auth-tab ${!isRegister ? 'is-active' : ''}" role="tab" aria-selected="${!isRegister}" data-action="set-auth-mode" data-mode="login">Sign In</button>
          <button class="auth-tab ${isRegister ? 'is-active' : ''}" role="tab" aria-selected="${isRegister}" data-action="set-auth-mode" data-mode="register">Create Profile</button>
        </div>

        ${ui.authError ? `<div class="auth-error" role="alert" style="margin-bottom:12px;">${escapeHtml(ui.authError)}</div>` : ''}
        ${ui.authInfo ? `<div class="auth-success" role="status" style="margin-bottom:12px;">${escapeHtml(ui.authInfo)}</div>` : ''}

        ${isRegister ? `
          <form id="auth-register-form" class="form-stack" autocomplete="on">
            <label class="field-label">
              Display Name
              <input class="text-input" type="text" name="displayName" placeholder="e.g. Alex" required maxlength="40" />
            </label>
            <label class="field-label">
              Username / Member ID (no email or phone needed)
              <input class="text-input" type="text" name="username" placeholder="e.g. alex_fit or member04" required minlength="3" maxlength="32" autocomplete="username" autocapitalize="none" spellcheck="false" />
            </label>
            <label class="field-label">
              Password (min 6 characters)
              <input class="text-input" type="password" name="password" placeholder="Choose a strong password" required minlength="6" autocomplete="new-password" />
            </label>
            <label class="field-label">
              Confirm Password
              <input class="text-input" type="password" name="confirmPassword" placeholder="Re-enter password" required minlength="6" autocomplete="new-password" />
            </label>
            ${legacyAvailable ? `
              <label style="display:flex;align-items:flex-start;gap:8px;font-size:0.84rem;color:var(--text-soft);cursor:pointer;">
                <input type="checkbox" name="claimLegacy" checked style="width:20px;height:20px;accent-color:var(--accent);margin-top:2px;" />
                <span>Import existing unencrypted workouts on this device into this private profile (and erase the old unencrypted copy).</span>
              </label>
            ` : ''}
            <button type="submit" class="btn btn-primary" ${ui.authBusy || !hasCrypto ? 'disabled' : ''}>
              ${ui.authBusy ? 'Creating Private Profile…' : 'Create Private Profile'}
            </button>
          </form>
        ` : `
          <form id="auth-login-form" class="form-stack" autocomplete="on">
            <label class="field-label">
              Username / Member ID
              <input class="text-input" type="text" name="username" placeholder="Enter your username" required minlength="3" maxlength="32" autocomplete="username" autocapitalize="none" spellcheck="false" />
            </label>
            <label class="field-label">
              Password
              <input class="text-input" type="password" name="password" placeholder="Enter your password" required autocomplete="current-password" />
            </label>
            <button type="submit" class="btn btn-primary" ${ui.authBusy || !hasCrypto ? 'disabled' : ''}>
              ${ui.authBusy ? 'Signing In…' : 'Sign In & Unlock My Workouts'}
            </button>
          </form>
        `}

        <div class="security-note">
          ${cloud
            ? `<strong>Zero Email / Zero Phone Privacy:</strong> Sign up with just a username and password — no email ID or phone number is ever collected. Personal metrics (weight, height, protein targets, posture notes, and exercise kg loads) are locked by Row Level Security to your login only. Admins see only non-personal workout completion and habit streaks.`
            : `<strong>Zero Email / Zero Phone Privacy (Local Mode):</strong> Sign up with just a username and password — each profile is encrypted separately with <strong>AES-256-GCM</strong>. Deploy this project to Netlify (via Git or logged-in Netlify upload) to activate the built-in <strong>Netlify Functions + Blobs</strong> multi-phone sync &amp; privacy-safe <strong>Admin Report</strong> with zero external database.`
          }
        </div>
      </div>
    </div>
  `;
}

function renderOnboarding() {
  const equipSet = new Set(ui.state.equipment);
  const displayName = ui.state.profile?.displayName || ui.session?.username || 'Athlete';
  return `
    <div class="card" style="max-width:920px;margin:20px auto;">
      <div class="section-head">
        <div class="brand">
          <div class="brand-mark">
            <span style="background:#a3e635"></span><span style="background:#38bdf8"></span><span style="background:#a3e635"></span>
            <span style="background:#38bdf8"></span><span style="background:#a3e635"></span><span style="background:#34d399"></span>
          </div>
          <div>
            <div class="brand-title">Welcome, ${escapeHtml(displayName)}</div>
            <div class="brand-sub">Private profile ready (@${escapeHtml(ui.session?.username || '')}) · Set up your gear &amp; split</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" data-action="toggle-theme">${ui.state.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</button>
          <button class="btn btn-sm btn-danger" data-action="logout">Log Out</button>
        </div>
      </div>

      <h2 class="section-title" style="margin-top:14px;">1. Select Your Available Equipment (${ui.state.equipment.length}/14)</h2>
      <div style="display:flex;gap:8px;margin:8px 0 12px;flex-wrap:wrap;">
        <button class="btn btn-sm btn-sky" data-action="equip-all">Select All 14 Gym Equipment</button>
        <button class="btn btn-sm" data-action="equip-bw">Bodyweight Only</button>
      </div>
      <div class="grid-equip">
        ${EQUIPMENT.map((eq) => {
          const on = equipSet.has(eq.id);
          return `<button class="equip-card ${on ? 'is-selected' : ''}" data-action="toggle-equip" data-id="${eq.id}" ${eq.locked ? 'aria-disabled="true"' : ''}>
            <div>
              <span class="equip-cat">${escapeHtml(eq.category)}</span>
              <span class="equip-name">${escapeHtml(eq.label)}</span>
            </div>
            <span class="badge ${on ? 'badge-lime' : ''}">${eq.locked ? 'Base' : (on ? 'On' : 'Off')}</span>
          </button>`;
        }).join('')}
      </div>

      <h2 class="section-title" style="margin-top:22px;">2. Choose Weekly Split (Change Any Day Anytime)</h2>
      <div class="grid-presets" style="margin-top:10px;">
        ${Object.values(SPLIT_PRESETS).map((p) => `
          <button class="preset-card ${ui.state.splitPresetId === p.id ? 'is-selected' : ''}" data-action="select-preset" data-id="${p.id}">
            <div style="font-weight:800;margin-bottom:4px;">${escapeHtml(p.label)}</div>
            <div class="muted">${escapeHtml(p.subtitle)}</div>
          </button>
        `).join('')}
      </div>

      <h2 class="section-title" style="margin-top:22px;">3. Fitness Level &amp; Training Preferences</h2>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
        ${Object.entries(LEVEL_CONFIG).map(([k, v]) => `
          <button class="btn ${ui.state.level === k ? 'btn-primary' : ''}" data-action="set-level" data-id="${k}">
            ${v.label} (${v.sets}×${v.reps})
          </button>
        `).join('')}
        <button class="btn ${ui.state.postureSafeMode ? 'btn-sky' : ''}" data-action="toggle-posture">
          Posture &amp; Spine-Safe Mode: ${ui.state.postureSafeMode ? 'ON' : 'OFF'}
        </button>
      </div>

      <div style="margin-top:22px;display:flex;justify-content:flex-end;">
        <button class="btn btn-primary" style="padding:0 24px;font-size:1rem;" data-action="finish-onboarding">
          Save &amp; Start My Plan &rarr;
        </button>
      </div>
    </div>
  `;
}

const NAV_ICONS = {
  plan: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  workout: '<path d="M2 12h4m12 0h4M6 8v8m12-8v8M9 12h6"/>',
  habits: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  profile: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  admin: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
};

function navIconSvg(type) {
  const inner = NAV_ICONS[type] || NAV_ICONS.admin;
  return `<svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

function renderTopbar() {
  const displayName = ui.state.profile?.displayName || ui.session?.username || 'User';
  const initials = getInitials(displayName);
  const isAdmin = Boolean(ui.session?.isAdmin);
  const syncBadge = (ui.session?.mode === 'netlify' || ui.session?.mode === 'supabase')
    ? (ui.syncStatus === 'saving'
        ? '<span class="badge badge-sky topbar-sync">Syncing…</span>'
        : ui.syncStatus === 'error'
          ? '<span class="badge badge-missed topbar-sync">Sync Error</span>'
          : '<span class="badge badge-safe topbar-sync">Synced</span>')
    : '';

  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">
          <span style="background:#a3e635"></span><span style="background:#38bdf8"></span><span style="background:#a3e635"></span>
          <span style="background:#38bdf8"></span><span style="background:#a3e635"></span><span style="background:#34d399"></span>
        </div>
        <div class="brand-text">
          <div class="brand-title">SplitGrid ${isAdmin ? '<span class="badge badge-amber" style="vertical-align:middle;margin-left:4px;">Admin</span>' : ''}</div>
          <div class="brand-sub">${ui.state.equipment.length}/14 gear · ${LEVEL_CONFIG[ui.state.level]?.label || 'Intermediate'}${ui.state.postureSafeMode ? ' · Posture-Safe' : ''}</div>
        </div>
      </div>
      <div class="topbar-actions">
        ${syncBadge}
        ${ui.deferredInstallPrompt ? `<button class="btn btn-sm btn-primary" data-action="install-pwa">Install</button>` : ''}
        <button class="user-chip hide-on-mobile" data-action="set-tab" data-tab="profile" title="Open your private profile">
          <span class="user-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
          <span>${escapeHtml(displayName)}</span>
        </button>
        <button class="btn btn-sm" data-action="toggle-theme" aria-label="Toggle color theme">${ui.state.theme === 'dark' ? 'Light' : 'Dark'}</button>
        <button class="btn btn-sm" data-action="open-settings">Gear</button>
        <button class="btn btn-sm btn-danger" data-action="logout">Log Out</button>
      </div>
    </header>
    <nav class="nav-tabs ${isAdmin ? 'has-5-tabs' : 'has-4-tabs'}" role="tablist" aria-label="Main navigation">
      <button class="nav-tab ${ui.activeTab === 'plan' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'plan'}" data-action="set-tab" data-tab="plan">
        ${navIconSvg('plan')}
        <span class="nav-label-full">Weekly Plan &amp; Map</span>
        <span class="nav-label-short">Plan</span>
      </button>
      <button class="nav-tab ${ui.activeTab === 'workout' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'workout'}" data-action="set-tab" data-tab="workout">
        ${navIconSvg('workout')}
        <span class="nav-label-full">Today's Workout</span>
        <span class="nav-label-short">Workout</span>
      </button>
      <button class="nav-tab ${ui.activeTab === 'habits' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'habits'}" data-action="set-tab" data-tab="habits">
        ${navIconSvg('habits')}
        <span class="nav-label-full">Habit Tracker</span>
        <span class="nav-label-short">Habits</span>
      </button>
      <button class="nav-tab ${ui.activeTab === 'profile' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'profile'}" data-action="set-tab" data-tab="profile">
        ${navIconSvg('profile')}
        <span class="nav-label-full">My Profile</span>
        <span class="nav-label-short">Profile</span>
      </button>
      ${isAdmin ? `<button class="nav-tab ${ui.activeTab === 'admin' ? 'is-active' : ''}" role="tab" aria-selected="${ui.activeTab === 'admin'}" data-action="set-tab" data-tab="admin">
        ${navIconSvg('admin')}
        <span class="nav-label-full">Admin Report</span>
        <span class="nav-label-short">Admin</span>
      </button>` : ''}
    </nav>
  `;
}

function renderAdminTab() {
  if (!ui.session || !ui.session.isAdmin) {
    return `<section class="card"><h2 class="section-title">Access Restricted</h2><p class="muted">Admin privileges are required to view member progress summaries.</p></section>`;
  }

  const now = new Date();
  const rows = Array.isArray(ui.adminReportRows) ? ui.adminReportRows : [];
  const enriched = rows.map((r) => ({
    row: r,
    status: classifyHabitStatus(r, now),
    strip14: buildLast14DaysActivity(r.recent_activity_dates, now),
  }));

  const totalMembers = enriched.length;
  const onTrackCount = enriched.filter((x) => x.status.code === 'on_track').length;
  const atRiskOrInactive = enriched.filter((x) => x.status.code === 'at_risk' || x.status.code === 'inactive').length;
  const avgWeeklyPct = totalMembers > 0
    ? Math.round(enriched.reduce((acc, x) => acc + Number(x.row.weekly_completion_pct || 0), 0) / totalMembers)
    : 0;

  const q = ui.adminSearch.trim().toLowerCase();
  const filtered = enriched
    .filter((item) => {
      if (ui.adminFilter !== 'all' && item.status.code !== ui.adminFilter) return false;
      if (q && !String(item.row.member_label || '').toLowerCase().includes(q)) return false;
      return true;
    })
    .sort((a, b) => {
      if (ui.adminSort === 'weekly') return (b.row.weekly_completion_pct || 0) - (a.row.weekly_completion_pct || 0);
      if (ui.adminSort === 'last_active') return String(b.row.last_workout_date || '').localeCompare(String(a.row.last_workout_date || ''));
      if (ui.adminSort === 'name') return String(a.row.member_label || '').localeCompare(String(b.row.member_label || ''));
      return (b.row.current_streak || 0) - (a.row.current_streak || 0);
    });

  return `
    <div class="privacy-shield">
      <strong>Privacy-Safe Admin View (Server-Enforced):</strong> This dashboard reads strictly from the non-personal progress summary store and displays <strong>only workout completion and habit continuation</strong> across individual member phones. Personal details (body weight, height, protein targets, exercise kg loads, and private posture notes — and zero email/phone) stay isolated in each member's private store and are never accessible here.
    </div>

    <div class="grid-kpi">
      <div class="kpi-card">
        <div class="kpi-val">${totalMembers}</div>
        <div class="kpi-label">Total Members Tracked</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--accent);">${onTrackCount}</div>
        <div class="kpi-label">On Track (Active Habit)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--amber);">${atRiskOrInactive}</div>
        <div class="kpi-label">At Risk / Inactive (3+ Days)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--sky);">${avgWeeklyPct}%</div>
        <div class="kpi-label">Avg Weekly Completion</div>
      </div>
    </div>

    <section class="card">
      <div class="section-head">
        <div>
          <h2 class="section-title">Member Workout &amp; Habit Continuation Report</h2>
          <div class="muted">14-day continuation strip shows oldest (left) to today (right)</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-sky" data-action="refresh-admin-report" ${ui.adminLoading ? 'disabled' : ''}>
            ${ui.adminLoading ? 'Refreshing…' : '&#8635; Refresh Report'}
          </button>
          <button class="btn btn-sm btn-primary" data-action="export-admin-csv" ${rows.length === 0 ? 'disabled' : ''}>
            Export All Members CSV
          </button>
        </div>
      </div>

      ${ui.adminError ? `<div class="auth-error" style="margin-bottom:12px;">${escapeHtml(ui.adminError)}</div>` : ''}

      <div class="admin-controls">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${[
            ['all', `All (${totalMembers})`],
            ['on_track', `On Track (${onTrackCount})`],
            ['at_risk', 'At Risk'],
            ['inactive', 'Inactive 7+d'],
          ].map(([code, label]) => `
            <button class="btn btn-sm ${ui.adminFilter === code ? 'btn-primary' : ''}" data-action="set-admin-filter" data-id="${code}">${label}</button>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input
            type="search"
            id="admin-search-input"
            class="select-sm"
            style="min-width:190px;"
            placeholder="Filter member name…"
            value="${escapeHtml(ui.adminSearch)}"
          />
          <select class="select-sm" data-action="set-admin-sort" aria-label="Sort member report">
            <option value="streak" ${ui.adminSort === 'streak' ? 'selected' : ''}>Sort: Highest Streak</option>
            <option value="weekly" ${ui.adminSort === 'weekly' ? 'selected' : ''}>Sort: Weekly %</option>
            <option value="last_active" ${ui.adminSort === 'last_active' ? 'selected' : ''}>Sort: Most Recent</option>
            <option value="name" ${ui.adminSort === 'name' ? 'selected' : ''}>Sort: Name (A–Z)</option>
          </select>
        </div>
      </div>

      ${ui.adminLoading && rows.length === 0 ? `
        <p class="muted" style="text-align:center;padding:28px 0;">Loading non-personal member progress summaries…</p>
      ` : filtered.length === 0 ? `
        <p class="muted" style="text-align:center;padding:28px 0;">No member workout records match this filter yet.</p>
      ` : `
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Habit Status</th>
                <th>Streak</th>
                <th>This Week</th>
                <th>Groups Trained</th>
                <th>Last 14 Days</th>
                <th>Total</th>
                <th>Last Workout</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(({ row, status, strip14 }) => {
                const groups = Array.isArray(row.groups_trained_this_week) ? row.groups_trained_this_week : [];
                const pct = Math.min(100, Math.max(0, Number(row.weekly_completion_pct || 0)));
                return `
                  <tr>
                    <td data-label="Member" class="admin-cell-member"><strong>${escapeHtml(row.member_label)}</strong></td>
                    <td data-label="Status"><span class="badge ${status.badgeClass}">${escapeHtml(status.label)}</span></td>
                    <td data-label="Streak"><strong>${Number(row.current_streak || 0)}</strong> <span class="muted">days</span></td>
                    <td data-label="This Week">
                      <div class="admin-week-cell">
                        <div><strong>${pct}%</strong> <span class="muted">(${Number(row.completed_days_this_week || 0)}/${Number(row.active_days_this_week || 0)})</span></div>
                        <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%"></div></div>
                      </div>
                    </td>
                    <td data-label="Groups">
                      <div class="admin-groups-cell">
                        <span class="badge ${groups.length === 6 ? 'badge-lime' : ''}">${groups.length}/6</span>
                        ${groups.map((g) => `<span class="badge badge-sky">${escapeHtml(MUSCLE_GROUPS[g]?.label || g)}</span>`).join('')}
                      </div>
                    </td>
                    <td data-label="Last 14 Days">
                      <div class="strip-14" title="Last 14 days activity (oldest to today)">
                        ${strip14.map((d) => `<span class="strip-dot ${d.done ? 'is-done' : ''}" title="${d.iso}: ${d.done ? 'Completed' : 'No log'}"></span>`).join('')}
                      </div>
                    </td>
                    <td data-label="Total"><strong>${Number(row.total_workouts || 0)}</strong></td>
                    <td data-label="Last Workout" class="muted" style="white-space:nowrap;">${escapeHtml(row.last_workout_date || 'Never')}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `}
    </section>
  `;
}

function renderProfileTab(stats) {
  const p = ui.state.profile || {};
  const displayName = p.displayName || ui.session.username;
  const initials = getInitials(displayName);
  const protein = computeProteinTargets(p.weightKg, p.goal);
  const joined = p.createdAt ? new Date(p.createdAt).toLocaleDateString() : 'Active';
  const isCloud = ui.session.mode === 'netlify' || ui.session.mode === 'supabase';
  const isNetlify = ui.session.mode === 'netlify';

  return `
    <div class="grid-2">
      <section class="card">
        <div class="profile-header">
          <div class="profile-avatar-lg" aria-hidden="true">${escapeHtml(initials)}</div>
          <div>
            <h2 class="section-title" style="font-size:1.25rem;">${escapeHtml(displayName)}</h2>
            <div class="muted">@${escapeHtml(ui.session.username)} · Member since ${escapeHtml(joined)}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
              <span class="badge badge-safe">${isNetlify ? 'Netlify Private Vault' : (isCloud ? 'Cloud Owner-Only Vault' : 'AES-256-GCM Local Vault')}</span>
              <span class="badge badge-lime">${stats.totalWorkouts} Workouts Logged</span>
            </div>
          </div>
        </div>

        <form id="profile-details-form" class="form-stack">
          <div class="field-row-2">
            <label class="field-label">
              Display Name (Private)
              <input class="text-input" type="text" name="displayName" value="${escapeHtml(displayName)}" required maxlength="40" />
            </label>
            <label class="field-label">
              Report Alias (Shown on Admin Habit Report)
              <input class="text-input" type="text" name="reportAlias" value="${escapeHtml(p.reportAlias || '')}" placeholder="Optional e.g. Member-04" maxlength="32" />
            </label>
          </div>

          <div class="field-row-2">
            <label class="field-label">
              Body Weight (kg · Private Only)
              <input class="text-input" type="number" name="weightKg" step="0.5" min="25" max="250" value="${escapeHtml(p.weightKg ?? '')}" placeholder="e.g. 70" />
            </label>
            <label class="field-label">
              Height (cm · Private Only)
              <input class="text-input" type="number" name="heightCm" step="1" min="100" max="240" value="${escapeHtml(p.heightCm ?? '')}" placeholder="e.g. 170" />
            </label>
          </div>

          <div class="field-row-2">
            <label class="field-label">
              Primary Fitness Goal (Private)
              <select class="text-input" name="goal">
                ${Object.entries(GOAL_CONFIG).map(([k, cfg]) => `
                  <option value="${k}" ${p.goal === k ? 'selected' : ''}>${escapeHtml(cfg.label)}</option>
                `).join('')}
              </select>
            </label>
            <label class="field-label">
              Auto-Lock Inactivity Timeout
              <select class="text-input" name="autoLockMinutes">
                ${[
                  [15, '15 minutes'],
                  [30, '30 minutes (Recommended)'],
                  [60, '60 minutes'],
                  [0, 'Off (Lock on tab close / logout)'],
                ].map(([val, label]) => `
                  <option value="${val}" ${Number(p.autoLockMinutes ?? 30) === val ? 'selected' : ''}>${label}</option>
                `).join('')}
              </select>
            </label>
          </div>

          <label class="field-label">
            Private Training / Posture Notes (never shared with admins)
            <textarea class="text-area" name="notes" placeholder="e.g. Keep right scapula depressed on presses; finish with 30s dead hang...">${escapeHtml(p.notes || '')}</textarea>
          </label>

          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">Save Private Profile</button>
          </div>
        </form>

        ${protein ? `
          <div class="protein-box">
            <div style="font-weight:800;font-size:0.94rem;">Your Daily Protein Target (${escapeHtml(String(p.weightKg))} kg · Private)</div>
            <div class="muted" style="margin-top:4px;">
              Goal: <strong>${escapeHtml(protein.goalLabel)}</strong><br/>
              Minimum Active Target: <strong>${protein.minG} g/day</strong> · Optimal Recovery Range: <strong>${protein.optLowG}–${protein.optHighG} g/day</strong>
            </div>
          </div>
        ` : ''}
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Account Security &amp; Access Control</h2>
            <div class="muted">Changes apply strictly to @${escapeHtml(ui.session.username)}</div>
          </div>
          <button class="btn btn-sm btn-danger" data-action="logout">Lock &amp; Log Out</button>
        </div>

        <form id="change-password-form" class="form-stack" style="padding-bottom:16px;border-bottom:1px solid var(--border);">
          <div style="font-weight:800;font-size:0.92rem;">Change Password</div>
          ${(!isCloud || isNetlify) ? `
            <label class="field-label">
              Current Password
              <input class="text-input" type="password" name="currentPassword" required autocomplete="current-password" />
            </label>
          ` : ''}
          <label class="field-label">
            New Password (min 6 characters)
            <input class="text-input" type="password" name="newPassword" required minlength="6" autocomplete="new-password" />
          </label>
          <label class="field-label">
            Confirm New Password
            <input class="text-input" type="password" name="confirmNewPassword" required minlength="6" autocomplete="new-password" />
          </label>
          <button type="submit" class="btn btn-sky">Update Password</button>
        </form>

        <div style="margin-top:16px;padding-bottom:16px;border-bottom:1px solid var(--border);">
          <div style="font-weight:800;font-size:0.92rem;margin-bottom:8px;">My Data Portability (Only Your Account)</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" data-action="export-json">Export My JSON Backup</button>
            <button class="btn btn-sm" data-action="export-csv">Export My Logs CSV</button>
            <label class="btn btn-sm" style="cursor:pointer;">
              Import Into My Account
              <input type="file" accept="application/json" id="import-json-input" style="display:none;" />
            </label>
          </div>
        </div>

        <form id="delete-account-form" class="form-stack" style="margin-top:16px;">
          <div style="font-weight:800;font-size:0.92rem;color:var(--danger);">${isCloud ? 'Erase My Cloud Profile & Progress Data' : 'Delete My Account & Encrypted Vault'}</div>
          <p class="muted" style="margin:0;">Permanently removes your profile and workout logs. Other members remain untouched.</p>
          ${(!isCloud || isNetlify) ? `
            <label class="field-label">
              Confirm with Your Password
              <input class="text-input" type="password" name="deletePassword" placeholder="Enter your password to permanently delete" required autocomplete="current-password" />
            </label>
          ` : `
            <label class="field-label">
              Type DELETE to confirm
              <input class="text-input" type="text" name="deleteConfirmText" placeholder="DELETE" required />
            </label>
          `}
          <button type="submit" class="btn btn-danger">${isCloud ? 'Erase My Cloud Data & Log Out' : 'Permanently Delete My Account'}</button>
        </form>
      </section>
    </div>
  `;
}

function renderPlanTab(stats) {
  const weekDates = getWeekDates(new Date());
  const todayIso = getIsoDate(new Date());
  const trainedSet = new Set(stats.trainedGroupsThisWeek);
  const unassigned = getUnassignedGroups(ui.state.schedule);
  const check = validateSchedule(ui.state.schedule);
  const hints = getSynergistHints(ui.state.schedule);

  const selectedDayForMap = ui.selectedMapGroup
    ? ui.state.schedule.find((d) => d.groups.includes(ui.selectedMapGroup))
    : null;

  return `
    <div class="grid-2">
      <section class="card">
        <div class="section-head">
          <div>
            <h2 class="section-title">7-Day Flexible Schedule</h2>
            <div class="muted">${check.valid ? '6 / 6 unique muscle groups · 0 weekly repeats' : `${6 - unassigned.length} / 6 assigned · ${unassigned.length} unassigned`}</div>
          </div>
          <button class="btn btn-sm ${ui.showCustomizer ? 'btn-sky' : ''}" data-action="toggle-customizer">
            ${ui.showCustomizer ? 'Hide Customizer' : 'Customize Split'}
          </button>
        </div>

        ${unassigned.length ? `
          <div class="hint-box" style="margin-top:0;margin-bottom:12px;">
            <strong>Unassigned this week:</strong> ${unassigned.map((g) => MUSCLE_GROUPS[g].label).join(', ')}.
            Open any day in <strong>Today's Workout</strong> (or use Customize Split) to place them.
          </div>
        ` : ''}

        ${ui.showCustomizer ? `
          <div style="padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border-strong);margin-bottom:14px;">
            <div style="font-weight:800;font-size:0.88rem;margin-bottom:8px;">Quick Presets</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
              ${Object.values(SPLIT_PRESETS).map((p) => `
                <button class="btn btn-sm ${ui.state.splitPresetId === p.id ? 'btn-primary' : ''}" data-action="apply-preset" data-id="${p.id}">
                  ${escapeHtml(p.label)}
                </button>
              `).join('')}
            </div>
            <div style="font-weight:800;font-size:0.88rem;margin-bottom:6px;">Pair or Reassign Any Muscle Group (Max 2 Strength/Day)</div>
            <div class="customizer-grid">
              ${ALL_GROUPS.map((g) => {
                const assigned = ui.state.schedule.find((d) => d.groups.includes(g))?.dayIndex ?? -1;
                return `<div class="cust-row">
                  <span style="font-weight:700;">${MUSCLE_GROUPS[g].label}</span>
                  <select class="select-sm" data-action="move-group" data-group="${g}" aria-label="Assign day for ${MUSCLE_GROUPS[g].label}">
                    ${assigned === -1 ? `<option value="-1" selected>Unassigned</option>` : ''}
                    ${DAY_NAMES.map((dn, idx) => {
                      const dGroups = ui.state.schedule[idx].groups;
                      const full = dGroups.length >= 2 && !dGroups.includes(g);
                      const tag = dGroups.length ? ` (${dGroups.map((x) => MUSCLE_GROUPS[x].label).join(' + ')})` : (ui.state.schedule[idx].cardio ? ' (Cardio)' : ' (Rest)');
                      return `<option value="${idx}" ${idx === assigned ? 'selected' : ''} ${full ? 'disabled' : ''}>${dn}${tag}</option>`;
                    }).join('')}
                  </select>
                </div>`;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <div class="week-list">
          ${ui.state.schedule.map((day, idx) => {
            const wd = weekDates[idx];
            const log = ui.state.logs[wd.iso];
            const isToday = wd.iso === todayIso;
            const isDone = Boolean(log && log.completed);
            const isDouble = day.groups.length === 2;
            const hasAny = day.groups.length > 0 || day.cardio;
            return `<div class="day-row ${isToday ? 'is-today' : ''} ${isDone ? 'is-done' : ''} ${day.missed ? 'is-missed' : ''}">
              <span class="day-name">${DAY_NAMES[idx]}</span>
              <div class="day-groups">
                ${!hasAny
                  ? `<span class="badge ${day.missed ? 'badge-missed' : ''}">${day.missed ? 'Missed / Rescheduled' : 'Rest / Recovery'}</span>`
                  : `${day.groups.map((g) => `<span class="badge ${trainedSet.has(g) ? 'badge-lime' : 'badge-sky'}">${MUSCLE_GROUPS[g].label}</span>`).join('')}
                     ${day.cardio ? `<span class="badge badge-amber">Cardio</span>` : ''}`
                }
                ${isDouble ? `<span class="badge badge-amber">Double Muscle</span>` : ''}
                ${isToday ? `<span class="badge">Today</span>` : ''}
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                ${isDouble && ui.showCustomizer ? `<button class="btn btn-sm" data-action="split-day" data-day="${idx}">Split</button>` : ''}
                ${ui.showCustomizer ? `<button class="btn btn-sm ${day.cardio ? 'btn-sky' : ''}" data-action="toggle-day-focus" data-day="${idx}" data-group="cardio">+Cardio</button>` : ''}
                ${idx < 6 && ui.showCustomizer ? `<button class="btn btn-sm" data-action="swap-days" data-day-a="${idx}" data-day-b="${idx + 1}" title="Swap with ${DAY_NAMES[idx + 1]}">&#8645;</button>` : ''}
                <button class="btn btn-sm ${isToday ? 'btn-primary' : ''}" data-action="open-day" data-day="${idx}">
                  ${hasAny ? (isDone ? 'Done ✓' : 'Open') : 'Edit'}
                </button>
              </div>
            </div>`;
          }).join('')}
        </div>

        ${hints.length ? `
          <div class="hint-box">
            <strong>Synergist Recovery Hint:</strong> ${escapeHtml(hints[0].message)}
          </div>
        ` : ''}
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Interactive Muscle Coverage Map</h2>
            <div class="muted">Tap any muscle region to inspect &amp; jump to its workout day</div>
          </div>
          <span class="badge badge-lime">${stats.trainedGroupsThisWeek.length} / 6 Trained</span>
        </div>

        ${renderAnatomyMap({
          mode: 'weekly',
          trainedGroups: trainedSet,
          selectedGroup: ui.selectedMapGroup,
          interactive: true,
        })}

        <div class="map-legend">
          <span><i class="legend-dot" style="background:#a3e635"></i>Trained This Week</span>
          <span><i class="legend-dot" style="background:#38bdf8"></i>Scheduled This Week</span>
        </div>

        ${ui.selectedMapGroup && selectedDayForMap ? `
          <div style="margin-top:14px;padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div>
              <div style="font-weight:800;">${MUSCLE_GROUPS[ui.selectedMapGroup].label} · ${DAY_NAMES[selectedDayForMap.dayIndex]}</div>
              <div class="muted">
                ${escapeHtml(formatDayTitle(selectedDayForMap))} ·
                ${trainedSet.has(ui.selectedMapGroup) ? 'Trained ✓' : 'Scheduled'}
              </div>
            </div>
            <button class="btn btn-sm btn-primary" data-action="open-day" data-day="${selectedDayForMap.dayIndex}">
              Go to ${DAY_NAMES[selectedDayForMap.dayIndex]} Workout &rarr;
            </button>
          </div>
        ` : ''}

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px;">
          ${ALL_GROUPS.map((g) => `
            <button class="badge ${trainedSet.has(g) ? 'badge-lime' : ''}" style="cursor:pointer;padding:6px 10px;" data-action="select-map-group" data-group="${g}">
              ${MUSCLE_GROUPS[g].label} ${trainedSet.has(g) ? '✓' : '·'}
            </button>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderTodaySelectorPanel(dayIndex, stats) {
  const day = ui.state.schedule[dayIndex];
  const trainedSet = new Set(stats.trainedGroupsThisWeek);
  const unassigned = new Set(getUnassignedGroups(ui.state.schedule));
  const nextDayName = DAY_NAMES[(dayIndex + 1) % 7];
  const hasAny = day.groups.length > 0 || day.cardio;

  return `
    <section class="focus-panel">
      <div class="section-head" style="margin-bottom:${ui.showTodaySelector ? '8px' : '0'};">
        <div>
          <h2 class="section-title" style="font-size:0.98rem;">Choose Workout for ${DAY_NAMES[dayIndex]}</h2>
          <div class="muted">Tap 1 or 2 muscle groups (+ optional Cardio), or mark missed to double up ${nextDayName}</div>
        </div>
        <button class="btn btn-sm" data-action="toggle-today-selector">
          ${ui.showTodaySelector ? 'Hide Selector' : 'Change Today’s Workout'}
        </button>
      </div>

      ${ui.showTodaySelector ? `
        <div class="focus-chips" role="group" aria-label="Select muscle groups for ${DAY_NAMES[dayIndex]}">
          ${ALL_GROUPS.map((g) => {
            const isOnToday = day.groups.includes(g);
            const assignedDay = ui.state.schedule.find((d) => d.groups.includes(g));
            const isTrained = trainedSet.has(g);
            const isUnassigned = unassigned.has(g);
            let sub = '';
            if (isOnToday) sub = '✓';
            else if (isTrained) sub = 'Done';
            else if (isUnassigned) sub = 'Unassigned';
            else if (assignedDay) sub = DAY_NAMES[assignedDay.dayIndex];
            return `<button class="focus-chip ${isOnToday ? 'is-on' : ''} ${isUnassigned ? 'is-unassigned' : ''}" data-action="toggle-day-focus" data-day="${dayIndex}" data-group="${g}">
              <span>${MUSCLE_GROUPS[g].label}</span>
              ${sub ? `<span class="focus-chip-sub">(${sub})</span>` : ''}
            </button>`;
          }).join('')}

          <button class="focus-chip is-cardio ${day.cardio ? 'is-on' : ''}" data-action="toggle-day-focus" data-day="${dayIndex}" data-group="cardio">
            <span>+ Cardio</span>
            ${day.cardio ? `<span class="focus-chip-sub">(On)</span>` : ''}
          </button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          ${hasAny ? `
            <button class="btn btn-sm btn-sky" data-action="skip-double-next" data-day="${dayIndex}">
              Couldn't Attend ${DAY_NAMES[dayIndex]} &rarr; Double Up ${nextDayName}
            </button>
            <button class="btn btn-sm" data-action="mark-day-rest" data-day="${dayIndex}">
              Make ${DAY_NAMES[dayIndex]} Rest Day
            </button>
          ` : `
            <span class="muted">${DAY_NAMES[dayIndex]} is currently ${day.missed ? 'marked Missed / Rest' : 'a Rest Day'}. Tap any muscle chip or +Cardio above to train today.</span>
          `}
        </div>

        ${unassigned.size > 0 ? `
          <div class="hint-box" style="margin-top:10px;">
            <strong>Unassigned this week:</strong> ${Array.from(unassigned).map((g) => MUSCLE_GROUPS[g].label).join(', ')} — tap any highlighted chip above to add it to ${DAY_NAMES[dayIndex]}.
          </div>
        ` : ''}
      ` : ''}
    </section>
  `;
}

function renderWorkoutTab(stats) {
  const dayIndex = ui.selectedDayIndex;
  const day = ui.state.schedule[dayIndex];
  const sections = getDayActiveSections(day);
  const weekDates = getWeekDates(new Date());
  const iso = weekDates[dayIndex].iso;
  const log = ui.state.logs[iso] || { completed: false, checkedIds: [], completedGroups: [], completedFinishers: [] };
  const checkedSet = new Set(log.checkedIds || []);
  const finChecked = new Set(log.completedFinishers || []);

  const exercises = ensureDayPlan(dayIndex);
  const finishers = getDayFinishers(ui.state.equipment, ui.state.postureSafeMode);
  const isDoubleStrength = day.groups.length === 2;
  const rx = getPrescription(ui.state.level, isDoubleStrength, ui.state.balancedLength);
  const estMin = sections.length ? estimateSessionMinutes(exercises.length, rx.sets, rx.restSec, day.cardio ? 1 : finishers.length) : 15;

  return `
    <div class="day-strip" role="tablist" aria-label="Select weekday">
      ${ui.state.schedule.map((d, idx) => {
        const dIso = weekDates[idx].iso;
        const done = Boolean(ui.state.logs[dIso]?.completed);
        return `<button class="day-pill ${idx === dayIndex ? 'is-active' : ''} ${done ? 'is-done' : ''} ${d.missed ? 'is-missed' : ''}" data-action="open-day" data-day="${idx}">
          <span class="day-pill-name">${DAY_NAMES[idx]} ${done ? '✓' : ''}</span>
          <span class="day-pill-sub">${escapeHtml(formatDayPillSub(d))}</span>
        </button>`;
      }).join('')}
    </div>

    ${renderTodaySelectorPanel(dayIndex, stats)}

    <div class="timer-bar">
      <div class="timer-top">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="muted" style="font-weight:700;font-size:0.78rem;letter-spacing:0.04em;">REST</span>
          <span id="rest-clock" class="timer-clock">${formatClock(ui.restTimer.remainingSec)}</span>
        </div>
        <div class="timer-controls">
          <button class="btn btn-sm btn-primary" data-action="toggle-timer">${ui.restTimer.running ? 'Pause' : 'Start'}</button>
          <button class="btn btn-sm" data-action="reset-timer">Reset</button>
        </div>
      </div>
      <div class="timer-presets" role="group" aria-label="Rest timer presets">
        ${[30, 45, 60, 90, 120].map((s) => `
          <button class="btn btn-sm ${ui.restTimer.totalSec === s ? 'btn-sky' : ''}" data-action="set-timer" data-sec="${s}">${s}s</button>
        `).join('')}
      </div>
    </div>

    <section class="card">
      <div class="section-head">
        <div>
          <h2 class="section-title">
            ${DAY_NAMES[dayIndex]} · ${escapeHtml(formatDayTitle(day))}
          </h2>
          <div class="muted">
            ${sections.length
              ? `${exercises.length} exercises selected · ~${estMin} min · ${rx.sets} sets × ${rx.reps} reps · ${rx.restSec}s rest`
              : (day.missed
                  ? 'Marked as Missed / Rescheduled — your muscle groups were moved so your week stays complete.'
                  : 'Scheduled Rest Day — preserves your Habit Streak while letting joints and spine recover.')}
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${day.groups.length === 1 ? `
            <button class="btn btn-sm" data-action="toggle-daily-count">
              Default: ${ui.state.dailyExerciseCount} (Switch to ${ui.state.dailyExerciseCount === 6 ? 5 : 6})
            </button>
          ` : ''}
          ${isDoubleStrength ? `
            <button class="btn btn-sm ${ui.state.balancedLength ? 'btn-sky' : ''}" data-action="toggle-balanced">
              Balanced Length: ${ui.state.balancedLength ? 'ON' : 'OFF'}
            </button>
          ` : ''}
          ${sections.length ? `
            <button class="btn btn-sm ${log.completed ? 'btn-primary' : ''}" data-action="toggle-day-complete" data-day="${dayIndex}">
              ${log.completed ? 'Day Completed ✓' : 'Mark Day Complete'}
            </button>
          ` : ''}
        </div>
      </div>

      ${sections.length === 0 ? `
        <div style="padding:16px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);">
          <p style="margin:0 0 8px;font-weight:700;">${day.missed ? 'Missed Day Handled Cleanly' : 'Active Recovery Suggestions'}</p>
          <p class="muted" style="margin:0;">${day.missed
            ? 'Your missed workout has been shifted so you can double up on your next gym day without losing weekly muscle coverage or breaking your streak.'
            : '10–15 min easy walk or indoor spin, gentle doorway chest stretch, half-kneeling hip-flexor stretch, and a 25-second Dead Hang for spinal decompression.'}</p>
        </div>
      ` : `
        ${sections.map((groupId, sIdx) => {
          const groupMeta = ALL_WORKOUT_GROUPS[groupId];
          const groupEx = exercises
            .map((ex, slotIndex) => ({ ex, slotIndex }))
            .filter((item) => item.ex.group === groupId);
          const doneCount = groupEx.filter((item) => checkedSet.has(item.ex.id)).length;
          const pct = groupEx.length ? Math.round((doneCount / groupEx.length) * 100) : 0;
          const isCardioSec = groupId === 'cardio';

          return `
            <div style="margin-top:${sIdx > 0 ? '22px' : '6px'};">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <div style="font-weight:800;font-size:0.96rem;">
                  ${sections.length > 1 ? `Part ${sIdx + 1} · ` : ''}${escapeHtml(groupMeta?.label || groupId)}
                  <span class="muted">(${doneCount}/${groupEx.length} done)</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <button class="btn btn-sm" data-action="open-add-picker" data-day="${dayIndex}" data-group="${groupId}">+ Add Exercise</button>
                  <span class="badge ${pct === 100 ? 'badge-lime' : ''}">${pct === 100 ? 'Done ✓' : `${pct}%`}</span>
                </div>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <div class="ex-list">
                ${groupEx.map(({ ex, slotIndex }) => {
                  const checked = checkedSet.has(ex.id);
                  const savedWt = ui.state.weightHistory[ex.id]?.weightKg ?? ex.defaultWeightKg;
                  const savedReps = ui.state.weightHistory[ex.id]?.reps ?? (ex.defaultReps || rx.reps);
                  return `
                    <article class="ex-card ${checked ? 'is-checked' : ''}">
                      <label class="ex-check-wrap" aria-label="Mark ${escapeHtml(ex.name)} complete">
                        <input type="checkbox" class="ex-check" ${checked ? 'checked' : ''} data-action="toggle-ex" data-day="${dayIndex}" data-ex="${ex.id}" />
                      </label>
                      <button class="diagram-thumb" data-action="open-modal" data-day="${dayIndex}" data-slot="${slotIndex}" aria-label="Open Form Guide for ${escapeHtml(ex.name)}">
                        ${renderDiagramSvg(ex.diagram)}
                      </button>
                      <div class="ex-body">
                        <h3 class="ex-title">${escapeHtml(ex.name)}</h3>
                        <div class="ex-meta">
                          <span class="badge ${isCardioSec ? 'badge-amber' : 'badge-sky'}">${escapeHtml(SUB_LABELS[ex.sub] || ex.sub)}</span>
                          <span class="badge">${escapeHtml(EQUIP_BY_ID[ex.equipment]?.label || ex.equipment)}</span>
                          ${isCardioSec ? '' : `<span class="badge">${rx.sets} sets · ${rx.restSec}s</span>`}
                          ${ui.state.postureSafeMode && ex.postureSafe ? `<span class="badge badge-safe">Posture-Safe</span>` : ''}
                        </div>
                        <p class="ex-cue">${escapeHtml(ex.cue)}</p>
                        <div class="ex-log-row">
                          ${isCardioSec ? '' : `
                            <label class="log-field"><span class="muted">kg</span>
                              <input type="number" inputmode="decimal" step="0.5" min="0" class="log-input" value="${savedWt}" data-action="log-weight" data-ex="${ex.id}" aria-label="Weight in kg for ${escapeHtml(ex.name)}" />
                            </label>
                          `}
                          <label class="log-field ${isCardioSec ? 'is-wide' : ''}"><span class="muted">${isCardioSec ? 'Target' : 'Reps'}</span>
                            <input type="text" class="log-input" value="${escapeHtml(savedReps)}" data-action="log-reps" data-ex="${ex.id}" aria-label="Target for ${escapeHtml(ex.name)}" />
                          </label>
                        </div>
                      </div>
                      <div class="ex-actions-grid ${groupEx.length > 1 ? 'has-4' : 'has-3'}">
                        <button class="btn btn-sm" data-action="swap-ex" data-day="${dayIndex}" data-slot="${slotIndex}">&#8635; Swap</button>
                        <button class="btn btn-sm" data-action="open-replace-picker" data-day="${dayIndex}" data-slot="${slotIndex}" data-group="${ex.group}">&#9776; Pick</button>
                        <button class="btn btn-sm btn-sky" data-action="open-modal" data-day="${dayIndex}" data-slot="${slotIndex}">Guide</button>
                        ${groupEx.length > 1 ? `<button class="btn btn-sm btn-danger" data-action="remove-ex" data-day="${dayIndex}" data-slot="${slotIndex}" aria-label="Remove ${escapeHtml(ex.name)}">Remove</button>` : ''}
                      </div>
                    </article>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      `}

      <div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--border);">
        <div class="section-head">
          <h3 class="section-title">Cooldown &amp; Spinal Decompression Finishers</h3>
          <span class="muted">Matched to your selected gear</span>
        </div>
        <div class="ex-list">
          ${finishers.map((f) => {
            const done = finChecked.has(f.id);
            return `<div class="day-row ${done ? 'is-done' : ''}">
              <label style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1;">
                <input type="checkbox" class="ex-check" ${done ? 'checked' : ''} data-action="toggle-finisher" data-day="${dayIndex}" data-fin="${f.id}" />
                <div>
                  <div style="font-weight:800;font-size:0.92rem;">${escapeHtml(f.name)} <span class="badge badge-lime">${escapeHtml(f.duration)}</span></div>
                  <div class="muted">${escapeHtml(f.prescription)} · ${escapeHtml(f.cue)}</div>
                </div>
              </label>
              <span class="badge">${escapeHtml(EQUIP_BY_ID[f.equipment]?.label || f.equipment)}</span>
            </div>`;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderPickerModal() {
  if (!ui.pickerModal) return '';
  const { mode, dayIndex, slotIndex, groupId, search = '', showAllGear = false } = ui.pickerModal;
  const groupMeta = ALL_WORKOUT_GROUPS[groupId];
  const currentDayEx = ensureDayPlan(dayIndex);
  const activeIds = new Set(currentDayEx.map((e) => e.id));
  const currentSlotId = mode === 'replace' ? currentDayEx[slotIndex]?.id : null;
  const equipSet = new Set(['bodyweight', ...ui.state.equipment]);
  const q = search.trim().toLowerCase();

  const candidates = EXERCISES.filter((ex) => {
    if (ex.group !== groupId) return false;
    if (!showAllGear && !equipSet.has(ex.equipment)) return false;
    if (q) {
      const equipLabel = (EQUIP_BY_ID[ex.equipment]?.label || ex.equipment).toLowerCase();
      const subLabel = (SUB_LABELS[ex.sub] || ex.sub).toLowerCase();
      return ex.name.toLowerCase().includes(q) || equipLabel.includes(q) || subLabel.includes(q);
    }
    return true;
  });

  const subs = groupMeta?.subs || [];

  return `
    <div class="modal-backdrop" data-action="close-picker-backdrop" role="dialog" aria-modal="true" aria-label="Choose ${escapeHtml(groupMeta?.label || groupId)} Exercise">
      <div class="modal-panel">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="section-head modal-head-sticky">
          <div>
            <h2 class="section-title">${mode === 'replace' ? 'Pick Exercise for Today' : `Add ${escapeHtml(groupMeta?.label || groupId)} Exercise`}</h2>
            <div class="muted">${DAY_NAMES[dayIndex]} · ${escapeHtml(groupMeta?.label || groupId)} · Duplicates already in today's set are locked</div>
          </div>
          <button class="btn btn-sm" data-action="close-picker">Close ✕</button>
        </div>

        <input
          type="search"
          id="picker-search-input"
          class="picker-search"
          placeholder="Search exercise, muscle, or equipment (e.g. dumbbell, cable, lat pull)..."
          value="${escapeHtml(search)}"
        />

        <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:8px;">
          <span class="muted">${candidates.length} matching exercises</span>
          <button class="btn btn-sm ${showAllGear ? 'btn-sky' : ''}" data-action="toggle-picker-gear">
            ${showAllGear ? 'Showing All 14 Gear (Switch to My Gear)' : 'My Gear Only (Show All 14 Gear)'}
          </button>
        </div>

        ${subs.map((sub) => {
          const items = candidates.filter((e) => e.sub === sub.id);
          if (!items.length) return '';
          return `
            <div class="picker-group-title">${escapeHtml(sub.label)}</div>
            ${items.map((ex) => {
              const isCurrent = ex.id === currentSlotId;
              const isAlreadyInDay = activeIds.has(ex.id) && !isCurrent;
              return `
                <button
                  class="picker-item ${isCurrent ? 'is-current' : ''}"
                  data-action="choose-picker-ex"
                  data-ex="${ex.id}"
                  ${isAlreadyInDay ? 'disabled' : ''}
                >
                  <div>
                    <div style="font-weight:800;font-size:0.92rem;">${escapeHtml(ex.name)}</div>
                    <div class="muted" style="font-size:0.78rem;">${escapeHtml(EQUIP_BY_ID[ex.equipment]?.label || ex.equipment)} · ${escapeHtml(ex.cue)}</div>
                  </div>
                  <span class="badge ${isCurrent ? 'badge-sky' : (isAlreadyInDay ? '' : 'badge-lime')}">
                    ${isCurrent ? 'Current' : (isAlreadyInDay ? 'In Today' : (mode === 'replace' ? 'Select' : '+ Add'))}
                  </span>
                </button>
              `;
            }).join('')}
          `;
        }).join('')}

        ${candidates.length === 0 ? `<p class="muted" style="text-align:center;padding:20px 0;">No exercises match "${escapeHtml(search)}". Try clearing search or toggling "Show All 14 Gear".</p>` : ''}
      </div>
    </div>
  `;
}

function renderHabitsTab(stats) {
  const weekDates = getWeekDates(new Date());
  const todayIso = getIsoDate(new Date());
  const firstDay = new Date(ui.calYear, ui.calMonth, 1);
  const daysInMonth = new Date(ui.calYear, ui.calMonth + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;
  const monthLabel = firstDay.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const selectedLog = ui.state.logs[ui.selectedCalIso];

  return `
    <div class="grid-kpi">
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--accent);">${stats.streak}</div>
        <div class="kpi-label">Current Streak (Active Days)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--sky);">${stats.weeklyPct}%</div>
        <div class="kpi-label">Weekly Completion (${stats.completedTrainingDaysThisWeek}/${stats.activeTrainingDays})</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val">${stats.totalWorkouts}</div>
        <div class="kpi-label">Total Workouts Logged</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val" style="color:var(--success);">${stats.trainedGroupsThisWeek.length} / 6</div>
        <div class="kpi-label">Weekly Groups Trained</div>
      </div>
    </div>

    <div class="grid-2">
      <section class="card">
        <div class="section-head">
          <h2 class="section-title">This Week's Habit Strip</h2>
          <span class="muted">Private to @${escapeHtml(ui.session.username)}</span>
        </div>
        <div class="week-list">
          ${weekDates.map((wd) => {
            const d = ui.state.schedule[wd.dayIndex];
            const hasAny = d.groups.length > 0 || d.cardio;
            const log = ui.state.logs[wd.iso];
            const done = Boolean(log?.completed);
            return `<div class="day-row ${done ? 'is-done' : ''} ${wd.iso === todayIso ? 'is-today' : ''} ${d.missed ? 'is-missed' : ''}">
              <label style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1;">
                <input type="checkbox" class="ex-check" ${done ? 'checked' : ''} ${!hasAny ? 'disabled' : ''} data-action="toggle-day-checkbox" data-day="${wd.dayIndex}" />
                <span class="day-name">${wd.dayName}</span>
                <span class="muted" style="font-variant-numeric:tabular-nums;">${wd.iso.slice(5)}</span>
                <div class="day-groups">
                  ${!hasAny
                    ? `<span class="badge ${d.missed ? 'badge-missed' : ''}">${d.missed ? 'Missed' : 'Rest'}</span>`
                    : `${d.groups.map((g) => `<span class="badge ${done ? 'badge-lime' : ''}">${MUSCLE_GROUPS[g].label}</span>`).join('')}
                       ${d.cardio ? `<span class="badge badge-amber">Cardio</span>` : ''}`
                  }
                </div>
              </label>
            </div>`;
          }).join('')}
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <h2 class="section-title">${escapeHtml(monthLabel)}</h2>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm" data-action="cal-prev" aria-label="Previous month">&larr;</button>
            <button class="btn btn-sm" data-action="cal-next" aria-label="Next month">&rarr;</button>
          </div>
        </div>
        <div class="cal-grid">
          ${DAY_NAMES.map((dn) => `<div class="cal-dow">${dn}</div>`).join('')}
          ${Array.from({ length: startOffset }, () => `<div></div>`).join('')}
          ${Array.from({ length: daysInMonth }, (_, i) => {
            const dayNum = i + 1;
            const iso = `${ui.calYear}-${String(ui.calMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            const done = Boolean(ui.state.logs[iso]?.completed);
            return `<button class="cal-cell ${done ? 'is-done' : ''} ${iso === todayIso ? 'is-today' : ''} ${iso === ui.selectedCalIso ? 'is-selected' : ''}" data-action="select-cal-date" data-iso="${iso}">
              <span>${dayNum}</span>
              ${done ? '<span class="cal-dot"></span>' : ''}
            </button>`;
          }).join('')}
        </div>

        <div style="margin-top:14px;padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);">
          <div style="font-weight:800;font-size:0.9rem;">${ui.selectedCalIso}</div>
          ${selectedLog && (selectedLog.completed || (selectedLog.completedGroups?.length || 0) > 0)
            ? `<div class="muted" style="margin-top:4px;">Status: ${selectedLog.completed ? 'Completed ✓' : 'Partial'} · Groups: ${(selectedLog.completedGroups || []).map((g) => ALL_WORKOUT_GROUPS[g]?.label || g).join(', ') || 'Cardio / Logged'}</div>`
            : `<div class="muted" style="margin-top:4px;">No completed workout logged for this date.</div>`
          }
        </div>
      </section>
    </div>
  `;
}

function renderFormModal() {
  if (!ui.modalExercise) return '';
  const { dayIndex, slotIndex, exercise: ex } = ui.modalExercise;
  const ytQuery = encodeURIComponent(`${ex.name} proper form tutorial`);
  const mwQuery = encodeURIComponent(ex.name);
  const exrxQuery = encodeURIComponent(`site:exrx.net ${ex.name}`);

  return `
    <div class="modal-backdrop" data-action="close-modal-backdrop" role="dialog" aria-modal="true" aria-label="Form and Reference Guide for ${escapeHtml(ex.name)}">
      <div class="modal-panel">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="section-head modal-head-sticky">
          <div>
            <h2 class="section-title">${escapeHtml(ex.name)}</h2>
            <div class="ex-meta" style="margin-top:6px;">
              <span class="badge badge-lime">${escapeHtml(ALL_WORKOUT_GROUPS[ex.group]?.label || ex.group)} · ${escapeHtml(SUB_LABELS[ex.sub] || ex.sub)}</span>
              <span class="badge">${escapeHtml(EQUIP_BY_ID[ex.equipment]?.label || ex.equipment)}</span>
              ${ex.postureSafe ? `<span class="badge badge-safe">Posture-Safe</span>` : ''}
            </div>
          </div>
          <button class="btn btn-sm" data-action="close-modal" aria-label="Close modal">Close ✕</button>
        </div>

        <div class="modal-visuals">
          <div>${renderDiagramSvg(ex.diagram)}</div>
          <div>
            ${renderAnatomyMap({
              mode: 'exercise',
              primarySubs: new Set(ex.primary || [ex.sub]),
              secondarySubs: new Set(ex.secondary || []),
              interactive: false,
            })}
            <div class="map-legend">
              <span><i class="legend-dot" style="background:#a3e635"></i>Primary</span>
              <span><i class="legend-dot" style="background:#38bdf8"></i>Secondary</span>
            </div>
          </div>
        </div>

        <div class="guide-grid">
          <div class="guide-item"><h4>Setup</h4><p>${escapeHtml(ex.setup)}</p></div>
          <div class="guide-item"><h4>Execution</h4><p>${escapeHtml(ex.execution)}</p></div>
          <div class="guide-item"><h4>Breathing</h4><p>${escapeHtml(ex.breathing)}</p></div>
          <div class="guide-item"><h4>Common Mistakes</h4><p>${escapeHtml(ex.mistakes)}</p></div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-action="swap-ex" data-day="${dayIndex}" data-slot="${slotIndex}">
              &#8635; Swap (Zero Repeat)
            </button>
            <button class="btn" data-action="open-replace-picker" data-day="${dayIndex}" data-slot="${slotIndex}" data-group="${ex.group}">
              &#9776; Pick Specific Exercise
            </button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-sm" href="https://www.youtube.com/results?search_query=${ytQuery}" target="_blank" rel="noopener noreferrer">YouTube Form &nearr;</a>
            <a class="btn btn-sm" href="https://musclewiki.com/exercises?search=${mwQuery}" target="_blank" rel="noopener noreferrer">MuscleWiki &nearr;</a>
            <a class="btn btn-sm" href="https://www.google.com/search?q=${exrxQuery}" target="_blank" rel="noopener noreferrer">ExRx.net &nearr;</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderSettingsModal() {
  if (!ui.showSettings) return '';
  const equipSet = new Set(ui.state.equipment);
  const legalContent = {
    privacy: `SplitGrid separates personal profile data (body weight, height, posture notes, exercise kg loads) from aggregate workout continuation summaries. In Cloud Mode, Postgres Row Level Security locks personal data strictly to your own login — even admins can only view non-personal workout completion and habit streaks.`,
    terms: `SplitGrid is provided as a self-directed workout planning and habit-tracking tool. You are responsible for ensuring safe equipment setup, appropriate load selection, and proper technique. External reference links (YouTube, MuscleWiki, ExRx.net) lead to third-party sites governed by their own terms.`,
    disclaimer: `Fitness & Health Disclaimer: SplitGrid provides general strength-training organization and form cues for informational purposes only and is not a substitute for medical advice, physical therapy, or individualized clinical guidance. Consult a qualified physician or physiotherapist before starting or modifying an exercise program, especially if managing scoliosis, spinal conditions, or prior injuries. Stop immediately if you experience sharp pain, dizziness, or numbness.`,
  };

  return `
    <div class="modal-backdrop" data-action="close-settings-backdrop" role="dialog" aria-modal="true" aria-label="Equipment and Compliance Settings">
      <div class="modal-panel">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="section-head modal-head-sticky">
          <h2 class="section-title">Equipment &amp; Settings (@${escapeHtml(ui.session.username)})</h2>
          <button class="btn btn-sm" data-action="close-settings">Done ✕</button>
        </div>

        <p class="muted" style="margin-top:0;">Changes apply only to your private profile and preserve your habit streaks and weight history.</p>

        <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-sky" data-action="equip-all">Select All 14 Gym Equipment</button>
          <button class="btn btn-sm" data-action="equip-bw">Bodyweight Only</button>
          <button class="btn btn-sm ${ui.state.postureSafeMode ? 'btn-primary' : ''}" data-action="toggle-posture">
            Posture-Safe Mode: ${ui.state.postureSafeMode ? 'ON' : 'OFF'}
          </button>
        </div>

        <div class="grid-equip">
          ${EQUIPMENT.map((eq) => {
            const on = equipSet.has(eq.id);
            return `<button class="equip-card ${on ? 'is-selected' : ''}" data-action="toggle-equip" data-id="${eq.id}" ${eq.locked ? 'aria-disabled="true"' : ''}>
              <div><span class="equip-name">${escapeHtml(eq.label)}</span></div>
              <span class="badge ${on ? 'badge-lime' : ''}">${eq.locked ? 'Base' : (on ? 'On' : 'Off')}</span>
            </button>`;
          }).join('')}
        </div>

        <div style="margin-top:16px;">
          <div style="font-weight:800;margin-bottom:8px;">Fitness Level</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${Object.entries(LEVEL_CONFIG).map(([k, v]) => `
              <button class="btn btn-sm ${ui.state.level === k ? 'btn-primary' : ''}" data-action="set-level" data-id="${k}">${v.label}</button>
            `).join('')}
          </div>
        </div>

        <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);">
          <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
            <button class="btn btn-sm ${ui.legalTab === 'privacy' ? 'btn-sky' : ''}" data-action="set-legal" data-id="privacy">Privacy Policy</button>
            <button class="btn btn-sm ${ui.legalTab === 'terms' ? 'btn-sky' : ''}" data-action="set-legal" data-id="terms">Terms of Use</button>
            <button class="btn btn-sm ${ui.legalTab === 'disclaimer' ? 'btn-sky' : ''}" data-action="set-legal" data-id="disclaimer">Health Disclaimer</button>
          </div>
          <p class="muted" style="margin:0;line-height:1.55;">${escapeHtml(legalContent[ui.legalTab])}</p>
        </div>

        <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="muted">Reset only my workout logs &amp; split (to erase account, open My Profile)</span>
          ${ui.confirmResetPlan
            ? `<div style="display:flex;gap:6px;">
                <button class="btn btn-sm btn-danger" data-action="confirm-reset-my-data">Confirm Reset My Logs</button>
                <button class="btn btn-sm" data-action="cancel-reset-my-data">Cancel</button>
              </div>`
            : `<button class="btn btn-sm btn-danger" data-action="ask-reset-my-data">Reset My Logs</button>`
          }
        </div>
      </div>
    </div>
  `;
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  // STRICT AUTH GUARD: Never render any user details, plans, logs, or admin data unless authenticated
  if (!ui.session || !ui.state) {
    root.innerHTML = renderAuthGate() + (ui.toastMsg ? `<div class="toast" role="status">${escapeHtml(ui.toastMsg)}</div>` : '');
    return;
  }

  if (!ui.state.onboarded) {
    root.innerHTML = renderOnboarding() + (ui.toastMsg ? `<div class="toast" role="status">${escapeHtml(ui.toastMsg)}</div>` : '');
    return;
  }

  const stats = computeWorkoutStats(ui.state.logs, ui.state.schedule, new Date());
  let body = '';
  if (ui.activeTab === 'plan') body = renderPlanTab(stats);
  else if (ui.activeTab === 'habits') body = renderHabitsTab(stats);
  else if (ui.activeTab === 'profile') body = renderProfileTab(stats);
  else if (ui.activeTab === 'admin' && ui.session.isAdmin) body = renderAdminTab();
  else body = renderWorkoutTab(stats);

  root.innerHTML = `
    ${renderTopbar()}
    <main>${body}</main>
    ${renderFormModal()}
    ${renderPickerModal()}
    ${renderSettingsModal()}
    ${ui.toastMsg ? `<div class="toast" role="status">${escapeHtml(ui.toastMsg)}</div>` : ''}
  `;

  if (typeof window !== 'undefined' && window.innerWidth <= 768) {
    const activePill = root.querySelector('.day-strip .day-pill.is-active');
    if (activePill && typeof activePill.scrollIntoView === 'function') {
      activePill.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
    }
  }
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Form submission handler
document.addEventListener('submit', async (e) => {
  const form = e.target;
  if (!form || !form.id) return;

  if (form.id === 'auth-login-form') {
    e.preventDefault();
    const fd = new FormData(form);
    const username = String(fd.get('username') || '');
    const password = String(fd.get('password') || '');
    ui.authBusy = true;
    ui.authError = '';
    ui.authInfo = '';
    render();
    try {
      if (ui.cloudMode) {
        const res = await cloudSignIn({ username, password });
        if (!res.ok) {
          ui.authBusy = false;
          ui.authError = res.reason;
          render();
          return;
        }
        const remoteState = await cloudLoadMemberState(res.session);
        const stateToUse = remoteState || createDefaultState();
        activateSession(res.session, stateToUse);
        if (!remoteState) persist();
        if (res.session.isAdmin) loadAdminReport(true);
        showToast(`Welcome back, ${ui.state.profile.displayName}!`);
      } else {
        const res = await loginUser({ username, password });
        if (!res.ok) {
          ui.authBusy = false;
          ui.authError = res.reason;
          render();
          return;
        }
        activateSession({ ...res.session, mode: 'local', isAdmin: false }, res.state);
        showToast(`Welcome back, ${ui.state.profile.displayName}!`);
      }
    } catch (err) {
      ui.authBusy = false;
      ui.authError = err && err.message ? err.message : 'Unable to sign in.';
      render();
    }
    return;
  }

  if (form.id === 'auth-register-form') {
    e.preventDefault();
    const fd = new FormData(form);
    const displayName = String(fd.get('displayName') || '').trim();
    const username = String(fd.get('username') || '');
    const password = String(fd.get('password') || '');
    const confirmPassword = String(fd.get('confirmPassword') || '');
    const claimLegacy = fd.get('claimLegacy') === 'on';

    if (password !== confirmPassword) {
      ui.authError = 'Passwords do not match.';
      render();
      return;
    }

    ui.authBusy = true;
    ui.authError = '';
    ui.authInfo = '';
    render();
    try {
      if (ui.cloudMode) {
        const res = await cloudSignUp({ username, password, displayName });
        if (!res.ok) {
          ui.authBusy = false;
          ui.authError = res.reason;
          render();
          return;
        }
        const baseState = createDefaultState();
        baseState.profile.displayName = displayName || res.session.username;
        baseState.profile.createdAt = new Date().toISOString();
        activateSession(res.session, baseState);
        persist();
        showToast(`Cloud profile created for ${ui.state.profile.displayName}!`);
      } else {
        let baseState = createDefaultState();
        if (claimLegacy && hasLegacyUnencryptedData()) {
          const legacy = claimLegacyUnencryptedData();
          if (legacy) baseState = migrateAndSanitizeState(legacy);
        }
        const res = await registerUser({ username, password, displayName, initialState: baseState });
        if (!res.ok) {
          ui.authBusy = false;
          ui.authError = res.reason;
          render();
          return;
        }
        activateSession({ ...res.session, mode: 'local', isAdmin: false }, res.state);
        showToast(`Private profile created for ${ui.state.profile.displayName}!`);
      }
    } catch (err) {
      ui.authBusy = false;
      ui.authError = err && err.message ? err.message : 'Unable to create profile.';
      render();
    }
    return;
  }

  if (form.id === 'profile-details-form' && ui.session && ui.state) {
    e.preventDefault();
    const fd = new FormData(form);
    ui.state.profile.displayName = String(fd.get('displayName') || '').trim() || ui.session.username;
    ui.state.profile.reportAlias = String(fd.get('reportAlias') || '').trim();
    ui.state.profile.weightKg = Number(fd.get('weightKg')) || '';
    ui.state.profile.heightCm = Number(fd.get('heightCm')) || '';
    ui.state.profile.goal = String(fd.get('goal') || 'general_recovery');
    ui.state.profile.autoLockMinutes = Number(fd.get('autoLockMinutes') || 0);
    ui.state.profile.notes = String(fd.get('notes') || '').trim();
    persist();
    resetInactivityTimer();
    showToast('Private profile saved.');
    return;
  }

  if (form.id === 'change-password-form' && ui.session && ui.state) {
    e.preventDefault();
    const fd = new FormData(form);
    const currentPassword = String(fd.get('currentPassword') || '');
    const newPassword = String(fd.get('newPassword') || '');
    const confirmNewPassword = String(fd.get('confirmNewPassword') || '');
    if (newPassword !== confirmNewPassword) {
      showToast('New passwords do not match.');
      return;
    }
    try {
      if (ui.session.mode === 'netlify' || ui.session.mode === 'supabase') {
        const res = await cloudUpdatePassword(ui.session, { currentPassword, newPassword });
        if (!res.ok) {
          showToast(res.reason);
          return;
        }
        ui.session = res.session;
        saveCloudSession(ui.session);
        showToast('Cloud password updated.');
      } else {
        const res = await changeUserPassword({
          username: ui.session.username,
          currentPassword,
          newPassword,
          currentState: ui.state,
        });
        if (!res.ok) {
          showToast(res.reason);
          return;
        }
        ui.session = { ...res.session, mode: 'local', isAdmin: false };
        await persistTabSession(ui.session);
        showToast('Password updated and vault re-encrypted.');
      }
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not update password.');
    }
    return;
  }

  if (form.id === 'delete-account-form' && ui.session) {
    e.preventDefault();
    const fd = new FormData(form);
    try {
      if (ui.session.mode === 'netlify') {
        const deletePassword = String(fd.get('deletePassword') || '');
        await cloudDeleteMemberData(ui.session, { password: deletePassword });
        await logoutUserSession('Your Netlify profile and workout logs have been permanently deleted.');
      } else if (ui.session.mode === 'supabase') {
        const confirmTxt = String(fd.get('deleteConfirmText') || '').trim();
        if (confirmTxt !== 'DELETE') {
          showToast('Type DELETE in all caps to confirm.');
          return;
        }
        await cloudDeleteMemberData(ui.session);
        await logoutUserSession('Your cloud profile and workout logs have been erased.');
      } else {
        const deletePassword = String(fd.get('deletePassword') || '');
        const res = await deleteUserAccount({ username: ui.session.username, password: deletePassword });
        if (!res.ok) {
          showToast(res.reason);
          return;
        }
        await logoutUserSession('Your account and encrypted vault have been permanently deleted.');
      }
    } catch (err) {
      showToast(err && err.message ? err.message : 'Could not delete account.');
    }
  }
});

// Unified Click Delegation
document.addEventListener('click', async (e) => {
  if (ui.session) resetInactivityTimer();

  const region = e.target.closest('.anatomy-interactive .muscle-region');
  if (region && ui.session && ui.state) {
    ui.selectedMapGroup = region.getAttribute('data-group');
    render();
    return;
  }

  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.getAttribute('data-action');

  if (action === 'set-auth-mode') {
    ui.authMode = btn.getAttribute('data-mode') === 'register' ? 'register' : 'login';
    ui.authError = '';
    ui.authInfo = '';
    render();
    return;
  }

  if (action === 'logout') {
    await logoutUserSession();
    return;
  }

  if (!ui.session || !ui.state) return;

  if (action === 'close-modal-backdrop' && e.target !== btn) return;
  if (action === 'close-picker-backdrop' && e.target !== btn) return;
  if (action === 'close-settings-backdrop' && e.target !== btn) return;

  switch (action) {
    case 'toggle-theme':
      ui.state.theme = ui.state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', ui.state.theme);
      persist();
      render();
      break;
    case 'install-pwa':
      if (ui.deferredInstallPrompt) {
        ui.deferredInstallPrompt.prompt();
        await ui.deferredInstallPrompt.userChoice;
        ui.deferredInstallPrompt = null;
        render();
      }
      break;
    case 'toggle-equip': {
      const id = btn.getAttribute('data-id');
      if (id === 'bodyweight') return;
      const set = new Set(ui.state.equipment);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      ui.state.equipment = Array.from(set);
      if (ui.state.onboarded) rebuildAllDayPlans();
      persist();
      render();
      break;
    }
    case 'equip-all':
      ui.state.equipment = EQUIPMENT.map((x) => x.id);
      if (ui.state.onboarded) rebuildAllDayPlans();
      persist();
      showToast('All 14 gym equipment types enabled.');
      break;
    case 'equip-bw':
      ui.state.equipment = ['bodyweight'];
      if (ui.state.onboarded) rebuildAllDayPlans();
      persist();
      showToast('Switched to Bodyweight Only.');
      break;
    case 'select-preset': {
      const id = btn.getAttribute('data-id');
      if (SPLIT_PRESETS[id]) {
        ui.state.splitPresetId = id;
        ui.state.schedule = normalizeSchedule(SPLIT_PRESETS[id].schedule);
        persist();
        render();
      }
      break;
    }
    case 'apply-preset': {
      const id = btn.getAttribute('data-id');
      if (SPLIT_PRESETS[id]) {
        ui.state.splitPresetId = id;
        ui.state.schedule = normalizeSchedule(SPLIT_PRESETS[id].schedule);
        rebuildAllDayPlans();
        persist();
        showToast(`Applied ${SPLIT_PRESETS[id].label}`);
      }
      break;
    }
    case 'set-level':
      ui.state.level = btn.getAttribute('data-id');
      persist();
      render();
      break;
    case 'toggle-posture':
      ui.state.postureSafeMode = !ui.state.postureSafeMode;
      if (ui.state.onboarded) rebuildAllDayPlans();
      persist();
      render();
      break;
    case 'finish-onboarding':
      ui.state.onboarded = true;
      rebuildAllDayPlans();
      persist();
      ui.activeTab = 'workout';
      showToast('Private SplitGrid plan ready!');
      break;
    case 'set-tab': {
      const tab = btn.getAttribute('data-tab');
      if (tab === 'admin' && !ui.session.isAdmin) break;
      ui.activeTab = tab;
      render();
      if (tab === 'admin') loadAdminReport(false);
      break;
    }
    case 'refresh-admin-report':
      loadAdminReport(false);
      break;
    case 'set-admin-filter':
      ui.adminFilter = btn.getAttribute('data-id') || 'all';
      render();
      break;
    case 'export-admin-csv':
      if (ui.session.isAdmin) {
        downloadFile(`splitgrid-member-progress-${getIsoDate()}.csv`, exportAdminReportCsv(ui.adminReportRows, new Date()), 'text/csv');
        showToast('Non-personal member progress CSV downloaded.');
      }
      break;
    case 'open-day':
      ui.selectedDayIndex = Number(btn.getAttribute('data-day'));
      ui.activeTab = 'workout';
      render();
      break;
    case 'select-map-group':
      ui.selectedMapGroup = btn.getAttribute('data-group');
      render();
      break;
    case 'toggle-customizer':
      ui.showCustomizer = !ui.showCustomizer;
      render();
      break;
    case 'toggle-today-selector':
      ui.showTodaySelector = !ui.showTodaySelector;
      render();
      break;
    case 'toggle-day-focus': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const groupId = btn.getAttribute('data-group');
      const res = toggleGroupForDay(ui.state.schedule, dayIdx, groupId);
      if (!res.ok) {
        showToast(res.reason);
      } else {
        ui.state.schedule = res.schedule;
        ui.state.splitPresetId = 'custom';
        rebuildAllDayPlans();
        persist();
        const label = ALL_WORKOUT_GROUPS[groupId]?.label || groupId;
        showToast(
          res.action === 'added'
            ? `${DAY_NAMES[dayIdx]} updated: ${formatDayTitle(ui.state.schedule[dayIdx])}`
            : `Removed ${label} from ${DAY_NAMES[dayIdx]}`
        );
      }
      break;
    }
    case 'skip-double-next': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const res = skipDayAndDoubleNext(ui.state.schedule, dayIdx);
      if (!res.ok) {
        showToast(res.reason);
      } else {
        ui.state.schedule = res.schedule;
        ui.state.splitPresetId = 'custom';
        rebuildAllDayPlans();
        persist();
        if (res.targetDayIndex !== null && res.targetDayIndex !== undefined) {
          ui.selectedDayIndex = res.targetDayIndex;
          showToast(`Marked ${DAY_NAMES[dayIdx]} missed → ${DAY_NAMES[res.targetDayIndex]} is now ${formatDayTitle(ui.state.schedule[res.targetDayIndex])}!`);
        } else {
          showToast(`Marked ${DAY_NAMES[dayIdx]} as Missed / Rest.`);
        }
      }
      break;
    }
    case 'mark-day-rest': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const res = markDayAsRest(ui.state.schedule, dayIdx, false);
      if (res.ok) {
        ui.state.schedule = res.schedule;
        ui.state.splitPresetId = 'custom';
        rebuildAllDayPlans();
        persist();
        showToast(`${DAY_NAMES[dayIdx]} set to Rest Day.${res.clearedGroups.length ? ' Tap another day to pick up ' + res.clearedGroups.map((g) => MUSCLE_GROUPS[g].label).join(' & ') + '.' : ''}`);
      }
      break;
    }
    case 'split-day': {
      const idx = Number(btn.getAttribute('data-day'));
      const res = splitPairedDay(ui.state.schedule, idx);
      if (!res.ok) {
        showToast(res.reason);
      } else {
        ui.state.schedule = res.schedule;
        ui.state.splitPresetId = 'custom';
        rebuildAllDayPlans();
        persist();
        showToast(`Split ${MUSCLE_GROUPS[res.movedGroup].label} to ${DAY_NAMES[res.toDay]}.`);
      }
      break;
    }
    case 'swap-days': {
      const a = Number(btn.getAttribute('data-day-a'));
      const b = Number(btn.getAttribute('data-day-b'));
      ui.state.schedule = swapDays(ui.state.schedule, a, b);
      ui.state.splitPresetId = 'custom';
      rebuildAllDayPlans();
      persist();
      render();
      break;
    }
    case 'toggle-daily-count':
      ui.state.dailyExerciseCount = ui.state.dailyExerciseCount === 6 ? 5 : 6;
      rebuildAllDayPlans();
      persist();
      showToast(`Daily single-group set updated to ${ui.state.dailyExerciseCount} diversified exercises.`);
      break;
    case 'toggle-balanced':
      ui.state.balancedLength = !ui.state.balancedLength;
      rebuildAllDayPlans();
      persist();
      render();
      break;
    case 'swap-ex': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const slotIdx = Number(btn.getAttribute('data-slot'));
      performSwap(dayIdx, slotIdx);
      break;
    }
    case 'open-replace-picker': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const slotIdx = Number(btn.getAttribute('data-slot'));
      const groupId = btn.getAttribute('data-group');
      ui.modalExercise = null;
      ui.pickerModal = { mode: 'replace', dayIndex: dayIdx, slotIndex: slotIdx, groupId, search: '', showAllGear: false };
      render();
      break;
    }
    case 'open-add-picker': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const groupId = btn.getAttribute('data-group');
      ui.pickerModal = { mode: 'add', dayIndex: dayIdx, slotIndex: -1, groupId, search: '', showAllGear: false };
      render();
      break;
    }
    case 'toggle-picker-gear':
      if (ui.pickerModal) {
        ui.pickerModal.showAllGear = !ui.pickerModal.showAllGear;
        render();
      }
      break;
    case 'choose-picker-ex': {
      if (!ui.pickerModal) break;
      const exId = btn.getAttribute('data-ex');
      const { mode, dayIndex, slotIndex } = ui.pickerModal;
      const current = ensureDayPlan(dayIndex);
      if (mode === 'replace') {
        const oldEx = current[slotIndex];
        const res = pickExerciseForSlot(current, slotIndex, exId);
        if (!res.ok) {
          showToast(res.reason);
        } else {
          ui.state.dayPlans[dayIndex] = res.exercises.map((e) => e.id);
          ui.state.customDayCounts[dayIndex] = true;
          const iso = getIsoForDayIndex(dayIndex);
          const log = ui.state.logs[iso];
          if (log && Array.isArray(log.checkedIds) && oldEx && oldEx.id !== exId) {
            log.checkedIds = log.checkedIds.filter((id) => id !== oldEx.id);
            syncDayCompletionFromChecks(dayIndex, iso);
          }
          persist();
          ui.pickerModal = null;
          showToast(`Selected ${res.chosen.name} for ${DAY_NAMES[dayIndex]}!`);
        }
      } else {
        const res = addExerciseToDay(current, exId);
        if (!res.ok) {
          showToast(res.reason);
        } else {
          ui.state.dayPlans[dayIndex] = res.exercises.map((e) => e.id);
          ui.state.customDayCounts[dayIndex] = true;
          const iso = getIsoForDayIndex(dayIndex);
          syncDayCompletionFromChecks(dayIndex, iso);
          persist();
          ui.pickerModal = null;
          showToast(`Added ${res.chosen.name} to ${DAY_NAMES[dayIndex]}!`);
        }
      }
      break;
    }
    case 'remove-ex': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const slotIdx = Number(btn.getAttribute('data-slot'));
      const current = ensureDayPlan(dayIdx);
      const res = removeExerciseFromDay(current, slotIdx);
      if (!res.ok) {
        showToast(res.reason);
      } else {
        ui.state.dayPlans[dayIdx] = res.exercises.map((e) => e.id);
        ui.state.customDayCounts[dayIdx] = true;
        const iso = getIsoForDayIndex(dayIdx);
        const log = ui.state.logs[iso];
        if (log && Array.isArray(log.checkedIds)) {
          log.checkedIds = log.checkedIds.filter((id) => id !== res.removed.id);
          syncDayCompletionFromChecks(dayIdx, iso);
        }
        persist();
        showToast(`Removed ${res.removed.name} from ${DAY_NAMES[dayIdx]}.`);
      }
      break;
    }
    case 'close-picker':
    case 'close-picker-backdrop':
      ui.pickerModal = null;
      render();
      break;
    case 'open-modal': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const slotIdx = Number(btn.getAttribute('data-slot'));
      const list = ensureDayPlan(dayIdx);
      if (list[slotIdx]) {
        ui.modalExercise = { dayIndex: dayIdx, slotIndex: slotIdx, exercise: list[slotIdx] };
        render();
      }
      break;
    }
    case 'close-modal':
    case 'close-modal-backdrop':
      ui.modalExercise = null;
      render();
      break;
    case 'open-settings':
      ui.showSettings = true;
      ui.confirmResetPlan = false;
      render();
      break;
    case 'close-settings':
    case 'close-settings-backdrop':
      ui.showSettings = false;
      ui.confirmResetPlan = false;
      render();
      break;
    case 'set-legal':
      ui.legalTab = btn.getAttribute('data-id');
      render();
      break;
    case 'set-timer':
      setRestTimer(Number(btn.getAttribute('data-sec')), false);
      break;
    case 'toggle-timer':
      toggleRestTimer();
      break;
    case 'reset-timer':
      setRestTimer(ui.restTimer.totalSec, false);
      break;
    case 'toggle-day-complete': {
      const dayIdx = Number(btn.getAttribute('data-day'));
      const day = ui.state.schedule[dayIdx];
      const sections = getDayActiveSections(day);
      if (!day || !sections.length) return;
      const iso = getIsoForDayIndex(dayIdx);
      const log = getOrCreateLog(iso);
      const exercises = ensureDayPlan(dayIdx);
      if (log.completed) {
        log.completed = false;
        log.checkedIds = [];
        log.completedGroups = [];
      } else {
        log.completed = true;
        log.checkedIds = exercises.map((x) => x.id);
        log.completedGroups = [...day.groups];
      }
      persist();
      render();
      break;
    }
    case 'cal-prev':
      ui.calMonth--;
      if (ui.calMonth < 0) { ui.calMonth = 11; ui.calYear--; }
      render();
      break;
    case 'cal-next':
      ui.calMonth++;
      if (ui.calMonth > 11) { ui.calMonth = 0; ui.calYear++; }
      render();
      break;
    case 'select-cal-date':
      ui.selectedCalIso = btn.getAttribute('data-iso');
      render();
      break;
    case 'export-json':
      downloadFile(`splitgrid-my-backup-${getIsoDate()}.json`, exportStateAsJson(ui.state), 'application/json');
      showToast('Your private backup JSON downloaded.');
      break;
    case 'export-csv':
      downloadFile(`splitgrid-my-logs-${getIsoDate()}.csv`, exportLogsAsCsv(ui.state), 'text/csv');
      showToast('Your workout log CSV downloaded.');
      break;
    case 'ask-reset-my-data':
      ui.confirmResetPlan = true;
      render();
      break;
    case 'cancel-reset-my-data':
      ui.confirmResetPlan = false;
      render();
      break;
    case 'confirm-reset-my-data': {
      const keptProfile = { ...ui.state.profile };
      const fresh = createDefaultState();
      fresh.profile = keptProfile;
      fresh.onboarded = true;
      ui.state = fresh;
      rebuildAllDayPlans();
      persist();
      ui.showSettings = false;
      ui.confirmResetPlan = false;
      showToast('Your workout logs & split were reset.');
      break;
    }
  }
});

// Live search inside Exercise Picker & Admin Report
document.addEventListener('input', (e) => {
  if (ui.session) resetInactivityTimer();
  if (e.target && e.target.id === 'picker-search-input' && ui.pickerModal) {
    const pos = e.target.selectionStart;
    ui.pickerModal.search = e.target.value;
    render();
    const nextInput = document.getElementById('picker-search-input');
    if (nextInput) {
      nextInput.focus();
      if (typeof pos === 'number') nextInput.setSelectionRange(pos, pos);
    }
    return;
  }
  if (e.target && e.target.id === 'admin-search-input' && ui.session?.isAdmin) {
    const pos = e.target.selectionStart;
    ui.adminSearch = e.target.value;
    render();
    const nextInput = document.getElementById('admin-search-input');
    if (nextInput) {
      nextInput.focus();
      if (typeof pos === 'number') nextInput.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener('change', (e) => {
  if (!ui.session || !ui.state) return;
  resetInactivityTimer();
  const el = e.target;

  if (el.id === 'import-json-input' && el.files && el.files[0]) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        ui.state = parseImportedBackup(String(reader.result), ui.session);
        persist();
        document.documentElement.setAttribute('data-theme', ui.state.theme);
        showToast('Backup imported into your private profile!');
      } catch {
        showToast('Invalid backup file. Please choose a valid SplitGrid JSON export.');
      }
    };
    reader.readAsText(el.files[0]);
    return;
  }

  const action = el.getAttribute('data-action');
  if (!action) return;

  if (action === 'set-admin-sort') {
    ui.adminSort = el.value || 'streak';
    render();
    return;
  }

  if (action === 'move-group') {
    const groupId = el.getAttribute('data-group');
    const targetDay = Number(el.value);
    if (targetDay < 0) return;
    const res = moveGroupToDay(ui.state.schedule, groupId, targetDay);
    if (!res.ok) {
      showToast(res.reason);
      render();
    } else {
      ui.state.schedule = res.schedule;
      ui.state.splitPresetId = 'custom';
      rebuildAllDayPlans();
      persist();
      showToast(`Moved ${MUSCLE_GROUPS[groupId].label} to ${DAY_NAMES[targetDay]}.`);
    }
    return;
  }

  if (action === 'toggle-day-checkbox') {
    const dayIdx = Number(el.getAttribute('data-day'));
    const day = ui.state.schedule[dayIdx];
    const sections = getDayActiveSections(day);
    if (!day || !sections.length) return;
    const iso = getIsoForDayIndex(dayIdx);
    const log = getOrCreateLog(iso);
    const exercises = ensureDayPlan(dayIdx);
    if (el.checked) {
      log.completed = true;
      log.checkedIds = exercises.map((x) => x.id);
      log.completedGroups = [...day.groups];
    } else {
      log.completed = false;
      log.checkedIds = [];
      log.completedGroups = [];
    }
    persist();
    render();
    return;
  }

  if (action === 'toggle-ex') {
    const dayIdx = Number(el.getAttribute('data-day'));
    const exId = el.getAttribute('data-ex');
    const iso = getIsoForDayIndex(dayIdx);
    const log = getOrCreateLog(iso);
    const set = new Set(log.checkedIds || []);
    if (el.checked) set.add(exId);
    else set.delete(exId);
    log.checkedIds = Array.from(set);
    syncDayCompletionFromChecks(dayIdx, iso);
    render();
    return;
  }

  if (action === 'toggle-finisher') {
    const dayIdx = Number(el.getAttribute('data-day'));
    const finId = el.getAttribute('data-fin');
    const iso = getIsoForDayIndex(dayIdx);
    const log = getOrCreateLog(iso);
    const set = new Set(log.completedFinishers || []);
    if (el.checked) set.add(finId);
    else set.delete(finId);
    log.completedFinishers = Array.from(set);
    persist();
    render();
    return;
  }

  if (action === 'log-weight') {
    const exId = el.getAttribute('data-ex');
    const prev = ui.state.weightHistory[exId] || {};
    ui.state.weightHistory[exId] = { ...prev, weightKg: Number(el.value) || 0, updatedAt: getIsoDate() };
    persist();
    return;
  }

  if (action === 'log-reps') {
    const exId = el.getAttribute('data-ex');
    const prev = ui.state.weightHistory[exId] || {};
    ui.state.weightHistory[exId] = { ...prev, reps: el.value.trim(), updatedAt: getIsoDate() };
    persist();
  }
});

document.addEventListener('keydown', (e) => {
  if (ui.session) resetInactivityTimer();
  if (e.key === 'Escape') {
    if (ui.modalExercise || ui.pickerModal || ui.showSettings) {
      ui.modalExercise = null;
      ui.pickerModal = null;
      ui.showSettings = false;
      render();
    }
    return;
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('muscle-region') && ui.session) {
    e.preventDefault();
    ui.selectedMapGroup = e.target.getAttribute('data-group');
    render();
  }
});

async function bootApp() {
  try {
    await detectCloudBackend();
    ui.cloudMode = isCloudEnabled();
    ui.authMode = ui.cloudMode ? 'login' : (getRegisteredUserCount() > 0 ? 'login' : 'register');
    if (ui.cloudMode) {
      const restored = await restoreCloudTabSession();
      if (restored && restored.session) {
        activateSession(restored.session, restored.state || createDefaultState());
        if (restored.session.isAdmin && ui.activeTab === 'admin') {
          loadAdminReport(true);
        }
      }
    } else {
      const restored = await restoreTabSession();
      if (restored && restored.session && restored.state) {
        activateSession({ ...restored.session, mode: 'local', isAdmin: false }, restored.state);
      }
    }
    ui.authReady = true;
    render();
    window.__SPLITGRID_BOOTED__ = true;
  } catch (err) {
    ui.session = null;
    ui.state = null;
    ui.authError = err && err.message ? err.message : '';
    render();
    window.__SPLITGRID_BOOTED__ = true;
  }
}

window.addEventListener('error', (ev) => {
  const root = document.getElementById('app');
  if (root && !window.__SPLITGRID_BOOTED__) {
    root.innerHTML = `<div class="card" style="max-width:600px;margin:40px auto;"><h2 class="section-title">Failed to load SplitGrid</h2><p class="muted">${escapeHtml(ev.message || 'Unexpected script error')}</p></div>`;
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootApp);
} else {
  bootApp();
}


})();
