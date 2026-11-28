/* Exercise library + the Olympus PPL program.
   row = [libKey, type, sets, reps, restSec] */
const LIB = {
  /* ── WARM-UPS ─────────────────────────── */

  /* ── PUSH ─────────────────────────────── */
  db_incline_press: {
    name: "Incline Dumbbell Press", equip: "Dumbbells, Bench", inc: 2,
    tEn: "Upper Chest | Front Delts, Triceps",
    steps: ["Set the bench to ~30° — steeper turns it into a shoulder press.", "Lower to upper-chest level with elbows about 45° from the torso.", "Press up and slightly in, stopping just before the dumbbells touch."],
    cue: "Take 2-3 seconds on the way down and feel the stretch across the upper chest."
  },
  db_bench: {
    name: "Flat Dumbbell Bench Press", equip: "Dumbbells, Bench", inc: 2,
    tEn: "Mid Chest | Front Delts, Triceps",
    steps: ["Kick the dumbbells up off your knees; shoulder blades pinched back and down.", "Lower until the dumbbells are level with the chest, elbows about 45°.", "Press up and slightly in while driving your feet into the floor."],
    cue: "2-3 second descent, brief pause at the chest, then drive."
  },
  db_seated_press: {
    name: "Seated Dumbbell Shoulder Press", equip: "Dumbbells, Bench", inc: 2,
    tEn: "Front Delts | Side Delts, Triceps",
    steps: ["Bench almost upright, dumbbells at ear height, palms forward.", "Press until the arms are nearly locked, dumbbells stacked over the shoulders.", "Lower with control to ear level or slightly below."],
    cue: "Keep the lower back on the pad — arching to finish a rep means the set is over."
  },
  db_lateral: {
    name: "Dumbbell Lateral Raise", equip: "Dumbbells", inc: 1,
    tEn: "Side Delts",
    steps: ["Lean slightly forward, soft elbows, dumbbells just in front of the thighs.", "Raise out and slightly forward to shoulder height, leading with the elbows.", "Lower over 2-3 seconds — no swinging, no shrugging."],
    cue: "Think 'push the dumbbells out to the walls', not 'lift them up'."
  },
  db_seated_lateral: {
    name: "Seated Lateral Raise", equip: "Dumbbells, Bench", inc: 1,
    tEn: "Side Delts (Strict)",
    steps: ["Sit on the end of the bench, torso tall, arms hanging by your sides.", "Raise out to shoulder height with pinkies level with thumbs.", "Lower slowly — sitting removes all leg drive and swing."],
    cue: "Last set: when you fail, rest 5 breaths and squeeze out 3-5 more (myo-reps)."
  },
  db_fly: {
    name: "Flat Dumbbell Flyes", equip: "Dumbbells, Bench", inc: 1,
    tEn: "Chest (Stretch Focus)",
    steps: ["Lie flat, dumbbells over the chest, palms facing, elbows softly bent.", "Open the arms in a wide arc until you feel a deep chest stretch.", "Hug back up along the same arc, stopping before the dumbbells touch."],
    cue: "The elbow angle is locked — it's a hug, not a press."
  },
  db_incline_fly: {
    name: "Low-Incline Dumbbell Flyes", equip: "Dumbbells, Bench", inc: 1,
    tEn: "Upper Chest (Stretch Focus)",
    steps: ["Bench at 15-30°, dumbbells over the upper chest, palms facing.", "Open wide with soft elbows until the upper chest is fully stretched.", "Bring them back up and in, squeezing the chest together."],
    cue: "Imagine hugging a giant tree — chest leads, arms follow."
  },
  deficit_pushup: {
    name: "Deficit Push-Ups (on Dumbbells)", equip: "Dumbbells", rx: ['3', '8-15', 90], 
    tEn: "Chest | Front Delts, Triceps",
    steps: ["Grip two hex dumbbells on the floor, shoulder-width apart.", "Lower the chest below hand level for a deep stretch.", "Push up as one rigid plank — stop 1-2 reps before form breaks."],
    cue: "Squeeze glutes and abs so the hips never sag."
  },
  ez_cgbp: {
    name: "EZ Bar Close-Grip Bench Press", equip: "EZ Bar, Bench", inc: 2.5,
    tEn: "Triceps | Inner Chest",
    steps: ["Lie on the bench and grip the inner angles of the EZ bar.", "Lower to the lower chest with elbows tucked close to your sides.", "Press up and lock out hard, squeezing the triceps."],
    cue: "Elbows stay tucked — if they flare, the chest takes over."
  },
  ez_skull: {
    name: "EZ Bar Skull Crushers", equip: "EZ Bar, Bench", inc: 2.5,
    tEn: "Triceps (All Heads)",
    steps: ["Lie on the bench, bar over your forehead, arms angled slightly back.", "Bend only at the elbows, lowering the bar to just behind your head.", "Extend back to the start without the elbows drifting outward."],
    cue: "Angling the arms back keeps tension on the triceps even at the top."
  },
  db_oh_tri: {
    name: "Overhead Dumbbell Triceps Extension", equip: "Dumbbell, Bench", inc: 2,
    tEn: "Triceps Long Head (Stretch)",
    steps: ["Sit with back support, one dumbbell held overhead in both hands.", "Lower it behind your head until you feel a deep triceps stretch.", "Extend back up without letting the elbows flare wide."],
    cue: "The stretched position is where this one builds the arm — own the bottom."
  },
  scap_pushup: {
    name: "Scapular Push-Ups", equip: "Bodyweight", 
    tEn: "Serratus Anterior & Shoulder Health",
    steps: ["Hold a high plank with the arms locked straight.", "Let the chest sink by pinching the shoulder blades together.", "Push the floor away to spread the shoulder blades apart."],
    cue: "Only the shoulder blades move — elbows stay locked."
  },
  wall_angel: {
    name: "Wall Angels", equip: "Bodyweight", 
    tEn: "Posture: Mid Traps & Shoulder Mobility",
    steps: ["Stand with head, upper back and hips against a wall.", "Slide the arms up the wall, wrists and elbows staying in contact.", "Slide down, pulling the elbows toward your back pockets."],
    cue: "Ribs down — don't arch away from the wall to cheat the range."
  },

  /* ── PULL ─────────────────────────────── */
  bb_deadlift: {
    name: "Conventional Barbell Deadlift", equip: "Barbell", inc: 5,
    tEn: "Posterior Chain | Glutes, Hamstrings, Back",
    steps: ["Bar over mid-foot, hip-width stance, grip just outside the legs.", "Pull the slack out of the bar: chest up, lats tight, back flat.", "Push the floor away, lock out with the glutes, lower with control."],
    cue: "Reset every rep and leave 1-2 reps in the tank — never grind with a rounded back."
  },
  pendlay_row: {
    name: "Pendlay Row", equip: "Barbell", inc: 2.5,
    tEn: "Upper Back & Lats | Rear Delts",
    steps: ["Torso close to parallel with the floor, bar resting on the floor.", "Explosively row to the lower chest without raising the torso.", "Return the bar to the floor and reset each rep."],
    cue: "Drive the elbows back hard — the back does the work, not the hips."
  },
  bb_row: {
    name: "Bent-Over Barbell Row", equip: "Barbell", inc: 2.5,
    tEn: "Lats & Mid Back | Rear Delts, Biceps",
    steps: ["Hinge to about 45°, overhand grip just outside shoulder width.", "Row to the belly button, driving the elbows back and in.", "Lower to full arm extension with control."],
    cue: "Row toward the hips for more lat, toward the chest for more upper back."
  },
  cs_db_row: {
    name: "Chest-Supported Incline Row", equip: "Dumbbells, Bench", inc: 2,
    tEn: "Mid Back & Lats | Rear Delts",
    steps: ["Lie chest-down on a 30-45° incline bench, dumbbells hanging.", "Row the dumbbells toward the hips, squeezing the shoulder blades.", "Lower until the shoulder blades fully spread."],
    cue: "Chest stays glued to the pad — zero momentum, pure back."
  },
  db_row: {
    name: "Single-Arm Dumbbell Row", equip: "Dumbbell, Bench", inc: 2,
    tEn: "Lats | Mid Back",
    steps: ["One hand and knee on the bench, back flat.", "Row the dumbbell in an arc toward your hip.", "Let it hang to a full lat stretch at the bottom."],
    cue: "Your hand is a hook — pull from the elbow."
  },
  db_pullover: {
    name: "Dumbbell Pullover", equip: "Dumbbell, Bench", inc: 2,
    tEn: "Lats | Chest, Serratus",
    steps: ["Lie on the bench holding one dumbbell over the chest with both hands.", "With slightly bent elbows, lower it behind your head to a deep lat stretch.", "Pull it back over the chest by driving the elbows toward the hips."],
    cue: "No pull-up bar? This is your vertical-pull substitute — feel the lats, not the triceps."
  },
  bb_shrug: {
    name: "Barbell Shrugs", equip: "Barbell", inc: 5,
    tEn: "Upper Traps",
    steps: ["Stand tall, bar at arm's length, grip just outside the thighs.", "Shrug straight up toward the ears.", "Hold 1-2 seconds at the top, then lower slowly."],
    cue: "Straight up and down — no rolling the shoulders."
  },
  db_shrug: {
    name: "Dumbbell Shrugs", equip: "Dumbbells", inc: 2,
    tEn: "Upper Traps",
    steps: ["Heavy dumbbells at your sides, palms facing in.", "Shrug straight up and slightly back.", "Pause at the top, lower to a full stretch."],
    cue: "The dumbbells sit in line with the traps — a cleaner pull than the barbell."
  },
  cs_rear_fly: {
    name: "Chest-Supported Rear Delt Fly", equip: "Dumbbells, Bench", inc: 1,
    tEn: "Rear Delts | Upper Back",
    steps: ["Lie chest-down on an incline bench, light dumbbells hanging.", "Sweep the arms out wide with the pinkies leading.", "Pause at the top, lower over 2 seconds."],
    cue: "Think 'arms out', not 'shoulder blades back' — keep the traps quiet."
  },
  db_rear_raise: {
    name: "Bent-Over Rear Delt Raise", equip: "Dumbbells", inc: 1,
    tEn: "Rear Delts & Posture",
    steps: ["Hinge forward with a flat back, slight knee bend.", "Raise the dumbbells out to the sides.", "Squeeze the rear delts, lower with control."],
    cue: "Fights forward-rounded shoulders — light weight, perfect reps."
  },
  ez_curl: {
    name: "EZ Bar Curls", equip: "EZ Bar", inc: 2.5,
    tEn: "Biceps",
    steps: ["Grip the outer angles, elbows pinned at your sides.", "Curl up without letting the elbows drift forward.", "Lower over 2-3 seconds to a full stretch."],
    cue: "Freeze the elbows — every inch of movement comes from the biceps."
  },
  db_incline_curl: {
    name: "Incline Dumbbell Curls", equip: "Dumbbells, Bench", inc: 1,
    tEn: "Biceps Long Head (Stretch)",
    steps: ["Sit back on a 45-60° incline, arms hanging straight down.", "Curl up with palms up, elbows staying behind the torso.", "Lower all the way to a full stretch."],
    cue: "The stretch at the bottom is the point — don't cut the range short."
  },
  db_hammer: {
    name: "Dumbbell Hammer Curls", equip: "Dumbbells", inc: 1,
    tEn: "Brachialis & Forearms",
    steps: ["Neutral grip (palms facing in), elbows pinned to your sides.", "Curl to shoulder height without swinging.", "Lower slowly to a full stretch."],
    cue: "Builds arm thickness — squeeze the handles hard."
  },
  db_conc_curl: {
    name: "Concentration Curls", equip: "Dumbbell, Bench", inc: 1,
    tEn: "Biceps Peak",
    steps: ["Sit on the bench, elbow braced against the inner thigh.", "Curl up with strict isolation and turn the pinky up at the top.", "Lower over 3 seconds."],
    cue: "Last set: hold the top squeeze for 3 seconds on the final rep."
  },
  ez_reverse_curl: {
    name: "EZ Bar Reverse Curls", equip: "EZ Bar", inc: 2.5,
    tEn: "Forearms & Brachialis",
    steps: ["Overhand grip (palms down) on the EZ bar.", "Curl up with the elbows pinned and the wrists straight.", "Lower slowly — feel the top of the forearms burn."],
    cue: "Grip the bar as hard as you can on every rep."
  },

  /* ── LEGS ─────────────────────────────── */
  heel_goblet: {
    name: "Heel-Elevated Goblet Squat", equip: "Dumbbell, Plates", inc: 2,
    tEn: "Quads (Deep Knee Bend)",
    steps: ["Heels on small plates, one dumbbell held vertically at the chest.", "Squat straight down as deep as possible, knees travelling past the toes.", "Stand up without locking out to keep tension on the quads."],
    cue: "Slow 3-second descent — this one is about quad burn, not load."
  },
  db_reverse_lunge: {
    name: "Dumbbell Reverse Lunges", equip: "Dumbbells", inc: 2,
    tEn: "Glutes & Quads | Stability",
    steps: ["Step backward into a deep lunge.", "Front shin stays nearly vertical, back knee just above the floor.", "Push through the front heel to return to standing."],
    cue: "Easier on the knees than forward lunges — control every rep."
  },
  bb_rdl: {
    name: "Barbell Romanian Deadlift", equip: "Barbell", inc: 2.5,
    tEn: "Hamstrings & Glutes",
    steps: ["Soft knees, push the hips straight back, bar sliding down the thighs.", "Lower until a deep hamstring stretch — usually just below the knees.", "Drive the hips forward and squeeze the glutes to stand."],
    cue: "Hips back like closing a car door with your butt — the back stays flat."
  },
  db_rdl: {
    name: "Dumbbell Romanian Deadlift", equip: "Dumbbells", inc: 2,
    tEn: "Hamstrings & Glutes",
    steps: ["Dumbbells in front of the thighs, knees softly bent.", "Push the hips back, keeping the dumbbells close to the legs.", "Stop at a deep hamstring stretch, then squeeze the glutes to stand."],
    cue: "Slow 3-second lowering — the stretch builds the hamstrings."
  },
  db_leg_curl: {
    name: "Dumbbell Lying Leg Curl", equip: "Dumbbell, Bench", inc: 1,
    tEn: "Hamstrings (Knee Flexion)",
    steps: ["Lie face-down on the bench, knees at the edge, a dumbbell squeezed between the feet.", "Curl the heels toward the glutes.", "Lower slowly to almost straight legs."],
    cue: "Start light — the foot grip is the limit. Hamstrings need this knee-bend work, not just hinges."
  },
  sl_calf: {
    name: "Single-Leg Dumbbell Calf Raise", equip: "Dumbbell, Plate", inc: 2,
    tEn: "Calves (Gastrocnemius)",
    steps: ["Stand on a plate or step edge on one foot, dumbbell in the same-side hand.", "Drop the heel to a deep stretch and pause 1 second.", "Rise as high as possible and squeeze for 1 second."],
    cue: "Pause at the bottom — kill the bounce and the calves finally grow."
  },
  seated_calf: {
    name: "Seated Dumbbell Calf Raise", equip: "Dumbbells, Bench", inc: 2,
    tEn: "Calves (Soleus)",
    steps: ["Sit on the bench, balls of the feet on a plate, dumbbells on the knees.", "Lower the heels to a full stretch.", "Rise as high as possible, pause, and lower slowly."],
    cue: "Bent knees shift the work to the soleus — high reps love it."
  },

  /* ── CORE & POSTURE ───────────────────── */
  russian_twist: {
    name: "Weighted Russian Twist", equip: "Dumbbell", inc: 1,
    tEn: "Obliques | Rotation",
    steps: ["Sit with knees bent, lean back slightly, feet up or down.", "Hold a dumbbell and rotate the torso side to side.", "Keep the core braced at a controlled tempo."],
    cue: "Rotate from the ribs — the dumbbell follows the chest."
  },
  dead_bug: {
    name: "Dead Bug", equip: "Bodyweight", 
    tEn: "Deep Core (Anti-Extension)",
    steps: ["Lie on your back, arms up, hips and knees at 90°.", "Slowly extend the opposite arm and leg toward the floor.", "Exhale fully, return, and switch sides — lower back glued down."],
    cue: "If the lower back lifts, shorten the range."
  },
  reverse_crunch: {
    name: "Bench Reverse Crunch", equip: "Bench", 
    tEn: "Lower Abs",
    steps: ["Lie on the floor, hands flat by your hips, knees bent 90°.", "Curl the hips off the floor, bringing the knees toward the chest.", "Lower slowly until the hips just touch down."],
    cue: "Curl the pelvis — don't just swing the legs."
  },
  lying_leg_raise: {
    name: "Lying Leg Raises", equip: "Bodyweight", 
    tEn: "Lower Abs | Hip Flexors",
    steps: ["Lie flat, hands under the glutes, legs straight.", "Raise the legs to 90° without the lower back arching.", "Lower slowly, stopping just above the floor."],
    cue: "Press the lower back into the floor the entire set."
  },
  v_ups: {
    name: "V-Ups", equip: "Bodyweight", 
    tEn: "Full Abs",
    steps: ["Lie flat, arms extended overhead.", "Lift legs and torso together, reaching hands to toes.", "Lower with control without fully relaxing."],
    cue: "Move like a closing book."
  },
  side_plank: {
    name: "Side Plank", equip: "Bodyweight", rx: ['3', '30s/side', 45], img: null,
    tEn: "Obliques & QL",
    steps: ["Forearm under the shoulder, feet stacked, body in one straight line.", "Lift the hips and hold without sagging.", "Switch sides after each hold."],
    cue: "Squeeze the glutes and push the floor away."
  },
  superman: {
    name: "Superman Holds", equip: "Bodyweight", rx: ['3', '30s', 45], 
    tEn: "Lower Back Erectors | Glutes",
    steps: ["Lie face-down, arms extended forward.", "Lift arms, chest and legs off the floor together.", "Squeeze the glutes and lower back and hold."],
    cue: "Look at the floor to keep the neck neutral."
  },
  neck_flex: {
    name: "Neck Flexion", equip: "Bodyweight", 
    tEn: "Deep Neck Flexors",
    steps: ["Lie on your back on the bench, head just off the edge.", "Tuck the chin and lift the head toward the chest.", "Lower slowly — builds a stronger, more resilient neck."],
    cue: "Very slow, very controlled — never jerk the neck."
  },
  prone_neck: {
    name: "Prone Neck Extensions", equip: "Bodyweight", 
    tEn: "Neck Extensors",
    steps: ["Lie face-down on the bench, head just off the edge.", "Lift the head until level with the spine.", "Hold briefly and lower with control."],
    cue: "The antidote to phone neck — gentle and controlled."
  },
  /* ── HOME-GYM EXTRAS (swap options) ─── */
  pushup: {
    name: "Push-Ups", equip: "Bodyweight", fig: 'deficit_pushup', rx: ['3', '8-15', 75],
    tEn: "Chest | Front Delts, Triceps",
    steps: ["Hands just wider than the shoulders, body in one straight line.", "Lower until the chest is a fist above the floor.", "Push the floor away and lock out."],
    cue: "Glutes and abs tight — the hips move with the chest."
  },
  close_pushup: {
    name: "Close-Grip Push-Ups", equip: "Bodyweight", fig: 'deficit_pushup', rx: ['3', '8-15', 75],
    tEn: "Triceps | Chest",
    steps: ["Hands under the shoulders, elbows pointing back.", "Lower with the elbows brushing your ribs.", "Press up and squeeze the triceps at the top."],
    cue: "Elbows stay tucked the whole way."
  },
  db_standing_press: {
    name: "Standing Dumbbell Shoulder Press", equip: "Dumbbells", inc: 2,
    tEn: "Front & Side Delts | Triceps",
    steps: ["Stand tall, dumbbells at shoulder height, palms forward.", "Press straight up until the arms are nearly locked.", "Lower under control back to the shoulders."],
    cue: "Squeeze glutes and abs — no leaning back."
  },
  arnold_press: {
    name: "Seated Arnold Press", equip: "Dumbbells, Bench", fig: 'db_seated_press', inc: 2,
    tEn: "Front & Side Delts | Triceps",
    steps: ["Sit upright, dumbbells in front of the face, palms facing you.", "Rotate the palms forward as you press up.", "Reverse the rotation on the way down."],
    cue: "Smooth rotation — no jerking at the bottom."
  },
  ez_upright_row: {
    name: "EZ Bar Upright Row", equip: "EZ Bar", inc: 2.5,
    tEn: "Side Delts | Traps",
    steps: ["Hold the EZ bar in front of the thighs, hands shoulder-width.", "Pull up leading with the elbows to chest height.", "Lower slowly to full arm length."],
    cue: "Elbows above the hands, stop at chest height."
  },
  db_upright_row: {
    name: "Dumbbell Upright Row", equip: "Dumbbells", inc: 1,
    tEn: "Side Delts | Traps",
    steps: ["Dumbbells in front of the thighs, palms facing you.", "Pull up leading with the elbows to chest height.", "Lower slowly to full arm length."],
    cue: "Elbows lead, wrists stay relaxed."
  },
  incline_y_raise: {
    name: "Incline Y-Raise", equip: "Dumbbells, Bench", fig: 'cs_rear_fly', inc: 1,
    tEn: "Rear Delts & Lower Traps | Posture",
    steps: ["Lie chest-down on the incline bench, light dumbbells hanging.", "Raise the arms up and out into a Y, thumbs up.", "Pause, then lower slowly."],
    cue: "Very light — feel it between the shoulder blades."
  },
  db_curl: {
    name: "Alternating Dumbbell Curl", equip: "Dumbbells", fig: 'db_hammer', inc: 1,
    tEn: "Biceps",
    steps: ["Stand tall, dumbbells at your sides, palms forward.", "Curl one arm up while the elbow stays pinned.", "Lower slowly, then curl the other arm."],
    cue: "No swinging — the elbows never move forward."
  },
  ez_row: {
    name: "EZ Bar Bent-Over Row", equip: "EZ Bar", fig: 'bb_row', inc: 2.5,
    tEn: "Mid Back & Lats | Rear Delts",
    steps: ["Hinge to about 45°, EZ bar at arm's length.", "Row to the belly button, elbows driving back.", "Lower to a full stretch with control."],
    cue: "Shorter than a barbell — easy in a small room."
  },
  db_goblet_squat: {
    name: "Goblet Squat", equip: "Dumbbell", fig: 'heel_goblet', inc: 2,
    tEn: "Quads & Glutes",
    steps: ["Hold one dumbbell vertically against your chest, feet shoulder-width.", "Sit down between your heels, chest tall.", "Drive up through the whole foot."],
    cue: "Elbows inside the knees at the bottom."
  },
  db_squat: {
    name: "Dumbbell Squat (at sides)", equip: "Dumbbells", fig: 'heel_goblet', inc: 2,
    tEn: "Quads & Glutes",
    steps: ["Dumbbells hanging at your sides, feet shoulder-width.", "Squat down with a tall chest until thighs are parallel.", "Stand up through the whole foot."],
    cue: "Lets you go heavier than a goblet squat once grip allows."
  },
  db_split_squat: {
    name: "Dumbbell Split Squat", equip: "Dumbbells", fig: 'db_reverse_lunge', inc: 2,
    tEn: "Quads & Glutes | Balance",
    steps: ["Take a long stride stance, dumbbells at your sides.", "Drop the back knee straight down toward the floor.", "Push through the front foot. Finish all reps, then switch."],
    cue: "Feet stay planted — no stepping, perfect for tight spaces."
  },
  db_glute_bridge: {
    name: "Dumbbell Glute Bridge (floor)", equip: "Dumbbell", fig: 'bridge', inc: 2,
    tEn: "Glutes | Hamstrings",
    steps: ["Lie on the floor, knees bent, a dumbbell resting on your hips.", "Drive through the heels until hips and knees line up.", "Squeeze the glutes for 2 seconds, lower slowly."],
    cue: "All on the floor — no bench needed."
  },
  sl_glute_bridge: {
    name: "Single-Leg Glute Bridge", equip: "Bodyweight", fig: 'bridge', rx: ['3', '10/leg', 60],
    tEn: "Glutes | Hamstrings",
    steps: ["Lie on the floor, one foot planted, the other leg raised.", "Drive through the planted heel to lift the hips.", "Lower slowly. Finish the side, then switch."],
    cue: "Keep the hips level — don't let one side drop."
  },
  db_calf: {
    name: "Standing Dumbbell Calf Raise", equip: "Dumbbells", fig: 'sl_calf', inc: 2,
    tEn: "Calves",
    steps: ["Stand on both feet holding dumbbells at your sides.", "Rise as high as possible onto the toes.", "Lower slowly to a full stretch."],
    cue: "Pause at the top and the bottom."
  },
  db_crunch: {
    name: "Dumbbell Floor Crunch", equip: "Dumbbell", fig: 'weighted_crunch', inc: 1,
    tEn: "Upper Abs",
    steps: ["Lie on the floor, knees bent, a dumbbell held on the chest.", "Curl the ribs toward the hips.", "Lower slowly without resting the head."],
    cue: "Round the spine — don't just lift the head."
  },
  plank: {
    name: "Plank", equip: "Bodyweight", fig: 'rkc_plank', rx: ['3', '30-45s', 45],
    tEn: "Deep Core",
    steps: ["Forearms under the shoulders, body in one straight line.", "Squeeze glutes and abs hard.", "Breathe and hold."],
    cue: "Pull elbows toward toes for a harder plank."
  },
  hollow_hold: {
    name: "Hollow Body Hold", equip: "Bodyweight", rx: ['3', '20-30s', 45],
    tEn: "Full Abs",
    steps: ["Lie on your back, arms overhead, legs straight.", "Lift arms, shoulders and legs a few inches off the floor.", "Press the lower back down and hold."],
    cue: "Bend the knees if the lower back lifts."
  },
  bicycle: {
    name: "Bicycle Crunches", equip: "Bodyweight", rx: ['3', '12/side', 45],
    tEn: "Obliques | Abs",
    steps: ["Lie on your back, hands by the ears, legs up.", "Bring one elbow toward the opposite knee as the other leg extends.", "Alternate slowly."],
    cue: "Slow and controlled beats fast."
  },
  bird_dog: {
    name: "Bird-Dog", equip: "Bodyweight", rx: ['2', '8/side', 45],
    tEn: "Lower Back & Core | Posture",
    steps: ["On hands and knees, back flat.", "Reach one arm forward and the opposite leg back.", "Hold 2 seconds, return, switch sides."],
    cue: "Hips stay level — imagine a glass of water on your back."
  },
  db_sa_press: {
    name: "Single-Arm Standing Dumbbell Press", equip: "Dumbbell", fig: 'db_standing_press', inc: 2,
    tEn: "Front & Side Delts | Core",
    steps: ["Stand tall, one dumbbell at shoulder height.", "Press straight up without leaning sideways.", "Lower slowly. Finish the side, then switch."],
    cue: "Brace the abs — your core fights the lean."
  },
  ez_oh_tri: {
    name: "Seated EZ Bar Overhead Extension", equip: "EZ Bar, Bench", fig: 'db_oh_tri', inc: 2.5,
    tEn: "Triceps Long Head",
    steps: ["Sit upright, EZ bar overhead with a narrow grip.", "Lower it behind your head, elbows pointing up.", "Extend back up without flaring the elbows."],
    cue: "Elbows stay close to the head."
  },
  db_skull: {
    name: "Dumbbell Lying Triceps Extension", equip: "Dumbbells, Bench", fig: 'ez_skull', inc: 1,
    tEn: "Triceps",
    steps: ["Lie on the bench, dumbbells over the shoulders, palms facing.", "Bend only the elbows to lower them beside your head.", "Extend back up."],
    cue: "Upper arms stay still — only the forearms move."
  },
  db_sumo_squat: {
    name: "Dumbbell Sumo Squat", equip: "Dumbbell", fig: 'heel_goblet', inc: 2,
    tEn: "Glutes & Inner Thighs | Quads",
    steps: ["Wide stance, toes out, one dumbbell hanging between the legs.", "Sit straight down, knees pushing out.", "Stand up squeezing the glutes."],
    cue: "Chest tall, knees follow the toes."
  },
  db_front_squat: {
    name: "Dumbbell Front Squat", equip: "Dumbbells", fig: 'heel_goblet', inc: 2,
    tEn: "Quads | Glutes",
    steps: ["Rest two dumbbells on the front of your shoulders.", "Squat down with an upright torso.", "Drive up through the whole foot."],
    cue: "Elbows high so the dumbbells stay put."
  },
  sl_db_rdl: {
    name: "Single-Leg Dumbbell RDL", equip: "Dumbbell", fig: 'db_rdl', inc: 1,
    tEn: "Hamstrings & Glutes | Balance",
    steps: ["Stand on one leg, dumbbell in the opposite hand.", "Hinge forward as the free leg reaches back.", "Return to standing. Finish the side, then switch."],
    cue: "Hips stay square to the floor."
  },
  ez_rdl: {
    name: "EZ Bar Romanian Deadlift", equip: "EZ Bar", fig: 'bb_rdl', inc: 2.5,
    tEn: "Hamstrings & Glutes",
    steps: ["Hold the EZ bar at the thighs, knees soft.", "Push the hips back, bar sliding down the legs.", "Stop at a deep hamstring stretch, then stand."],
    cue: "Shorter bar, same hinge — handy in a small room."
  },
  bw_calf: {
    name: "Bodyweight Calf Raise", equip: "Bodyweight", fig: 'sl_calf', rx: ['3', '20-25', 30],
    tEn: "Calves",
    steps: ["Stand on both feet, hand on a wall for balance.", "Rise as high as possible onto the toes.", "Lower slowly to the floor."],
    cue: "Slow reps — 2 seconds up, 2 seconds down."
  },
  chin_tuck: {
    name: "Chin Tucks", equip: "Bodyweight", fig: 'neck_flex', rx: ['2', '12-15', 30],
    tEn: "Deep Neck Flexors | Posture",
    steps: ["Stand or sit tall, eyes level.", "Glide the chin straight back, making a double chin.", "Hold 3 seconds and release."],
    cue: "Move straight back — don't tilt the head down."
  },
  neck_iso: {
    name: "Hand-Resisted Neck Holds", equip: "Bodyweight", fig: 'neck_flex', rx: ['2', '4 × 10s', 30],
    tEn: "Neck (all directions)",
    steps: ["Place a hand on your forehead and push the head into it.", "Hold 10 seconds without letting the head move.", "Repeat on the back and both sides."],
    cue: "Gentle pressure, steady breathing."
  }
};

