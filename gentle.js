/* Gentle home program (Arabic). Bodyweight only, low impact, standing or on all fours,
   chair or wall support for balance. Program changes by stage (1–9). */
const GENTLE_LIB = {
  warmup: {
    name: 'إحماء لطيف', en: 'gentle full body warm up', t: 'تحريك الجسم كله', fig: 'g_warmup',
    steps: ['ميلي رأسكِ بهدوء يميناً ويساراً، ثم لفّي الكتفين للخلف.', 'امشي في المكان مع أرجحة خفيفة للذراعين.', 'تنفّسي ببطء وعمق طوال الوقت.'],
    cue: 'ابدئي بهدوء — الهدف تدفئة الجسم وليس التعب.'
  },
  step_jacks: {
    name: 'خطوات جانبية مع رفع الذراعين', en: 'low impact step jacks', t: 'تنشيط القلب والتنسيق', fig: 'g_jacks',
    steps: ['اخطي بقدم واحدة للجانب مع رفع الذراعين.', 'ارجعي للمنتصف وكرري للجهة الأخرى.', 'بدون قفز — خطوات هادئة ومريحة.'],
    cue: 'إيقاع مريح تقدرين معه على الكلام بسهولة.'
  },
  twist: {
    name: 'لفّ خفيف للكتفين وقوفاً', en: 'standing torso rotation', t: 'مرونة أعلى الظهر', fig: 'g_twist',
    steps: ['قفي والقدمان بعرض الكتفين والركبتان لينتان.', 'لفّي الكتفين ببطء لجهة ثم للأخرى.', 'حركة صغيرة ومريحة بدون أي ضغط.'],
    cue: 'حركة ناعمة من الكتفين — لا تلفّي بقوة.'
  },
  wall_pushup: {
    name: 'ضغط على الحائط', en: 'wall push up', t: 'الصدر والكتفان والذراعان', fig: 'g_wall_pushup',
    steps: ['ضعي يديكِ على الحائط بمستوى الكتفين وبعرضهما.', 'اثني المرفقين وقرّبي صدركِ من الحائط.', 'ادفعي ببطء للرجوع.'],
    cue: 'جسمكِ خط مستقيم من الرأس للكعبين.'
  },
  arm_circles: {
    name: 'دوائر الذراعين', en: 'arm circles', t: 'الكتفان', fig: 'g_arm_circles',
    steps: ['مدّي ذراعيكِ للجانبين بمستوى الكتفين.', 'ارسمي دوائر صغيرة للأمام ١٠ مرات.', 'ثم ١٠ دوائر للخلف.'],
    cue: 'الكتفان بعيدان عن الأذنين.'
  },
  wall_angel: {
    name: 'ملائكة الحائط', en: 'wall angels', t: 'استقامة الظهر والكتفين', fig: 'wall_angel',
    steps: ['قفي وظهركِ ورأسكِ ملاصقان للحائط.', 'ارفعي الذراعين على الحائط للأعلى ببطء.', 'انزلي بهما للأسفل مع بقاء التلامس.'],
    cue: 'ممتاز لتعديل القوام — حركة بطيئة جداً.'
  },
  doorway: {
    name: 'إطالة الصدر عند الباب', en: 'doorway chest stretch', t: 'فتح الصدر والكتفين', fig: 'g_doorway',
    steps: ['ضعي ساعديكِ على إطار الباب بزاوية قائمة.', 'اخطي خطوة صغيرة للأمام حتى تشعري بإطالة مريحة.', 'اثبتي وتنفّسي بهدوء.'],
    cue: 'إطالة مريحة فقط — بدون أي اهتزاز.'
  },
  hand_press: {
    name: 'ضغط الكفّين جلوساً', en: 'seated palm press chest', t: 'الصدر والذراعان', fig: 'g_hand_press',
    steps: ['اجلسي مستقيمة وضعي الكفّين معاً أمام الصدر.', 'اضغطي الكفّين ببعض بقوة مريحة.', 'اثبتي واستمري في التنفس، ثم ارتاحي.'],
    cue: 'لا تحبسي نفَسكِ أبداً أثناء الضغط.'
  },
  chair_squat: {
    name: 'الجلوس والقيام من الكرسي', en: 'chair sit to stand squat', t: 'الأفخاذ والأرداف', fig: 'g_chair_squat',
    steps: ['قفي أمام كرسي ثابت والقدمان بعرض الكتفين.', 'انزلي ببطء حتى تلمسي الكرسي بخفة.', 'اضغطي بكعبيكِ وقومي.'],
    cue: 'الركبتان في اتجاه أصابع القدم والصدر مرفوع.'
  },
  calf: {
    name: 'رفع الكعبين مع الاستناد', en: 'calf raises with chair support', t: 'السمانة والكاحلان', fig: 'g_calf',
    steps: ['قفي خلف كرسي وامسكي ظهره.', 'ارتفعي على أطراف أصابعكِ ببطء.', 'انزلي بهدوء.'],
    cue: 'يساعد على الدورة الدموية في الساقين.'
  },
  balance: {
    name: 'الوقوف على قدم واحدة', en: 'single leg balance with chair', t: 'التوازن', fig: 'g_balance',
    steps: ['قفي بجانب حائط أو كرسي ويدكِ قريبة منه.', 'ارفعي قدماً واحدة قليلاً عن الأرض.', 'اثبتي ثم بدّلي القدم.'],
    cue: 'امسكي الكرسي في أي لحظة تشعرين فيها بعدم ثبات.'
  },
  side_leg: {
    name: 'رفع الساق جانباً', en: 'standing side leg raise chair', t: 'جانب الأرداف والحوض', fig: 'g_side_leg',
    steps: ['قفي وامسكي ظهر كرسي.', 'ارفعي ساقاً واحدة للجانب ببطء.', 'انزلي بتحكم وكرري ثم بدّلي.'],
    cue: 'الجذع ثابت ومستقيم — الحركة من الحوض فقط.'
  },
  wall_sit: {
    name: 'الجلوس على الحائط', en: 'wall sit', t: 'الأفخاذ', fig: 'g_wall_sit',
    steps: ['اسندي ظهركِ على الحائط.', 'انزلي قليلاً كأنكِ تجلسين على كرسي عالٍ.', 'اثبتي وتنفّسي ثم اصعدي.'],
    cue: 'نزول بسيط يكفي — لا تنزلي كثيراً.'
  },
  bird_dog: {
    name: 'الطائر والكلب', en: 'bird dog exercise', t: 'ثبات الظهر والبطن', fig: 'bird_dog',
    steps: ['انزلي على يديكِ وركبتيكِ على سجادة.', 'مدّي ذراعاً والساق المعاكسة ببطء.', 'اثبتي ثانيتين ثم بدّلي.'],
    cue: 'الظهر مستوٍ والحوض ثابت.'
  },
  rainbow: {
    name: 'قوس الساق', en: 'quadruped rainbow leg', t: 'الأرداف وثبات الحوض', fig: 'g_rainbow',
    steps: ['على يديكِ وركبتيكِ، مدّي ساقاً للخلف.', 'ارسمي بقدمكِ نصف دائرة من جهة للأخرى.', 'كرري ثم بدّلي الساق.'],
    cue: 'حركة هادئة من الحوض بدون لفّ الجذع.'
  },
  march: {
    name: 'المشي في المكان مع رفع الركبة', en: 'marching in place', t: 'تنشيط القلب والتوازن', fig: 'g_warmup',
    steps: ['قفي مستقيمة بجانب كرسي.', 'ارفعي ركبة ثم الأخرى بهدوء.', 'حرّكي ذراعيكِ مع الخطوات.'],
    cue: 'ارفعي الركبة لارتفاع مريح فقط.'
  },
  mini_squat: {
    name: 'نصف قرفصاء مع الاستناد', en: 'supported mini squat', t: 'الأفخاذ والأرداف', fig: 'g_chair_squat',
    steps: ['امسكي ظهر كرسي ثابت بيديكِ.', 'انزلي قليلاً كأنكِ تجلسين.', 'ارجعي للوقوف ببطء.'],
    cue: 'نزول بسيط ومريح — الكرسي للأمان.'
  },
  arm_raise: {
    name: 'رفع الذراعين للأعلى', en: 'overhead arm raises', t: 'الكتفان وأعلى الظهر', fig: 'press_prep',
    steps: ['قفي مستقيمة والذراعان بجانبكِ.', 'ارفعيهما ببطء من الجانبين حتى فوق الرأس.', 'انزلي بهدوء مع الزفير.'],
    cue: 'شهيق مع الرفع وزفير مع النزول.'
  },
  wall_press_hold: {
    name: 'ثبات الضغط على الحائط', en: 'wall plank hold', t: 'الصدر والكتفان والثبات', fig: 'g_wall_pushup',
    steps: ['ضعي يديكِ على الحائط بمستوى الكتفين.', 'اميلي قليلاً للأمام والجسم مستقيم.', 'اثبتي وتنفّسي بهدوء.'],
    cue: 'لا تحبسي نفَسكِ — تنفّس هادئ ومستمر.'
  }
};

