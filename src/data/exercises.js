// SplitGrid Exercise & Equipment Catalog (14 Equipment Types, 6 Strength Groups + Dedicated Cardio, 139 Exercises + Finishers)

export const EQUIPMENT = [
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

export const MUSCLE_GROUPS = {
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

export const CARDIO_GROUP = {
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

export const EXERCISES = [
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

export const FINISHERS = [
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