const PROGRAM = [
    { day: "Saturday", id: 6, focus: "PUSH B — SHOULDERS", rows: [
      ['db_seated_press',  'main',    '4', '6-10',     120],
      ['db_incline_press', 'main',    '3', '8-12',     120],
      ['db_lateral',       'main',    '4', '12-20',     60],
      ['ez_cgbp',          'main',    '3', '8-10',     120],
      ['db_oh_tri',        'bonus',   '3', '10-15',     75],
      ['deficit_pushup',   'bonus',   '2', 'AMRAP',     90],
      ['plank',            'abs',     '3', '30-45s',    45],
      ['scap_pushup',      'posture', '2', '12-15',     45]
    ]},
    { day: "Sunday", id: 0, focus: "PULL B — THICKNESS", rows: [
      ['bb_deadlift',      'main',    '3', '4-6',      180],
      ['pendlay_row',      'main',    '3', '6-8',      150],
      ['cs_db_row',        'main',    '3', '10-12',     90],
      ['bb_shrug',         'bonus',   '3', '10-12',     75],
      ['cs_rear_fly',      'bonus',   '3', '15-20',     60],
      ['db_hammer',        'bonus',   '3', '10-12',     60],
      ['ez_reverse_curl',  'bonus',   '2', '12-15',     60],
      ['db_crunch',        'abs',     '3', '12-15',     60]
    ]},
    { day: "Monday", id: 1, focus: "LEGS A — QUADS", rows: [
      ['db_goblet_squat',  'main',    '4', '8-12',     120],
      ['db_split_squat',   'main',    '3', '8-10/leg',  90],
      ['heel_goblet',      'main',    '3', '12-15',     90],
      ['db_leg_curl',      'bonus',   '3', '10-15',     75],
      ['sl_calf',          'bonus',   '4', '10-15/leg', 45],
      ['reverse_crunch',   'abs',     '3', '12-15',     45],
      ['neck_flex',        'posture', '2', '15-20',     45]
    ]},
    { day: "Tuesday", id: 2, focus: "PUSH A — CHEST", rows: [
      ['db_bench',         'main',    '4', '6-10',     150],
      ['db_incline_press', 'main',    '3', '8-12',     120],
      ['db_seated_press',  'main',    '3', '8-12',     120],
      ['db_fly',           'bonus',   '3', '12-15',     75],
      ['db_seated_lateral','bonus',   '3', '15-20',     60],
      ['ez_skull',         'bonus',   '3', '8-12',      90],
      ['dead_bug',         'abs',     '3', '10/side',   45],
      ['wall_angel',       'posture', '2', '12-15',     45]
    ]},
    { day: "Wednesday", id: 3, focus: "PULL A — WIDTH", rows: [
      ['bb_row',           'main',    '4', '6-10',     150],
      ['db_row',           'main',    '3', '10-12/arm', 90],
      ['db_pullover',      'main',    '3', '10-15',     90],
      ['db_rear_raise',    'bonus',   '3', '15-20',     60],
      ['ez_curl',          'bonus',   '3', '8-12',      75],
      ['db_incline_curl',  'bonus',   '3', '10-12',     60],
      ['v_ups',            'abs',     '3', '10-15',     45],
      ['superman',         'posture', '3', '30s',       45]
    ]},
    { day: "Thursday", id: 4, focus: "LEGS B — POSTERIOR", rows: [
      ['bb_rdl',           'main',    '4', '6-10',     150],
      ['db_squat',         'main',    '3', '10-12',    120],
      ['db_glute_bridge',  'main',    '3', '10-15',     90],
      ['db_reverse_lunge', 'bonus',   '3', '10/leg',    90],
      ['db_leg_curl',      'bonus',   '3', '12-15',     60],
      ['seated_calf',      'bonus',   '4', '15-20',     45],
      ['russian_twist',    'abs',     '3', '12/side',   45],
      ['prone_neck',       'posture', '2', '15-20',     45]
    ]},
    { day: "Friday", id: 5, focus: "REST" }
];