/* Extra moves (all standing, seated, side or on all fours unless noted). */
Object.assign(GENTLE_LIB, {
  cat_cow: {
    name: 'القطة والجمل', en: 'gentle cat cow stretch', t: 'مرونة الظهر وراحة أسفل الظهر', fig: 'g_catcow',
    steps: ['انزلي على يديكِ وركبتيكِ، اليدان تحت الكتفين والركبتان تحت الحوض.', 'مع الزفير قوّسي ظهركِ للأعلى وانظري للأسفل.', 'مع الشهيق ارجعي ببطء لظهر مستقيم — بدون ما تنزلي بطنكِ كثيراً.'],
    cue: 'حركة بطيئة مع النفَس — تريح أسفل الظهر جداً.'
  },
  wall_tilt: {
    name: 'إمالة الحوض على الحائط', en: 'standing pelvic tilt against wall', t: 'أسفل الظهر والبطن', fig: 'g_wall_tilt',
    steps: ['قفي وظهركِ على الحائط والركبتان لينتان.', 'اضغطي أسفل ظهركِ على الحائط بشدّ خفيف لعضلات البطن.', 'اثبتي ثانيتين ثم أرخي.'],
    cue: 'حركة صغيرة جداً من الحوض — بدون حبس النفَس.'
  },
  butterfly: {
    name: 'جلسة الفراشة', en: 'seated butterfly stretch', t: 'فتح الحوض والفخذين من الداخل', fig: 'g_butterfly',
    steps: ['اجلسي على الأرض وظهركِ مسنود على الحائط أو وسادة.', 'ضمّي باطن القدمين معاً واتركي الركبتين تنزلان للجانبين.', 'تنفّسي بهدوء واتركي الركبتين ترتخيان وحدهما.'],
    cue: 'لا تضغطي على الركبتين بيديكِ — إطالة مريحة فقط.'
  },
  pelvic_floor: {
    name: 'تمرين عضلات قاع الحوض', en: 'pelvic floor exercises', t: 'عضلات قاع الحوض', fig: 'g_breath',
    steps: ['اجلسي مستقيمة على كرسي والقدمان على الأرض.', 'شدّي عضلات قاع الحوض للداخل وللأعلى كأنكِ توقفين البول.', 'اثبتي ٥ ثوانٍ ثم أرخي تماماً ٥ ثوانٍ.'],
    cue: 'استمري في التنفّس — البطن والأرداف مرتخيان.'
  },
  breathing: {
    name: 'تنفّس عميق', en: 'deep belly breathing relaxation', t: 'استرخاء وتنفّس', fig: 'g_breath',
    steps: ['اجلسي مرتاحة وضعي يديكِ على بطنكِ.', 'خذي شهيقاً بطيئاً من الأنف ٤ ثوانٍ.', 'أخرجي الزفير ببطء من الفم ٦ ثوانٍ.'],
    cue: 'كتفان مرتخيان — هدوء تام.'
  },
  shoulder_rolls: {
    name: 'لفّ الكتفين', en: 'shoulder rolls', t: 'الكتفان وأعلى الظهر', fig: 'g_shoulder_rolls',
    steps: ['قفي أو اجلسي مستقيمة والذراعان مرتخيان.', 'ارفعي الكتفين لأعلى ثم للخلف ثم للأسفل في دائرة بطيئة.', 'كرري للأمام بعد ذلك.'],
    cue: 'دوائر كبيرة وبطيئة — يفك شدّ الرقبة.'
  },
  seated_march: {
    name: 'رفع الركبة جلوساً', en: 'seated marching exercise', t: 'الفخذان والدورة الدموية', fig: 'g_seated_march',
    steps: ['اجلسي على كرسي ثابت وظهركِ مستقيم.', 'ارفعي ركبة قليلاً ثم أنزليها.', 'بدّلي الركبة بإيقاع هادئ.'],
    cue: 'ارفعي لارتفاع مريح فقط.'
  },
  side_stretch: {
    name: 'إطالة جانبية وقوفاً', en: 'standing side stretch', t: 'جانبا الجذع', fig: 'g_side_stretch',
    steps: ['قفي والقدمان بعرض الحوض.', 'ارفعي ذراعاً فوق رأسكِ وميلي قليلاً للجهة الأخرى.', 'اثبتي وتنفّسي ثم بدّلي.'],
    cue: 'ميل خفيف — بدون لفّ الجذع.'
  },
  hip_circles: {
    name: 'دوائر الحوض', en: 'standing hip circles', t: 'مرونة الحوض وأسفل الظهر', fig: 'g_hip_circles',
    steps: ['قفي والقدمان أوسع قليلاً من الحوض ويداكِ على وسطكِ.', 'حرّكي الحوض في دائرة بطيئة.', 'كرري ثم اعكسي الاتجاه.'],
    cue: 'حركة ناعمة ومريحة — ممكن تمسكي كرسي.'
  },
  bridge: {
    name: 'الجسر', en: 'glute bridge', t: 'الأرداف وأسفل الظهر', fig: 'bridge',
    steps: ['استلقي على ظهركِ والركبتان مثنيتان والقدمان على الأرض.', 'ارفعي الحوض ببطء حتى يستقيم الجسم من الكتفين للركبتين.', 'انزلي بهدوء.'],
    cue: 'دقائق قليلة فقط على الظهر — قومي لو حسيتِ بدوخة.'
  }
});