/* Swap groups: same muscle, your equipment only, easiest first.
   A slot's group is the first group that lists its original exercise.
   rx = default [sets, reps, rest] for a swapped-in exercise (an exercise's own rx wins). */
const FAMILIES = [
  { id: 'chest',      rx: ['3', '8-12', 90],    keys: ['pushup', 'db_bench', 'db_incline_press', 'db_fly', 'db_incline_fly', 'deficit_pushup'] },
  { id: 'press',      rx: ['3', '8-12', 90],    keys: ['db_seated_press', 'db_standing_press', 'arnold_press', 'db_sa_press', 'db_incline_press'] },
  { id: 'side_delts', rx: ['3', '12-15', 60],   keys: ['db_lateral', 'db_seated_lateral', 'db_upright_row', 'ez_upright_row'] },
  { id: 'rear_delts', rx: ['3', '12-20', 60],   keys: ['db_rear_raise', 'cs_rear_fly', 'incline_y_raise', 'scap_pushup'] },
  { id: 'triceps',    rx: ['3', '10-12', 75],   keys: ['db_oh_tri', 'close_pushup', 'ez_oh_tri', 'db_skull', 'ez_skull', 'ez_cgbp'] },
  { id: 'back',       rx: ['3', '8-12', 90],    keys: ['db_row', 'cs_db_row', 'ez_row', 'bb_row', 'db_pullover', 'pendlay_row'] },
  { id: 'hinge',      rx: ['3', '8-10', 120],   keys: ['db_rdl', 'bb_rdl', 'ez_rdl', 'sl_db_rdl', 'bb_deadlift'] },
  { id: 'traps',      rx: ['3', '10-15', 60],   keys: ['db_shrug', 'bb_shrug', 'db_upright_row', 'ez_upright_row'] },
  { id: 'biceps',     rx: ['3', '10-12', 60],   keys: ['db_curl', 'db_hammer', 'ez_curl', 'db_conc_curl', 'db_incline_curl', 'ez_reverse_curl'] },
  { id: 'quads',      rx: ['3', '10-12', 90],   keys: ['db_goblet_squat', 'db_squat', 'db_split_squat', 'db_reverse_lunge', 'db_sumo_squat', 'db_front_squat', 'heel_goblet'] },
  { id: 'hamstrings', rx: ['3', '10-12', 75],   keys: ['db_leg_curl', 'db_rdl', 'sl_glute_bridge', 'ez_rdl', 'sl_db_rdl', 'bb_rdl'] },
  { id: 'glutes',     rx: ['3', '10-15', 75],   keys: ['db_glute_bridge', 'sl_glute_bridge', 'db_sumo_squat', 'db_reverse_lunge', 'db_rdl'] },
  { id: 'calves',     rx: ['4', '12-20', 45],   keys: ['bw_calf', 'db_calf', 'sl_calf', 'seated_calf'] },
  { id: 'abs',        rx: ['3', '10-15', 45],   keys: ['dead_bug', 'db_crunch', 'reverse_crunch', 'plank', 'lying_leg_raise', 'hollow_hold', 'v_ups'] },
  { id: 'obliques',   rx: ['3', '12/side', 45], keys: ['side_plank', 'russian_twist', 'bicycle', 'dead_bug'] },
  { id: 'posture',    rx: ['2', '12-15', 45],   keys: ['superman', 'wall_angel', 'scap_pushup', 'bird_dog'] },
  { id: 'neck',       rx: ['2', '15-20', 45],   keys: ['chin_tuck', 'neck_flex', 'prone_neck', 'neck_iso', 'wall_angel'] }
];