/* Program by stage (1–9). Rows: [key, type, sets, reps, restSec, optional?]. */
const G = (k, ty, s, r, rest, opt) => [k, ty, s, r, rest, opt ? 1 : 0];
const GENTLE_TIERS = {
  // Stages 1–3
  a: {
    6: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('chair_squat', 'main', 3, '١٠–١٢', 60), G('side_leg', 'main', 2, '١٠ لكل ساق', 45), G('calf', 'main', 2, '١٥', 45),
        G('bridge', 'core', 2, '١٠', 45), G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('wall_sit', 'bonus', 2, '٢٠ ثانية', 60, 1), G('rainbow', 'bonus', 2, '٨ لكل ساق', 45, 1)],
    1: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('wall_pushup', 'main', 3, '١٠–١٢', 60), G('arm_raise', 'main', 2, '١٢', 30), G('wall_angel', 'posture', 2, '١٠', 45),
        G('arm_circles', 'main', 2, '٢٠ دائرة', 30), G('doorway', 'stretch', 2, '٣٠ ثانية', 20), G('hand_press', 'bonus', 2, '١٥ ثانية', 30, 1), G('side_stretch', 'stretch', 1, '٢٠ ثانية لكل جهة', 15, 1)],
    3: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('step_jacks', 'main', 2, '٣٠ خطوة', 45), G('balance', 'main', 2, '٢٠ ثانية لكل قدم', 30), G('bird_dog', 'core', 2, '٨ لكل جهة', 45),
        G('cat_cow', 'core', 2, '٨', 30), G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('twist', 'stretch', 2, '١٠ لكل جهة', 20, 1), G('breathing', 'stretch', 1, '٢ دقيقة', 0, 1)],
    5: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('chair_squat', 'main', 3, '١٠', 60), G('wall_pushup', 'main', 2, '١٠–١٢', 60), G('bird_dog', 'core', 2, '٦ لكل جهة', 45),
        G('calf', 'bonus', 2, '١٥', 45), G('wall_angel', 'posture', 2, '١٠', 45), G('march', 'bonus', 2, '١ دقيقة', 30, 1), G('doorway', 'stretch', 1, '٣٠ ثانية', 20, 1)]
  },
  // Stages 4–5: nothing lying on the back from here on; no twisting.
  b: {
    6: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('chair_squat', 'main', 3, '١٠–١٢', 60), G('side_leg', 'main', 2, '١٠ لكل ساق', 45), G('calf', 'main', 2, '١٥', 45),
        G('wall_tilt', 'core', 2, '١٠', 30), G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('wall_sit', 'bonus', 2, '١٥ ثانية', 60, 1), G('rainbow', 'bonus', 2, '٨ لكل ساق', 45, 1)],
    1: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('wall_pushup', 'main', 3, '١٠–١٢', 60), G('arm_raise', 'main', 2, '١٢', 30), G('wall_angel', 'posture', 2, '١٠', 45),
        G('arm_circles', 'main', 2, '٢٠ دائرة', 30), G('doorway', 'stretch', 2, '٣٠ ثانية', 20), G('hand_press', 'bonus', 2, '١٥ ثانية', 30, 1), G('side_stretch', 'stretch', 1, '٢٠ ثانية لكل جهة', 15, 1)],
    3: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('step_jacks', 'main', 2, '٢٠ خطوة', 45), G('balance', 'main', 2, '١٥ ثانية لكل قدم', 30), G('bird_dog', 'core', 2, '٦ لكل جهة', 45),
        G('cat_cow', 'core', 2, '٨', 30), G('hip_circles', 'stretch', 2, '١٠ لكل اتجاه', 20), G('shoulder_rolls', 'posture', 1, '١٠ للخلف و١٠ للأمام', 15, 1), G('breathing', 'stretch', 1, '٢ دقيقة', 0, 1)],
    5: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('chair_squat', 'main', 3, '١٠', 60), G('wall_pushup', 'main', 2, '١٠', 60), G('bird_dog', 'core', 2, '٦ لكل جهة', 45),
        G('calf', 'bonus', 2, '١٥', 45), G('wall_tilt', 'core', 2, '١٠', 30), G('march', 'bonus', 2, '١ دقيقة', 30, 1), G('butterfly', 'stretch', 1, '٣٠ ثانية', 20, 1)]
  },
  // Stage 6: less volume; marching instead of side steps; no one-leg balance.
  c: {
    6: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('chair_squat', 'main', 2, '١٠', 60), G('side_leg', 'main', 2, '١٠ لكل ساق', 45), G('calf', 'main', 2, '١٢–١٥', 45),
        G('wall_tilt', 'core', 2, '١٠', 30), G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('wall_sit', 'bonus', 2, '١٥ ثانية', 60, 1), G('butterfly', 'stretch', 1, '٣٠ ثانية', 20, 1)],
    1: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('wall_pushup', 'main', 2, '١٠–١٢', 60), G('arm_raise', 'main', 2, '١٠–١٢', 30), G('wall_angel', 'posture', 2, '١٠', 45),
        G('shoulder_rolls', 'posture', 1, '١٠ للخلف و١٠ للأمام', 15), G('doorway', 'stretch', 2, '٣٠ ثانية', 20), G('hand_press', 'bonus', 2, '١٥ ثانية', 30, 1), G('side_stretch', 'stretch', 1, '٢٠ ثانية لكل جهة', 15, 1)],
    3: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('march', 'main', 2, '١ دقيقة', 30), G('side_stretch', 'stretch', 2, '٢٠ ثانية لكل جهة', 15), G('cat_cow', 'core', 2, '٨', 30),
        G('hip_circles', 'stretch', 2, '١٠ لكل اتجاه', 20), G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('bird_dog', 'core', 2, '٥ لكل جهة', 45, 1), G('breathing', 'stretch', 1, '٢ دقيقة', 0, 1)],
    5: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('chair_squat', 'main', 2, '١٠', 60), G('wall_pushup', 'main', 2, '١٠', 60), G('cat_cow', 'core', 2, '٨', 30),
        G('calf', 'bonus', 2, '١٢–١٥', 45), G('wall_tilt', 'core', 2, '١٠', 30), G('seated_march', 'bonus', 2, '٢٠', 30, 1), G('butterfly', 'stretch', 1, '٣٠ ثانية', 20, 1)]
  },
  // Stages 7–8: lighter; no balancing on one leg, no long holds; support always within reach.
  d: {
    6: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('chair_squat', 'main', 2, '٨', 60), G('side_leg', 'main', 2, '٨ لكل ساق', 45), G('calf', 'main', 2, '١٢', 45),
        G('wall_tilt', 'core', 2, '١٠', 30), G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('mini_squat', 'bonus', 2, '٨', 60, 1), G('butterfly', 'stretch', 1, '٣٠ ثانية', 20, 1)],
    1: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('wall_pushup', 'main', 2, '٨–١٠', 60), G('arm_raise', 'main', 2, '١٠', 30), G('wall_angel', 'posture', 2, '٨', 45),
        G('shoulder_rolls', 'posture', 1, '١٠ للخلف و١٠ للأمام', 15), G('doorway', 'stretch', 1, '٢٠ ثانية', 20), G('hand_press', 'bonus', 2, '١٠ ثوانٍ', 30, 1), G('side_stretch', 'stretch', 1, '٢٠ ثانية لكل جهة', 15, 1)],
    3: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('march', 'main', 2, '١ دقيقة', 30), G('cat_cow', 'core', 2, '٦–٨', 30), G('hip_circles', 'stretch', 2, '٨ لكل اتجاه', 20),
        G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('breathing', 'stretch', 1, '٢ دقيقة', 0), G('bird_dog', 'core', 2, '٥ لكل جهة', 45, 1), G('seated_march', 'bonus', 2, '٢٠', 30, 1)],
    5: [G('warmup', 'warmup', 1, '٥ دقائق', 0), G('chair_squat', 'main', 2, '٨', 60), G('wall_pushup', 'main', 2, '٨–١٠', 60), G('cat_cow', 'core', 2, '٦–٨', 30),
        G('calf', 'bonus', 2, '١٢', 45), G('butterfly', 'stretch', 1, '٣٠ ثانية', 20), G('seated_march', 'bonus', 2, '٢٠', 30, 1), G('breathing', 'stretch', 1, '٢ دقيقة', 0, 1)]
  },
  // Stage 9: very light movement, mobility and breathing.
  e: {
    6: [G('warmup', 'warmup', 1, '٣–٥ دقائق', 0), G('mini_squat', 'main', 2, '٦–٨', 60), G('calf', 'main', 2, '١٠', 45), G('side_leg', 'main', 1, '٨ لكل ساق', 45),
        G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('butterfly', 'stretch', 1, '٣٠ ثانية', 20), G('hip_circles', 'stretch', 1, '٨ لكل اتجاه', 20, 1), G('breathing', 'stretch', 1, '٢ دقيقة', 0, 1)],
    1: [G('warmup', 'warmup', 1, '٣–٥ دقائق', 0), G('wall_pushup', 'main', 2, '٨', 60), G('arm_raise', 'main', 2, '٨', 30), G('shoulder_rolls', 'posture', 1, '١٠ للخلف و١٠ للأمام', 15),
        G('doorway', 'stretch', 1, '٢٠ ثانية', 20), G('side_stretch', 'stretch', 1, '٢٠ ثانية لكل جهة', 15, 1), G('breathing', 'stretch', 1, '٢ دقيقة', 0, 1)],
    3: [G('warmup', 'warmup', 1, '٣–٥ دقائق', 0), G('march', 'main', 2, '١ دقيقة', 30), G('cat_cow', 'core', 2, '٦', 30), G('hip_circles', 'stretch', 2, '٨ لكل اتجاه', 20),
        G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30), G('breathing', 'stretch', 1, '٣ دقائق', 0), G('seated_march', 'bonus', 2, '١٥', 30, 1)],
    5: [G('warmup', 'warmup', 1, '٣–٥ دقائق', 0), G('mini_squat', 'main', 2, '٦–٨', 60), G('wall_pushup', 'main', 2, '٨', 60), G('cat_cow', 'core', 2, '٦', 30),
        G('butterfly', 'stretch', 1, '٣٠ ثانية', 20), G('pelvic_floor', 'core', 2, '١٠ × ٥ ثوانٍ', 30, 1), G('breathing', 'stretch', 1, '٢ دقيقة', 0, 1)]
  }
};
// Stage → tier, plus small per-stage adjustments (stage 1 eases in; stage 8 rests longer).
const GENTLE_STAGE = {
  1: { tier: 'a', maxSets: 2 }, 2: { tier: 'a' }, 3: { tier: 'a' },
  4: { tier: 'b' }, 5: { tier: 'b' }, 6: { tier: 'c' },
  7: { tier: 'd' }, 8: { tier: 'd', maxSets: 2, restPlus: 15 }, 9: { tier: 'e' }
};
const GENTLE_NOTES = {
  a: 'ابدئي بهدوء وبإيقاع تقدرين معه على الكلام. توقفي واتصلي بطبيبتكِ لو حسيتِ بدوخة، ألم في الصدر أو البطن، صداع شديد، ضيق نفس، أي نزيف، أو ألم وتورّم في السمانة. واشربي ماء كثير.',
  b: 'من هذه المرحلة: لا تمارين وأنتِ مستلقية على ظهركِ، ولا لفّ للجذع. توقفي واتصلي بطبيبتكِ لو حسيتِ بدوخة، ألم في الصدر أو البطن، صداع شديد، ضيق نفس، أي نزيف، أو ألم وتورّم في السمانة.',
  c: 'خففي المجهود قليلاً وخلي الكرسي أو الحائط جنبكِ دائماً، ولا استلقاء على الظهر. توقفي واتصلي بطبيبتكِ لو حسيتِ بدوخة، ألم أو شدّ متكرر في البطن، صداع شديد، ضيق نفس، أي نزيف، أو ألم وتورّم في السمانة.',
  d: 'مجهود خفيف فقط، والكرسي أو الحائط جنبكِ دائماً. لا وقوف على قدم واحدة ولا استلقاء على الظهر. توقفي واتصلي بطبيبتكِ لو حسيتِ بدوخة، ألم أو شدّ متكرر في البطن، صداع شديد، ضيق نفس، أي نزيف أو نزول سوائل.',
  e: 'حركة خفيفة جداً وتنفّس — اسمعي جسمكِ واقعدي في أي وقت. توقفي واتصلي بطبيبتكِ لو حسيتِ بدوخة، ألم أو شدّ متكرر في البطن، صداع شديد، ضيق نفس، أي نزيف أو نزول سوائل.'
};

const GENTLE_META = {
  6: { kind: 'rose', title: 'الجزء السفلي', sub: 'أفخاذ وأرداف وحوض' },
  1: { kind: 'peach', title: 'الجزء العلوي', sub: 'صدر وكتفان وقوام' },
  3: { kind: 'lilac', title: 'حركة وتوازن', sub: 'مرونة وتنفّس' },
  5: { kind: 'mint', title: 'الجسم كله', sub: 'تمرين خفيف وشامل' }
};
// Builds the week for one stage.
const gentleDays = stage => {
  const st = GENTLE_STAGE[stage] || GENTLE_STAGE[1], tier = GENTLE_TIERS[st.tier];
  return [6, 0, 1, 2, 3, 4, 5].map(id => {
    if (!tier[id]) return { id, kind: 'rest' };
    const rows = tier[id].map(([k, ty, s, r, rest, opt]) => [k, ty, st.maxSets ? Math.min(s, st.maxSets) : s, r, rest ? rest + (st.restPlus || 0) : 0, opt]);
    return Object.assign({ id, rows }, GENTLE_META[id]);
  });
};
// Moves allowed at a stage (swaps never offer anything outside this list).
const gentleAllowed = stage => {
  const tier = GENTLE_TIERS[(GENTLE_STAGE[stage] || GENTLE_STAGE[1]).tier];
  return new Set(Object.values(tier).flat().map(r => r[0]));
};

/* Swap groups (easiest first). */
const GENTLE_FAMILIES = [
  { id: 'lower',     keys: ['chair_squat', 'mini_squat', 'calf', 'seated_march', 'march', 'side_leg', 'wall_sit', 'bridge', 'balance'] },
  { id: 'upper',     keys: ['wall_pushup', 'wall_press_hold', 'arm_raise', 'arm_circles', 'shoulder_rolls', 'hand_press', 'wall_angel', 'doorway', 'side_stretch'] },
  { id: 'stability', keys: ['bird_dog', 'cat_cow', 'wall_tilt', 'pelvic_floor', 'hip_circles', 'rainbow', 'balance', 'twist'] },
  { id: 'cardio',    keys: ['step_jacks', 'march', 'seated_march', 'arm_circles', 'arm_raise', 'calf'] },
  { id: 'relax',     keys: ['breathing', 'butterfly', 'side_stretch', 'doorway', 'hip_circles', 'cat_cow', 'shoulder_rolls'] }
];
