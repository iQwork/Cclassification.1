const IMG_CLASS1 = new URL("./assets/images/prostho_edentulous_class1_ideal_1796070582651.jpg", import.meta.url).href;
const IMG_OPG_GOOD = new URL("./assets/images/prostho_opg_bone_height_real_1796070583709.jpg", import.meta.url).href;
const IMG_OPG_SEVERE = new URL("./assets/images/prostho_opg_severe_resorption_1796070583791.jpg", import.meta.url).href;
const IMG_MAXILLA = new URL("./assets/images/prostho_maxilla_type_a_clean_1796070584741.jpg", import.meta.url).href;
const IMG_MUSCLES = new URL("./assets/images/prostho_mandible_mucosa_exam_1796070584723.jpg", import.meta.url).href;
const IMG_MM = new URL("./assets/images/prostho_maxillomandibular_classes_1796069140252.jpg", import.meta.url).href;
const IMG_CLASS4 = new URL("./assets/images/prostho_class4_severe_atrophy_1796070586303.jpg", import.meta.url).href;

function lbl(st, txt) {
  return st.labelsVisible ? txt : "";
}

function drawHeightGauge(ctx, toPx, h2, st, xNorm, topY, botY, color, pillText) {
  const pTop = toPx(xNorm, topY);
  const pBot = toPx(xNorm, botY);
  h2.drawFixedGuide(ctx, pTop, pBot, lbl(st, pillText), color, false);
  const capW = 10;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(pTop.x - capW, pTop.y);
  ctx.lineTo(pTop.x + capW, pTop.y);
  ctx.moveTo(pBot.x - capW, pBot.y);
  ctx.lineTo(pBot.x + capW, pBot.y);
  ctx.stroke();
  ctx.restore();
}

export const TOPIC_STUDIOS = {
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-acp-overview",
    imageUrl: IMG_CLASS1,
    imageAlt: "Clinical intraoral photograph of completely edentulous maxillary and mandibular ridges",
    hudTitleAr: "تقييم الفك الفاقد للأسنان بالكامل حسب نظام ACP",
    hudBadgeEn: "ACP Complete Edentulism",
    supportsXray: false,
    interactiveParam: {
      labelAr: "تقييم الموجودات التشخيصية الموضوعية للفكين",
      minLabel: "Class I مثالي",
      maxLabel: "Class IV شديد",
      defaultVal: 22,
      formatReadout: (v) => {
        if (v < 30) return { text: "تقييم موضوعي: حافة مثالية بدون عوائق (Class I)", tone: "ok" };
        if (v < 60) return { text: "تقييم موضوعي: بداية تدهور تشريحي متوسط (Class II)", tone: "warn" };
        if (v < 82) return { text: "تقييم موضوعي: تآكل واضح يستدعي جراحة بسيطة (Class III)", tone: "warn" };
        return { text: "تقييم موضوعي: ضمور شديد يستدعي إعادة بناء جراحية (Class IV)", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.28, y: 0.29 },
      p1: { x: 0.72, y: 0.74 },
      handleLabel: "اسحب لتقييم الفكين"
    },
    targets: [
      {
        id: "t-upper-crest",
        posPct: { x: 50, y: 29 },
        labelAr: "الحافة العظمية العلوية",
        titleEn: "Maxillary Residual Ridge",
        descIq: "شوف دكتور هاي الحافة العلوية الخالية تماماً من الأسنان ونقيم عرضها وعمق دهاليزها وقبة الحنك بالعيادة حتى نعرف شكد رح تسند الطقم العلوي وتمنعه من الزحف",
        syncKeywords: ["Complete Edentulism", "objective"]
      },
      {
        id: "t-lower-crest",
        posPct: { x: 50, y: 74 },
        labelAr: "الحافة العظمية السفلية",
        titleEn: "Mandibular Residual Ridge",
        descIq: "الحافة السفلية هي التحدي الأكبر لأطباء الأسنان لأن مساحتها صغيرة ويمها عضلات اللسان والشفة ولهذا نفحص ارتفاع عظمها ومكان عضلاتها بدقة متناهية",
        syncKeywords: ["clinical findings", "diagnostic"]
      },
      {
        id: "t-vestibule",
        posPct: { x: 50, y: 15 },
        labelAr: "الدهليز الشفوي العلوي",
        titleEn: "Maxillary Labial Vestibule",
        descIq: "هذا العمق الجيبـي بين الشفة والحافة العظمية هو اللي ينحصر بيه طرف الأكريليك حتى يسوي إغلاق محكم يمسك الطقم وما يخلي الهواء يفوت جوه",
        syncKeywords: ["complete dentures", "standardized"]
      }
    ],
    scenarios: [
      {
        labelAr: "الفحص الموضوعي بدل التخمين",
        badgeEn: "Objective ACP Basis",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.04 },
        highlightTargetId: "t-upper-crest",
        defaultParam: 22,
        seeIq: "قدامك بالصورة الحقيقية فك علوي وفك سفلي فاقدين لكل الأسنان تماماً وخطوط القياس تربط قمة الحافة العلوية بالسفلية لتقييم الدعم الكلي بدون أي عشوائية",
        whyIq: "قبل نظام الكلية الأمريكية ACP جان كل طبيب يكول عن الحالة سهلة لو صعبة حسب مزاجه بس هسه صار عندنا ميزان علمي موضوعي موحد يتفق عليه الطبيب والأخصائي بنفس اللحظة",
        tipIq: "الركيزة الأولى بالامتحان: تصنيف الـ ACP يعتمد على Objective clinical findings ومو على تخمين الطبيب الشخصي أبداً",
        tipEn: "ACP classification relies strictly on objective diagnostic findings"
      },
      {
        labelAr: "توقع صعوبة الطقم الكامل",
        badgeEn: "Treatment Predictability",
        duration: 8,
        focus: { cx: 0.5, cy: 0.6, scale: 1.2 },
        highlightTargetId: "t-lower-crest",
        defaultParam: 66,
        seeIq: "العدسة تنزل على الحافة السفلية وقاع الفم حتى توضحلك شكد الفضاء بين القوسين وحجم اللسان ومقاومة الحافة يأثرون على ثبات الطقم السفلي",
        whyIq: "من تعالج مريض فاقد أسنانه لازم تتوقع النتيجة قبل ما تبدي تاخذ طبعة حتى تصارح المريض إذا كان الطقم التقليدي يكفيه لو يحتاج زرعات أو جراحة مسبقة",
        tipIq: "النظام ينطي تواصل علمي متسق بين الأطباء ويساعد بتحديد خطة العلاج ومستوى النجاح المتوقع",
        tipEn: "Consistent communication and realistic treatment predictability"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const pVest = toPx(0.5, 0.15);
      const pUp = toPx(0.5, 0.29);
      const pLow = toPx(0.5, 0.74);
      h2.drawFocusAperture(ctx, { x: 0.5, y: 0.5 }, 0.38, 0.24);
      h2.drawFlowTrack(ctx, [pVest, pUp, pLow], t, "#2DD4BF", { width: 2.4, pulseCount: 2, showTip: true });
      const toneCol = st.paramVal < 30 ? "#2DD4BF" : st.paramVal < 82 ? "#FBBF24" : "#F87171";
      drawHeightGauge(ctx, toPx, h2, st, 0.66, 0.29, 0.74, toneCol, `تقييم ACP ${st.paramVal}%`);
    }
  },

  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-four-subclasses",
    imageUrl: IMG_CLASS1,
    imageAlt: "Complete edentulous ridges demonstrating progression from Class I to Class IV",
    hudTitleAr: "التدرج التشخيصي في الفئات الأربعة من Class I إلى Class IV",
    hudBadgeEn: "Four Subclasses I-IV",
    supportsXray: false,
    interactiveParam: {
      labelAr: "انتقال المريض بين الفئات الأربعة",
      minLabel: "Class I مثالي",
      maxLabel: "Class IV شديد",
      defaultVal: 16,
      formatReadout: (v) => {
        if (v < 25) return { text: "Class I: مثالي أو ضرر طفيف — ينجح بالطقم التقليدي بسهولة", tone: "ok" };
        if (v < 50) return { text: "Class II: ضرر متوسط — بداية تدهور بالعظم وأمراض جهازية خفيفة", tone: "warn" };
        if (v < 75) return { text: "Class III: ضرر كبير — يحتاج تعديل جراحي بسيط أو زرعات", tone: "warn" };
        return { text: "Class IV: ضرر شديد — فشل الطقم التقليدي وحاجة لجراحة كبرى", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.25, y: 0.74 },
      p1: { x: 0.75, y: 0.74 },
      handleLabel: "حرك بين Class I و IV"
    },
    targets: [
      {
        id: "t-ideal",
        posPct: { x: 50, y: 29 },
        labelAr: "إسناد مثالي (Class I)",
        titleEn: "Ideal Support Zone",
        descIq: "لما نشوف حافة علوية عريضة ومدورة ومغطاة بغشاء وردي ثابت بدون أي زوائد متحركة فهاي علامة Class I اللي يتعالج بطقم تقليدي ناجح جداً",
        syncKeywords: ["Class I", "Class II"]
      },
      {
        id: "t-mod",
        posPct: { x: 50, y: 74 },
        labelAr: "مسار التآكل (Class II-IV)",
        titleEn: "Mandibular Resorption Axis",
        descIq: "من يمشي الزمن بعد خلع الأسنان يتآكل هذا القوس السفلي تدريجياً وينتقل المريض من Class I إلى II ثم III ثم IV وكل فئة إلها خطة علاج ومعدلات مختلفة",
        syncKeywords: ["Class III", "Class IV"]
      },
      {
        id: "t-post",
        posPct: { x: 69, y: 45 },
        labelAr: "الحدبة الخلفية والمثلمة",
        titleEn: "Posterior Ridge Integrity",
        descIq: "فحص المنطقة الخلفية مهم جداً لأن فقدان الحدبات الفكية أو تغير علاقة الفكين بالخلف يغير الفئة الكلية للمريض حتى لو الأمام جان يبدو جيد",
        syncKeywords: ["four subclasses"]
      }
    ],
    scenarios: [
      {
        labelAr: "سلم الصعوبة I إلى IV",
        badgeEn: "Class I to IV Spectrum",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.04 },
        highlightTargetId: "t-ideal",
        defaultParam: 16,
        seeIq: "الحركة التفاعلية على طول الحافة السفلية تنقلك تدريجياً بين أربع محطات تشخيصية من الحالة المثالية الهادئة إلى أشد حالات الانهيار العظمي",
        whyIq: "كل خطوة على هذا السلم تغير قرارك السريري من طقم اعتيادي تسويه بالعيادة إلى طقم مدعوم بزرعات أو إحالة كاملة للجراح والأخصائي",
        tipIq: "النظام يتكون من أربع فئات رئيسية (Four subclasses): Class I و Class II و Class III و Class IV",
        tipEn: "Four categories: Class I Class II Class III and Class IV"
      },
      {
        labelAr: "متى ندخل دائرة الخطر Class IV؟",
        badgeEn: "Severe Compromise Zone",
        duration: 8,
        focus: { cx: 0.5, cy: 0.66, scale: 1.24 },
        highlightTargetId: "t-mod",
        defaultParam: 88,
        seeIq: "موجات التحذير الحمراء تتركز على قمة الحافة السفلية حتى تذكرك إن تآكل هذه المنطقة لأقل من 10 ملم ينهي فرصة الطقم التقليدي تماماً",
        whyIq: "المريض بـ Class IV عضلاته وشفتيه تدفع الطقم بأقل حركة لأن الحاجز العظمي اللي يصد الطقم اختفى تقريباً",
        tipIq: "الصعوبة تزيد تصاعدياً من I (الأبسط) إلى IV (الأكثر تعقيداً والأحوج لإعادة البناء الجراحية)",
        tipEn: "Complexity rises progressively from Class I to Class IV"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const pA = toPx(0.25, 0.74);
      const pB = toPx(0.75, 0.74);
      h2.drawFlowTrack(ctx, [pA, pB], t, "#38BDF8", { width: 2.6, pulseCount: 2, showTip: true });
      const clsNum = st.paramVal < 25 ? "Class I" : st.paramVal < 50 ? "Class II" : st.paramVal < 75 ? "Class III" : "Class IV";
      const col = st.paramVal < 25 ? "#2DD4BF" : st.paramVal < 75 ? "#FBBF24" : "#F87171";
      const tgt = toPx(0.5, 0.74);
      h2.drawShockRings(ctx, tgt.x, tgt.y, t, 26, col);
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, toPx(0.5, 0.22).x, toPx(0.5, 0.22).y, `الفئة التشخيصية: ${clsNum}`, col);
      }
    }
  },

  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-reasons",
    imageUrl: IMG_MM,
    imageAlt: "Mounted complete denture casts on articulator demonstrating standardized diagnosis and screening",
    hudTitleAr: "أهداف وفوائد نظام التصنيف الستة في العيادة والكلية والأبحاث",
    hudBadgeEn: "6 Clinical Reasons",
    supportsXray: false,
    interactiveParam: {
      labelAr: "استكشاف الأهداف الستة لنظام ACP",
      minLabel: "رعاية وتواصل",
      maxLabel: "فرز وأبحاث وإحالة",
      defaultVal: 25,
      formatReadout: (v) => {
        if (v < 34) return { text: "هدف 1 و 2: رعاية أفضل للمريض وتواصل مهني موحد", tone: "ok" };
        if (v < 68) return { text: "هدف 3 و 4: فرز طلبة الكلية وتوحيد معايير الأبحاث", tone: "ok" };
        return { text: "هدف 5 و 6: تنظيم التشخيص وتبرير الإحالة للأخصائي", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.43, y: 0.34 },
      p1: { x: 0.80, y: 0.65 },
      handleLabel: "تصفح الأهداف الستة"
    },
    targets: [
      {
        id: "t-casts",
        posPct: { x: 57, y: 37 },
        labelAr: "تواصل الأطباء ورعاية المريض",
        titleEn: "Care & Communication",
        descIq: "لما دكتور يبعث مريض لدكتور ثاني ويكتب بالتقرير إن المريض Class III الفك العلوي C فالدكتور الثاني يفهم وضع الفم بالكامل فوراً بدون ما يضيع وقت المريض",
        syncKeywords: ["communication", "Better patient care"]
      },
      {
        id: "t-pin",
        posPct: { x: 43, y: 48 },
        labelAr: "فرز حالات الطلبة بالكلية",
        titleEn: "Dental School Screening",
        descIq: "بكليات طب الأسنان المريض يدخل أولاً لغرفة الفرز والتشخيص فينطون حالات Class I و II للطلبة لأنها مناسبة لمستواهم ويحولون III و IV للأخصائيين",
        syncKeywords: ["dental school", "research"]
      },
      {
        id: "t-hinge",
        posPct: { x: 82, y: 27 },
        labelAr: "معيار موضوعي للإحالة والبحث",
        titleEn: "Objective Referral & Research",
        descIq: "بدل ما تكول للطبيب الأخصائي أو لشركة التأمين الحالة صعبة تقدر ترفق الدليل الموضوعي بأن العظم تحت 10 ملم أو العلاقة Class III لتبرير الإحالة",
        syncKeywords: ["refer", "organized"]
      }
    ],
    scenarios: [
      {
        labelAr: "من العيادة إلى كليات الأسنان",
        badgeEn: "Care & School Screening",
        duration: 8,
        focus: { cx: 0.54, cy: 0.48, scale: 1.06 },
        highlightTargetId: "t-casts",
        defaultParam: 24,
        seeIq: "الخط الأزرق يمر من عمود الفحص الأمامي عبر القوالب المركبة ليوضح شلون التوثيق العلمي يربط العيادة بالمختبر وبالأخصائي",
        whyIq: "الطالب بالمرحلة الخامسة يحتاج حالات واضحة حتى يتقن خطوات الطقم الكامل وما ينكسر نفسياً بحالة Class IV معقدة من أول يوم",
        tipIq: "أهداف التصنيف ستة بالضبط: رعاية أفضل وتواصل مهني وفرز طلبة الكلية وتوحيد الأبحاث وتنظيم التشخيص وتبرير الإحالة",
        tipEn: "6 reasons: care communication screening research diagnostic aid referral"
      },
      {
        labelAr: "توحيد البحث العلمي والإحالة",
        badgeEn: "Research & Referral",
        duration: 8,
        focus: { cx: 0.64, cy: 0.46, scale: 1.24 },
        highlightTargetId: "t-hinge",
        defaultParam: 84,
        seeIq: "الكاميرا تقرب على مفصل المطبق الخلفي الذي يرمز لدقة التوثيق والتحليل قبل اتخاذ قرار العلاج أو الإحالة",
        whyIq: "بالأبحاث العالمية لو باحث قاس نجاح طقم على مرضى Class I وباحث ثاني قاسه على Class IV رح تطلع النتائج متناقضة ما لم يوحدون التصنيف",
        tipIq: "الهدف السادس يخدم خطط التأمين والـ referral للأخصائي بأدلة رقمية وتشريحية ثابتة",
        tipEn: "Standardized criteria for research and objective specialist referral"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const p1 = toPx(0.43, 0.48);
      const p2 = toPx(0.57, 0.37);
      const p3 = toPx(0.82, 0.27);
      h2.drawFlowTrack(ctx, [p1, p2, p3], t, "#2DD4BF", { width: 2.3, pulseCount: 2, showTip: true });
      h2.drawFixedGuide(ctx, p1, p3, lbl(st, "لغة علمية موحدة بين الأطباء والباحثين"), "#FBBF24", true);
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-diagnostic-criteria",
    imageUrl: IMG_MAXILLA,
    imageAlt: "Clean occlusal maxilla showing the four diagnostic criteria and objective arrangement",
    hudTitleAr: "المعايير التشخيصية الأربعة ومصيدة الترتيب الموضوعي",
    hudBadgeEn: "4 Diagnostic Criteria",
    supportsXray: false,
    interactiveParam: {
      labelAr: "استعراض تسلسل المعايير 1 إلى 4",
      minLabel: "1. عظم سفلي",
      maxLabel: "4. علاقة فكين",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v < 25) return { text: "1. Bone height (Mandible): يقاس بالملم على البانوراما", tone: "ok" };
        if (v < 50) return { text: "2. Residual ridge morphology (Maxilla): مقاومة الحركة", tone: "ok" };
        if (v < 75) return { text: "3. Muscle attachments (Mandible): مكان وقوة العضلات", tone: "warn" };
        return { text: "4. Maxillomandibular relationship: موقع الأسنان والإطباق", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "arc",
      center: { x: 0.5, y: 0.52 },
      rx: 0.26,
      ry: 0.28,
      startAngle: -Math.PI * 0.85,
      spanAngle: Math.PI * 1.7,
      handleLabel: "دور بين المعايير الـ 4"
    },
    targets: [
      {
        id: "t-crest-l",
        posPct: { x: 24, y: 51 },
        labelAr: "المعيار 2: شكل الحافة العلوية",
        titleEn: "Residual Ridge Morphology",
        descIq: "نفحص الحافة العظمية العلوية سريرياً من ناحية العمق والحدبات ومقاومتها لدفع الطقم يمين ويسار أو للأمام والخلف",
        syncKeywords: ["Residual ridge morphology", "bone height"]
      },
      {
        id: "t-palate",
        posPct: { x: 50, y: 56 },
        labelAr: "المعيار 4: علاقة الفكين",
        titleEn: "Maxillomandibular Relationship",
        descIq: "نركب القوالب ونشوف هل نقدر نصف الأسنان الصناعية فوق العظم مباشرة بـ Class I لو نضطر نقدمها أو نعكسها بـ Class II و III",
        syncKeywords: ["maxillomandibular", "objective nature"]
      },
      {
        id: "t-tub",
        posPct: { x: 78, y: 79 },
        labelAr: "مبدأ الترتيب الموضوعي",
        titleEn: "Objective Nature Order",
        descIq: "انتبه دكتور! ترتيب المعايير من 1 إلى 4 مو معناه الأول أهم من الرابع بل معناه الأول نقدر نقيسه بالأرقام بدقة أكثر من الرابع",
        syncKeywords: ["significance", "rank order"]
      }
    ],
    scenarios: [
      {
        labelAr: "حفظ المعايير الأربعة بالترتيب",
        badgeEn: "Criteria 1 to 4",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.04 },
        highlightTargetId: "t-crest-l",
        defaultParam: 18,
        seeIq: "الحلقة المدارية تدور عبر القوس الفكي لتربط المعايير الأربعة كدائرة فحص متكاملة لا يغني واحد منها عن الآخر",
        whyIq: "كل معيار من الأربعة يفحص ركناً أساسياً مختلفاً: عظم الفك السفلي وشكل حافة العلوي وعضلات السفلي ثم علاقة الفكين مع بعضهم",
        tipIq: "احفظها بالتسلسل: 1-عظم سفلي 2-شكل حافة علوي 3-عضلات سفلي 4-علاقة فكين",
        tipEn: "Bone height -> Ridge morphology -> Muscle attachments -> MM relationship"
      },
      {
        labelAr: "مصيدة: الطبيعة لا الأهمية",
        badgeEn: "Objective vs Rank",
        duration: 8,
        focus: { cx: 0.52, cy: 0.54, scale: 1.18 },
        highlightTargetId: "t-tub",
        defaultParam: 85,
        seeIq: "خط التوازن الأفقي يثبت تساوي القيمة السريرية لكل المعايير الأربعة بالجدول التشخيصي",
        whyIq: "كثير طلاب يغلطون بالامتحان من ينسألون ليش علاقة الفكين صارت رقم 4 والجواب لأنها أقل رقمية وموضوعية بالقياس مو لأنها أقل أهمية",
        tipIq: "مصيدة امتحان مؤكدة: Organized by objective nature rather than rank order of significance",
        tipEn: "Order reflects objective measurability NOT clinical significance"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const c = toPx(0.5, 0.52);
      h2.drawOrbitPath(ctx, c.x, c.y, w * 0.24, h * 0.28, t, { color: "#38BDF8", showCursor: true });
      h2.drawFixedGuide(ctx, toPx(0.24, 0.51), toPx(0.76, 0.51), lbl(st, "تدرج موضوعي لا يعني تفاضل بالأهمية"), "#2DD4BF", true);
    }
  },

  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-atwood-bone-loss",
    imageUrl: IMG_CLASS1,
    xrayImageUrl: IMG_OPG_SEVERE,
    imageAlt: "Clinical edentulous arch paired with authentic severe bone resorption panoramic OPG",
    hudTitleAr: "مرض ذوبان العظم المتبقي (Atwood 1971) والمقارنة الشعاعية الحقيقية",
    hudBadgeEn: "Atwood 1971 Bone Loss",
    supportsXray: true,
    xrayExplainIq: "بأشعة البانوراما الحقيقية تقدر تشوف مباشرة أثر ظاهرة Atwood سنة 1971: الفك السفلي يذوب عمودياً فيقل سمكه وتقترب الثقبة الذقنية من السطح العلوي للحافة",
    interactiveParam: {
      labelAr: "تقدم ذوبان الحافة العظمية المتبقية مع السنوات",
      minLabel: "عظم سليم",
      maxLabel: "ذوبان متقدم",
      defaultVal: 45,
      formatReadout: (v) => {
        if (v < 35) return { text: "بداية الفقد: حافة عريضة وإسناد ممتاز للطقم", tone: "ok" };
        if (v < 70) return { text: "ذوبان مستمر (Atwood): انخفاض الثبات وتناقص المساحة", tone: "warn" };
        return { text: "ذوبان مزمن شديد: حافة مسطحة وظهور أعراض الضغط العصبي", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.37, y: 0.68 },
      p1: { x: 0.37, y: 0.84 },
      handleLabel: "اسحب لتدرج الذوبان"
    },
    targets: [
      {
        id: "t-opg-sym",
        posPct: { x: 50, y: 74 },
        labelAr: "ذوبان العظم المتبقي (Atwood)",
        titleEn: "Residual Ridge Bone Loss",
        descIq: "وصف العالم Atwood سنة 1971 هذا التآكل المستمر بالعظم بعد قلع الأسنان كمرض فموي رئيسي يمشي طول العمر ويخرب استقرار الطقم",
        syncKeywords: ["Atwood", "1971", "Bone height"]
      },
      {
        id: "t-spec-crest",
        posPct: { x: 37, y: 74 },
        labelAr: "قياس قدرة الإسناد العظمي",
        titleEn: "Denture Support Volume",
        descIq: "أهم وظيفة لمعيار قياس ارتفاع العظم هي نعرف شكد بقى عظم ساند يقدر يتحمل ضغط المضغ وما يتكسر أو يتحرك تحت الطقم",
        syncKeywords: ["residual ridge", "major oral disease"]
      },
      {
        id: "t-spec-mf",
        posPct: { x: 63, y: 74 },
        labelAr: "حساب الفئات I إلى IV",
        titleEn: "Class I-IV Progression",
        descIq: "جدول المقارنة يبين إن التدهور يمشي بأربع درجات: Ideal ثم Moderately ثم Substantially ثم Severely compromised",
        syncKeywords: ["support", "compromised"]
      }
    ],
    scenarios: [
      {
        labelAr: "الفحص السريري مقابل أشعة الذوبان",
        badgeEn: "Clinical vs Real OPG",
        duration: 8,
        focus: { cx: 0.5, cy: 0.66, scale: 1.06 },
        highlightTargetId: "t-opg-sym",
        defaultParam: 45,
        xraySuggested: false,
        xrayExplainIq: "في نمط الأشعة الحقيقي أو المقسوم تلاحظ إن الفك السفلي المذوب بالأشعة يقابل ضياع الحافة السنية بالفم",
        seeIq: "اضغط زر أشعة X-Ray أو تشريح ↔ أشعة حتى تقارن الفم السريري مباشرة ويه أشعة بانوراما حقيقية لمريض ذوبان عظم شديد",
        whyIq: "النظر بالعيادة وحده مرات يخدعنا بسبب وجود لثة سميكة مغطية العظم ولهذا الأشعة الحقيقية هي اللي تكشف كمية العظم الباقي فعلاً",
        tipIq: "سنة واسم للامتحان: Atwood 1971 وصف الـ bone loss of residual ridge كمرض فموي رئيسي",
        tipEn: "Atwood 1971: residual ridge resorption is a major chronic oral disease"
      },
      {
        labelAr: "صورة البانوراما الحقيقية للذوبان",
        badgeEn: "Real Resorption OPG",
        duration: 8,
        focus: { cx: 0.48, cy: 0.72, scale: 1.24 },
        highlightTargetId: "t-spec-crest",
        defaultParam: 82,
        xraySuggested: true,
        xrayExplainIq: "على أشعة البانوراما الحقيقية هنا شوف شلون الفك صار نحيف عمودياً والثقبة الذقنية ارتفعت تقريباً لقمة الحافة",
        seeIq: "هسة انت جاي تشوف أشعة بانوراما طبية حقيقية توضح تآكل العظم الشديد وشلون العظم السفلي فقد ارتفاعه العمودي",
        whyIq: "كل ما نزل مستوى العظم زادت نسبة انضغاط العصب الذقني تحت قاعدة الطقم وصار الألم مزمن عند المضغ",
        tipIq: "احفظ أوصاف المخطط الأربعة: I مثالي | II متوسط | III متضرر كبير (Substantially) | IV متضرر بشدة (Severely)",
        tipEn: "Class III = Substantially compromised | Class IV = Severely compromised"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const drop = (st.paramVal / 100) * 0.08;
      drawHeightGauge(ctx, toPx, h2, st, 0.37, 0.7 + drop * 0.4, 0.84, st.paramVal > 68 ? "#F87171" : "#38BDF8", `Atwood ذوبان ${st.paramVal}%`);
      const mf = toPx(0.63, 0.74);
      h2.drawShockRings(ctx, mf.x, mf.y, t, 22, "#FBBF24");
    }
  },

  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-mandibular-types",
    imageUrl: IMG_OPG_GOOD,
    imageAlt: "Authentic wide dental panoramic OPG radiograph for mandibular vertical bone height measurement",
    hudTitleAr: "مختبر قياس أقل ارتفاع عمودي على أشعة البانوراما (Types I-IV)",
    hudBadgeEn: "Panoramic 21/16/11/10mm",
    supportsXray: false,
    interactiveParam: {
      labelAr: "اختبار ارتفاع العظم المقاس بالمليمتر (mm)",
      minLabel: "8 mm (Type IV)",
      maxLabel: "25 mm (Type I)",
      defaultVal: 78,
      formatReadout: (v) => {
        const mm = Math.round(8 + (v / 100) * 17);
        if (mm >= 21) return { text: `${mm} mm -> Type I (الأفضل: 21 ملم فأكثر)`, tone: "ok" };
        if (mm >= 16) return { text: `${mm} mm -> Type II (متوسط: 16 إلى 20 ملم)`, tone: "warn" };
        if (mm >= 11) return { text: `${mm} mm -> Type III (قليل: 11 إلى 15 ملم)`, tone: "warn" };
        return { text: `${mm} mm -> Type IV (حرج: 10 ملم أو أقل)`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.36, y: 0.84 },
      p1: { x: 0.36, y: 0.64 },
      handleLabel: "اسحب لقياس الـ mm"
    },
    targets: [
      {
        id: "t-least-h",
        posPct: { x: 36, y: 74 },
        labelAr: "نقطة أقل ارتفاع عمودي (الأضعف)",
        titleEn: "Least Vertical Height Point",
        descIq: "شوف دكتور هاي القاعدة الذهبية: ما نقيس بوسط الفك العالي لا! نقيس على البانوراما عند أضعف وأقصر نقطة عمودية بالفك حتى نلغي خطأ التكبير بين الأجهزة",
        syncKeywords: ["least vertical height", "magnification"]
      },
      {
        id: "t-sym",
        posPct: { x: 50, y: 76 },
        labelAr: "منطقة الارتفاق الأمامي",
        titleEn: "Anterior Symphysis",
        descIq: "الأمام عادة يبين أعلى وأطول لأن الفك يتآكل بالخلف أسرع ولهذا إذا قست بالأمام فقط رح تنخدع وتنطي تصنيف أحسن من الواقع",
        syncKeywords: ["21mm", "16 to 20"]
      },
      {
        id: "t-canal",
        posPct: { x: 65, y: 74 },
        labelAr: "حدود القناة والارتفاع الكلي",
        titleEn: "Mandibular Body Height",
        descIq: "نمد خط عمودي من قمة العظم إلى الحافة السفلية للعظم عند أضعف جزء وبمقداره نقرر هل المريض Type I لو II لو III لو IV",
        syncKeywords: ["11 to 15mm", "10 mm"]
      }
    ],
    scenarios: [
      {
        labelAr: "قياس Type I و II (فوق 16mm)",
        badgeEn: "Types I & II (>=16mm)",
        duration: 8,
        focus: { cx: 0.44, cy: 0.72, scale: 1.24 },
        highlightTargetId: "t-least-h",
        defaultParam: 80,
        seeIq: "أمامك أشعة بانوراما طبية حقيقية والمقياس العمودي واقف عند أضعف منطقة عمودية بجسم الفك السفلي حتى يقرا الارتفاع بالملم",
        whyIq: "شركات أجهزة البانوراما تختلف بنسبة التكبير فمن شركة لشركة ممكن الصورة تكبر 15-25% بس من نقيس بأقصر نقطة تبقى المقارنة موحدة وعادلة",
        tipIq: "انزل 5 ملم كل درجة: Type I >=21mm | Type II 16-20mm | Type III 11-15mm | Type IV <=10mm",
        tipEn: "Measure at least vertical height: I >=21 | II 16-20 | III 11-15 | IV <=10 mm"
      },
      {
        labelAr: "متى يصير Type III و IV (تحت 15mm)؟",
        badgeEn: "Types III & IV (<=15mm)",
        duration: 8,
        focus: { cx: 0.62, cy: 0.72, scale: 1.24 },
        highlightTargetId: "t-canal",
        defaultParam: 14,
        seeIq: "حرك المنزلق لتحت الـ 15 ملم حتى تشوف شلون الفك يدخل منطقة الخطر Type III (11-15 ملم) ثم Type IV الحرج (10 ملم أو أقل)",
        whyIq: "لما يوصل العظم 10 ملم أو أقل يصير جسم الفك ضعيف جداً وممكن يسبب آلام عصبية وحتى خطر كسر لو تحمل بضغط غير محسوب",
        tipIq: "لا تنسى أبداً: القياس يتم عند least vertical height وليس أعلى نقطة!",
        tipEn: "Type IV: 10 mm or less at least vertical mandibular height"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const mm = Math.round(8 + (st.paramVal / 100) * 17);
      const col = mm >= 21 ? "#2DD4BF" : mm >= 16 ? "#38BDF8" : mm >= 11 ? "#FBBF24" : "#F87171";
      const topY = 0.79 - (st.paramVal / 100) * 0.14;
      drawHeightGauge(ctx, toPx, h2, st, 0.36, topY, 0.86, col, `${mm} mm`);
      drawHeightGauge(ctx, toPx, h2, st, 0.65, topY, 0.86, col, mm >= 21 ? "Type I" : mm >= 16 ? "Type II" : mm >= 11 ? "Type III" : "Type IV");
    }
  },

  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-maxilla-type-a",
    imageUrl: IMG_MAXILLA,
    imageAlt: "Unobstructed occlusal clinical photograph of a healthy Type A maxillary edentulous ridge",
    hudTitleAr: "تشريح الفك العلوي المثالي Type A (بدون أشعة لأنها غير موثوقة للعلوي)",
    hudBadgeEn: "Maxilla Type A",
    supportsXray: false,
    interactiveParam: {
      labelAr: "اكتمال معالم الثبات في الفك العلوي Type A",
      minLabel: "حد أدنى",
      maxLabel: "مثالي Type A",
      defaultVal: 90,
      formatReadout: (v) => {
        if (v >= 55) return { text: "Type A: كل الدهاليز موجودة + قبة حنك مقاومة + بدون tori معيقة", tone: "ok" };
        return { text: "تنبيه: أي فقدان بدهليز أو وجود توروس يعيق الإغلاق يخرج عن A", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.5, y: 0.54 },
      minR: 0.12,
      maxR: 0.34,
      angleRad: -0.5,
      handleLabel: "فحص مقاومة الحافة"
    },
    targets: [
      {
        id: "t-ant-vest",
        posPct: { x: 50, y: 12 },
        labelAr: "الدهليز الشفوي الأمامي",
        titleEn: "Anterior Labial Vestibule",
        descIq: "شوف عمق هذا الدهليز الأمامي النظيف في Type A موجود بالكامل وكذلك الدهاليز الشدقية على الجانبين وهذا يضمن استقرار الطقم ضد الحركة",
        syncKeywords: ["Type A", "labial", "vestibule"]
      },
      {
        id: "t-palate",
        posPct: { x: 50, y: 56 },
        labelAr: "قبة الحنك (خالية من الـ tori)",
        titleEn: "Ideal Palatal Vault",
        descIq: "في Type A القبة الحنكية شكلها مثالي تقاوم الحركة الأفقية والعمودية وما بيها أي نتوء عظمي يعيق الإغلاق الخلفي أو يسبب ألم للضغط",
        syncKeywords: ["tori", "exostoses", "palatal"]
      },
      {
        id: "t-ham",
        posPct: { x: 78, y: 79 },
        labelAr: "الحدبة والمثلمة الجناحية",
        titleEn: "Tuberosity & Hamular Notch",
        descIq: "الحدبتان الخلفيتان ومثلماتهما واضحة ومتكاملة وهاي النقطة هي اللي يثبت بيها الإغلاق الحدودي الخلفي posterior border seal للطقم العلوي",
        syncKeywords: ["tuberosities", "hamular"]
      },
      {
        id: "t-pap",
        posPct: { x: 50, y: 17 },
        labelAr: "الحليمة القاطعة وتجاعيد الحنك",
        titleEn: "Incisive Papilla & Rugae",
        descIq: "الحليمة القاطعة وتجاعيد الحنك بموقعها الطبيعي البعيد عن قمة الحافة لأن ما صار تآكل شديد وبنفس الوقت ما نحتاج أشعة لقياس العلوي",
        syncKeywords: ["radiographic", "reliable"]
      }
    ],
    scenarios: [
      {
        labelAr: "ليش العلوي بدون قياس أشعة؟",
        badgeEn: "Clinical Type A Only",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.04 },
        highlightTargetId: "t-ant-vest",
        defaultParam: 90,
        seeIq: "قدامك صورة سريرية كاملة وواضحة للفك العلوي بدون أي مراية مغطية للخلف وتوضح سلامة الحافة والقبة والحدبات",
        whyIq: "بالفك العلوي الجيوب الأنفية وقاع الأنف وعظام الوجه تتداخل بأشعة البانوراما فماكو طريقة شعاعية موثوقة تقيس العظم مثل السفلي ولهذا نعتمد على الشكل السريري فقط",
        tipIq: "في Type A كل الدهاليز موجودة ومسموح فقط بـ tori مدورة صغيرة غير متداخلة مع الـ posterior border seal",
        tipEn: "No reliable radiographic height method for maxilla -> use clinical morphology Type A-D"
      },
      {
        labelAr: "سر ثبات الطقم: الإغلاق الخلفي",
        badgeEn: "Tuberosities & Seal",
        duration: 8,
        focus: { cx: 0.5, cy: 0.64, scale: 1.2 },
        highlightTargetId: "t-ham",
        defaultParam: 80,
        seeIq: "الحلقات تركز على الحدبات الخلفية والمثلمات الجناحية اللي تمثل نهاية الطقم العلوي ومصدر الشفط",
        whyIq: "أي نتوء عظمي ممتد للخلف يكسر خط الاهتزاز الخلفي ويمنع تكوين فراغ هوائي تحت الطقم فيوقع الطقم فوراً",
        tipIq: "الحدبات والمثلمات في Type A سليمة وتقاوم الحركة الأفقية والعمودية لقاعدة الطقم",
        tipEn: "Type A: intact tuberosities and hamular notches with non-interfering exostoses"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const pTop = toPx(0.5, 0.12);
      const pL = toPx(0.22, 0.79);
      const pR = toPx(0.78, 0.79);
      h2.drawFlowTrack(ctx, [pL, pTop, pR], t, "#2DD4BF", { width: 2.5, pulseCount: 2 });
      const pal = toPx(0.5, 0.56);
      h2.drawShockRings(ctx, pal.x, pal.y, t, 28, "#38BDF8");
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, pal.x, pal.y + 34, "Type A: دهاليز كاملة وحنك مثالي بدون tori", "#2DD4BF");
      }
    }
  },

  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-maxilla-bcd",
    imageUrl: IMG_MAXILLA,
    imageAlt: "Maxillary ridge morphology progression map for Types B C and D",
    hudTitleAr: "تدهور الفك العلوي بالتسلسل: Type B ثم Type C ثم Type D",
    hudBadgeEn: "Maxilla Types B-D",
    supportsXray: false,
    interactiveParam: {
      labelAr: "تدرج فقدان الدهاليز والنتوءات العلوية",
      minLabel: "Type B",
      maxLabel: "Type D",
      defaultVal: 45,
      formatReadout: (v) => {
        if (v < 35) return { text: "Type B: فقدان الدهليز الشدقي الخلفي + tori بغائر لكن لا يعيق الإغلاق", tone: "warn" };
        if (v < 70) return { text: "Type C: فقدان الدهليز الشفوي الأمامي + حافة أمامية متضخمة متحركة", tone: "warn" };
        return { text: "Type D: فقدان كل الدهاليز + شوكة أنفية بارزة + حاجة لجراحة", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.13, y: 0.58 },
      p1: { x: 0.5, y: 0.14 },
      handleLabel: "بدل بين B و C و D"
    },
    targets: [
      {
        id: "t-b-vest",
        posPct: { x: 13, y: 58 },
        labelAr: "فقدان الخلفي الشدقي (Type B)",
        titleEn: "Type B: Posterior Buccal Loss",
        descIq: "بـ Type B ينمسح الدهليز الشدقي الخلفي فتضعف الحدود الجانبية وتقل الحدبات والمثلمات بس بعده المريض عنده مقاومة جزئية مع tori غائرة لا تكسر الإغلاق الخلفي",
        syncKeywords: ["Type B", "posterior buccal"]
      },
      {
        id: "t-c-ant",
        posPct: { x: 50, y: 17 },
        labelAr: "فقدان الأمامي + ترهل (Type C)",
        titleEn: "Type C: Anterior Loss & Hyperplasia",
        descIq: "بـ Type C يختفي الدهليز الشفوي الأمامي وتتكون حافة أمامية متضخمة رخوة تتحرك تحت الإصبع وتعطي دعم بسيط للطقم فقط",
        syncKeywords: ["Type C", "anterior labial"]
      },
      {
        id: "t-d-post",
        posPct: { x: 77, y: 88 },
        labelAr: "فقدان شامل وتداخل Coronoid (D)",
        titleEn: "Type D: Complete Loss & Coronoid",
        descIq: "بـ Type D تنمسح كل الدهاليز وتبرز الشوكة الأنفية الأمامية وتقترب حافة الناتئ المنقاري من الـ post malar space ويلزم تعديل جراحي للنتوءات",
        syncKeywords: ["Type D", "nasal spine", "coronoid"]
      }
    ],
    scenarios: [
      {
        labelAr: "شفره حفظ Type B مقابل Type C",
        badgeEn: "B Posterior vs C Anterior",
        duration: 8,
        focus: { cx: 0.44, cy: 0.48, scale: 1.12 },
        highlightTargetId: "t-b-vest",
        defaultParam: 28,
        seeIq: "الإشارة بالأصفر تنتقل من الجوانب الخلفية في Type B نحو مقدمة الفم في Type C حتى تحفظ ترتيب التآكل بالعين",
        whyIq: "كثير طلاب يخلطون أي دهليز ينفقد أولاً: بـ B ينفقد الخلفي (Buccal posterior) وبـ C ينفقد الأمامي (Labial anterior) وبـ D ينفقد الكل",
        tipIq: "اربط الحروف: Type B = Buccal posterior loss | Type C = Crest anterior mobile + labial loss | Type D = All lost",
        tipEn: "B = posterior buccal loss | C = anterior labial loss | D = all vestibules lost"
      },
      {
        labelAr: "علامات الفئة الرابعة العلوية Type D",
        badgeEn: "Type D Severe Features",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.2 },
        highlightTargetId: "t-d-post",
        defaultParam: 90,
        seeIq: "الحلقات الحمراء تطوق كامل القوس وتنبه من الشوكة الأنفية البارزة وتداخل الـ coronoid process عند فتح الفم",
        whyIq: "في Type D تنفقد المقاومة للحركة العمودية والأفقية بالكامل واي توروس موجود يتطلب إعادة تشكيل جراحية قبل الطقم",
        tipIq: "في Type D: شوكة أنفية أمامية بارزة + حافة مترهلة متحركة + tori تحتاج جراحة",
        tipEn: "Type D: redundant mobile tissue + prominent anterior nasal spine + surgical recontouring"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const col = st.paramVal < 70 ? "#FBBF24" : "#F87171";
      const pL = toPx(0.13, 0.58);
      const pA = toPx(0.5, 0.14);
      const pR = toPx(0.87, 0.58);
      if (st.paramVal < 35) {
        h2.drawShockRings(ctx, pL.x, pL.y, t, 24, col);
        h2.drawFixedGuide(ctx, pL, toPx(0.24, 0.51), lbl(st, "Type B: فقدان الشدقي الخلفي"), col, true);
      } else if (st.paramVal < 70) {
        h2.drawShockRings(ctx, pA.x, pA.y, t, 26, col);
        h2.drawFixedGuide(ctx, toPx(0.35, 0.17), toPx(0.65, 0.17), lbl(st, "Type C: فقدان الأمامي + أنسجة رخوة"), col, false);
      } else {
        h2.drawFlowTrack(ctx, [pL, pA, pR], t, col, { width: 3, pulseCount: 3 });
        if (st.labelsVisible) h2.drawCanvasPill(ctx, pA.x, toPx(0.5, 0.54).y, "Type D: فقدان كل الدهاليز + شوكة أنفية", col);
      }
    }
  },

  "p5-t2": {
    topicId: "p5-t2",
    simId: "p5-muscle-intro",
    imageUrl: IMG_MUSCLES,
    imageAlt: "Authentic clinical oral exam showing elevated tongue lingual frenum and retracted lower lip",
    hudTitleAr: "الفحص السريري لارتباط العضلات بالفك السفلي وتأثيرها على الثبات",
    hudBadgeEn: "Mandible Muscle Exam",
    supportsXray: false,
    interactiveParam: {
      labelAr: "تأثير القوة الدافعة للعضلات على حافة الطقم",
      minLabel: "ارتباط بعيد (آمن)",
      maxLabel: "قريب من القمة (خطر)",
      defaultVal: 40,
      formatReadout: (v) => {
        if (v < 35) return { text: "العضلات بعيدة عن القمة: ثبات واستقرار ممتاز للطقم", tone: "ok" };
        if (v < 70) return { text: "شد عضلي متوسط: لازم تقصير وتسجيل حدود الطقم وظيفياً", tone: "warn" };
        return { text: "العضلات على القمة مباشرة: أي كلام أو بلع يرفع الطقم فوراً", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.49, y: 0.82 },
      p1: { x: 0.49, y: 0.66 },
      handleLabel: "اختبر شد العضلة"
    },
    targets: [
      {
        id: "t-mentalis",
        posPct: { x: 49, y: 80 },
        labelAr: "الدهليز الشفوي والعضلة الذقنية",
        titleEn: "Mentalis & Labial Vestibule",
        descIq: "شوف شلون أصابع الطبيب تسحب الشفة السفلى بلطف حتى تشوف عمق الدهليز ومكان شد العضلة الذقنية Mentalis مقابل القمة",
        syncKeywords: ["dislodging", "cheeks", "lips"]
      },
      {
        id: "t-genio",
        posPct: { x: 51, y: 53 },
        labelAr: "اللسان المرتفع والذقنية اللسانية",
        titleEn: "Elevated Tongue & Floor of Mouth",
        descIq: "من يرفع المريض لسانه لفوك يبين خط ارتباط اللجام اللساني وعضلة الـ Genioglossus وهل بقت لثة مثبتة تفصل قاع الفم عن الحافة لو لا",
        syncKeywords: ["tongue", "palpated"]
      },
      {
        id: "t-bucc",
        posPct: { x: 63, y: 63 },
        labelAr: "الحافة الجانبية والعضلات الشدقية",
        titleEn: "Posterior Buccal & Lingual Crest",
        descIq: "نفحص الحافة الخلفية بالأصابع والمريض يحرك خدوده ولسانه لأن العضلات الصعبة ما تنقاس بمسطرة بل بالجس والحركة السريرية",
        syncKeywords: ["muscle attachments", "stability"]
      }
    ],
    scenarios: [
      {
        labelAr: "شلون نفحص عضلات الفك السفلي؟",
        badgeEn: "Clinical Palpation Exam",
        duration: 8,
        focus: { cx: 0.5, cy: 0.62, scale: 1.08 },
        highlightTargetId: "t-genio",
        defaultParam: 35,
        seeIq: "قدامك صورة حقيقية لفحص الفم بالعيادة: الطبيب يفتح الشفة والمريض يرفع لسانه حتى تبرز حدود اللسان وقاع الفم والحافة المتبقية",
        whyIq: "الصفات العضلية صعب تتكمم بأرقام لأنها تتغير ويه حركة البلع والكلام ولهذا الطبيب يعتمد على الفحص السريري الدقيق مو على أشعة",
        tipIq: "القاعدة: الفحص يتم بالجس اليدوي (Palpation) أثناء تحريك المريض للخدود والشفاه واللسان",
        tipEn: "Difficult to quantify -> clinician evaluates by palpating while patient moves cheeks lips & tongue"
      },
      {
        labelAr: "تأثير القوى القالعة Dislodging Forces",
        badgeEn: "Dislodging Vectors",
        duration: 8,
        focus: { cx: 0.5, cy: 0.68, scale: 1.24 },
        highlightTargetId: "t-mentalis",
        defaultParam: 82,
        seeIq: "الأسهم تتجه من الشفة ومن قاع الفم نحو قمة الحافة حتى توضح شلون العضلتين يتعاركون ويه الطقم ويرفعوه كل ما تحرك الفم",
        whyIq: "من يذوب العظم السفلي تصير العضلات اللي جانت جوه قريبة جداً من سطح الحافة فتقلب الطقم بكل بلعة ريق",
        tipIq: "تقييم العضلات يخص الفك السفلي فقط ويتصنف من Type A إلى Type E",
        tipEn: "Muscle attachments exert dislodging forces against mandibular denture bases"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const crest = toPx(0.49, 0.73);
      const ment = toPx(0.49, 0.84);
      const genio = toPx(0.51, 0.5);
      const col = st.paramVal < 40 ? "#2DD4BF" : st.paramVal < 75 ? "#FBBF24" : "#F87171";
      h2.drawFlowTrack(ctx, [ment, crest], t, col, { width: 2.6, pulseCount: 2, showTip: true });
      h2.drawFlowTrack(ctx, [genio, crest], t, col, { width: 2.6, pulseCount: 2, showTip: true });
      h2.drawFixedGuide(ctx, toPx(0.32, 0.73), toPx(0.66, 0.73), lbl(st, "حافة اللثة المثبتة"), "#38BDF8", true);
    }
  },

  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-muscle-types",
    imageUrl: IMG_MUSCLES,
    imageAlt: "Mandibular muscle attachment classification Types A through E on clinical oral floor view",
    hudTitleAr: "تصنيف عضلات الفك السفلي (Types A-E) ومنطقة الأسنان 22-27",
    hudBadgeEn: "Mandible Types A-E",
    supportsXray: false,
    interactiveParam: {
      labelAr: "التبديل بين فئات العضلات (A إلى E)",
      minLabel: "Type A (ممتاز)",
      maxLabel: "Type E (معدوم)",
      defaultVal: 25,
      formatReadout: (v) => {
        if (v < 20) return { text: "Type A: غشاء مثبت في كل المناطق (مثالي لـ Class I)", tone: "ok" };
        if (v < 40) return { text: "Type B: فقدان الشدقي الأمامي Mentalis فقط (22-27)", tone: "ok" };
        if (v < 62) return { text: "Type C: فقدان الشدقي واللساني (Mentalis + Genioglossus)", tone: "warn" };
        if (v < 82) return { text: "Type D: غشاء مثبت فقط باللساني الخلفي", tone: "bad" };
        return { text: "Type E: لا يوجد غشاء مثبت والخد يحرك اللسان", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.31, y: 0.69 },
      p1: { x: 0.66, y: 0.65 },
      handleLabel: "غير الفئة A إلى E"
    },
    targets: [
      {
        id: "t-22-27",
        posPct: { x: 49, y: 73 },
        labelAr: "منطقة الأسنان الأمامية 22-27",
        titleEn: "Anterior Zone (Teeth 22-27)",
        descIq: "الأسنان السفلية الستة الأمامية من الناب لليمين للناب لليسار (22 إلى 27 بالترقيم الأمريكي) هي المسطرة اللي نقيم بيها Type B و Type C",
        syncKeywords: ["22-27", "Type B", "Type C"]
      },
      {
        id: "t-ment-b",
        posPct: { x: 49, y: 80 },
        labelAr: "فقدان Mentalis (في B و C)",
        titleEn: "Anterior Mentalis Attachment",
        descIq: "بـ Type B ينفقد الارتباط الشدقي الأمامي عند العضلة الذقنية Mentalis هنا فقط بينما اللسان وبقية المناطق بعدهم سليمين",
        syncKeywords: ["Mentalis", "buccal"]
      },
      {
        id: "t-genio-c",
        posPct: { x: 51, y: 53 },
        labelAr: "انضمام Genioglossus (في C)",
        titleEn: "Anterior Genioglossus Loss",
        descIq: "من يصير الضرر بالجهة الأمامية بالشفة واللسان معاً يعني فقدان Mentalis + Genioglossus يدخل المريض فوراً بـ Type C",
        syncKeywords: ["Genioglossus", "Type C"]
      },
      {
        id: "t-post-d",
        posPct: { x: 63, y: 63 },
        labelAr: "المنطقة الخلفية اللسانية (D و E)",
        titleEn: "Posterior Lingual Mucosa",
        descIq: "بـ Type D تنمسح كل اللثة المثبتة بالشفة وبكل مكان ما عدا اللساني الخلفي وبـ Type E تنمسح حتى من الخلف فيلزق الخد باللسان",
        syncKeywords: ["Type D", "Type E", "cheek"]
      }
    ],
    scenarios: [
      {
        labelAr: "الفرق الذهبي بين Type B و Type C",
        badgeEn: "Mentalis vs +Genioglossus",
        duration: 8,
        focus: { cx: 0.5, cy: 0.66, scale: 1.18 },
        highlightTargetId: "t-ment-b",
        defaultParam: 32,
        seeIq: "الحلقة على الشفة السفلية تشير لعضلة Mentalis (فئة B) ومن نرفع الصوت لفئة C تنضاف حلقة ثانية يم اللسان (Genioglossus)",
        whyIq: "لا تنسى هالفرق البسيط: Type B يعني مشكلة أمامية بوجه الشفة فقط أما Type C فمشكلة أمامية بالشفة واللسان معاً",
        tipIq: "الامتحان: Type A و B مقبولان بـ Class I و II بينما Type C يرفع المريض لـ Class III",
        tipEn: "Type B = Mentalis loss | Type C = Mentalis + Genioglossus loss (22-27)"
      },
      {
        labelAr: "علامة الكارثة بـ Type D و Type E",
        badgeEn: "Posterior Loss & Tongue Link",
        duration: 8,
        focus: { cx: 0.52, cy: 0.62, scale: 1.1 },
        highlightTargetId: "t-post-d",
        defaultParam: 90,
        seeIq: "المسار الأحمر يعبر من الخد والشفة لحد اللسان ليوضح إن قاع الفم والدهليز صاروا قطعة وحدة تتحرك سوا",
        whyIq: "بـ Type E المريض لو حرك خده لو مد شفته يتحرك لسانه وياها لأن ما بقى أي حاجز من الـ attached mucosa",
        tipIq: "عبارة Type E الثابتة: No attached mucosa and cheek/lip movement moves the tongue",
        tipEn: "Type D = posterior lingual only | Type E = no attached mucosa -> cheek moves tongue"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const mPt = toPx(0.49, 0.8);
      const gPt = toPx(0.51, 0.53);
      const pPt = toPx(0.63, 0.63);
      if (st.paramVal < 20) {
        h2.drawFixedGuide(ctx, toPx(0.32, 0.73), toPx(0.66, 0.73), lbl(st, "Type A: غشاء مثبت سليم"), "#2DD4BF", false);
      } else if (st.paramVal < 40) {
        h2.drawShockRings(ctx, mPt.x, mPt.y, t, 24, "#FBBF24");
        if (st.labelsVisible) h2.drawCanvasPill(ctx, mPt.x, mPt.y - 26, "Type B: فقدان Mentalis فقط", "#FBBF24");
      } else if (st.paramVal < 62) {
        h2.drawShockRings(ctx, mPt.x, mPt.y, t, 22, "#F59E0B");
        h2.drawShockRings(ctx, gPt.x, gPt.y, t, 22, "#F59E0B");
        h2.drawFixedGuide(ctx, mPt, gPt, lbl(st, "Type C: فقدان الجهتين 22-27"), "#F59E0B", false);
      } else if (st.paramVal < 82) {
        h2.drawShockRings(ctx, pPt.x, pPt.y, t, 24, "#F87171");
        if (st.labelsVisible) h2.drawCanvasPill(ctx, pPt.x - 45, pPt.y - 28, "Type D: لساني خلفي فقط", "#F87171");
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.31, 0.69), mPt, gPt], t, "#F87171", { width: 3, pulseCount: 3, showTip: true });
        if (st.labelsVisible) h2.drawCanvasPill(ctx, gPt.x, gPt.y - 28, "Type E: الخد يحرك اللسان", "#F87171");
      }
    }
  },

  "p6-t2": {
    topicId: "p6-t2",
    simId: "p6-mm-relationship",
    imageUrl: IMG_MM,
    imageAlt: "Mounted complete dentures on articulator showing Class I II III maxillomandibular relationship",
    hudTitleAr: "علاقة الفكين (MM Class I-III) وتموضع الأسنان الصناعية فوق الحافة",
    hudBadgeEn: "MM Classes I-III",
    supportsXray: false,
    interactiveParam: {
      labelAr: "تغير علاقة الفكين وبعد السن عن قمة العظم",
      minLabel: "Class I فوق العظم",
      maxLabel: "Class III معكوسة",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v < 35) return { text: "MM Class I: الأسنان مسنودة مباشرة فوق الحافة وبإطباق متوازن", tone: "ok" };
        if (v < 70) return { text: "MM Class II: الأسنان خارج الحافة + Overjet/Overbite عالي", tone: "warn" };
        return { text: "MM Class III: الأسنان خارج الحافة + عضة معكوسة Crossbite", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.44, y: 0.50 },
      p1: { x: 0.64, y: 0.50 },
      handleLabel: "حرك علاقة الفكين"
    },
    targets: [
      {
        id: "t-overjet",
        posPct: { x: 50, y: 49 },
        labelAr: "التراكب الأمامي والعضة المعكوسة",
        titleEn: "Anterior Overlap / Crossbite",
        descIq: "لما الفك العلوي متقدم هواي (Class II) يزيد الـ Overjet والـ Overbite ولما السفلي متقدم (Class III) نضطر نسوي عضة معكوسة Crossbite حتى ترجع الشفة طبيعية",
        syncKeywords: ["overlap", "Class II", "Class III"]
      },
      {
        id: "t-post-occ",
        posPct: { x: 64, y: 52 },
        labelAr: "الإسناد العظمي الخلفي",
        titleEn: "Residual Ridge Support",
        descIq: "في الحالة المثالية Class I تصف الأسنان الخلفية والأمامية مباشرة فوق عظم الحافة المتبقية فينزل الضغط عمودياً وما يقلب الطقم",
        syncKeywords: ["Class I", "supported"]
      },
      {
        id: "t-lower-cast",
        posPct: { x: 57, y: 68 },
        labelAr: "علاقة الفك السفلي المقابل",
        titleEn: "Opposing Arch Alignment",
        descIq: "نحسب مكان الأسنان الصناعية مقارنة بالحافة المتبقية وبالفك المقابل حتى نحقق الجمال والنطق والإطباق بآن واحد",
        syncKeywords: ["esthetics", "phonetics"]
      }
    ],
    scenarios: [
      {
        labelAr: "القاعدة الذهبية لـ MM Class I",
        badgeEn: "MM Class I Support",
        duration: 8,
        focus: { cx: 0.57, cy: 0.5, scale: 1.15 },
        highlightTargetId: "t-post-occ",
        defaultParam: 18,
        seeIq: "العمود الأخضر يمر من تاج السن العلوي والسن السفلي نازل عدل لقلب القالب الجبسي حتى يثبت إن القوة مسنودة بالعظم",
        whyIq: "كل ما صفينا الأسنان فوق العظم صار الطقم مستقر بالمضغ مثل الطاولة اللي أرجلها جواها بالضبط",
        tipIq: "في Class I: الأسنان مسنودة بالـ residual ridge وتسمح بإطباق طبيعي",
        tipEn: "MM Class I: normal articulation supported by the residual ridge"
      },
      {
        labelAr: "ليش نخرج عن العظم بـ Class II و III؟",
        badgeEn: "MM Class II & III",
        duration: 8,
        focus: { cx: 0.52, cy: 0.5, scale: 1.28 },
        highlightTargetId: "t-overjet",
        defaultParam: 80,
        seeIq: "ميلان خط القوة للأمام أو للخلف يبين إن السن الصناعي طلع بره مركز العظم وهذا يعرض الطقم للانقلاب مثل الرافعة",
        whyIq: "لو الفك السفلي كلش راجع لو رايح لقدام وصفينا السن فوك العظم بالضبط رح يصير شكل وجه المريض مشوه وما يقدر ينطق الحروف عدل فنضطر نطلعه بره العظم",
        tipIq: "الهدف من الخروج في II و III ثلاث كلمات ثابتة: Esthetics + Phonetics + Articulation",
        tipEn: "MM Class II & III: placed outside ridge for esthetics phonetics & articulation"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const shift = ((st.paramVal - 20) / 80) * 0.06;
      const pUp = toPx(0.57 + shift, 0.37);
      const pLow = toPx(0.57, 0.68);
      const col = st.paramVal < 35 ? "#2DD4BF" : st.paramVal < 70 ? "#FBBF24" : "#F87171";
      h2.drawFixedGuide(ctx, pUp, pLow, lbl(st, st.paramVal < 35 ? "إسناد عمودي سليم" : st.paramVal < 70 ? "Class II Overjet" : "Class III Crossbite"), col, false);
      h2.drawFixedAngleArc(ctx, toPx(0.5, 0.49), -0.5, 0.5, 24, lbl(st, "زاوية الإطباق"), col);
    }
  },

  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-class1-vs-class2",
    imageUrl: IMG_CLASS1,
    xrayImageUrl: IMG_OPG_GOOD,
    imageAlt: "Clinical Class I edentulous arches paired with real panoramic OPG radiograph",
    hudTitleAr: "الفئة الكلية Class I مقابل Class II (سريرياً وبأشعة البانوراما)",
    hudBadgeEn: "Class I vs Class II",
    supportsXray: true,
    xrayExplainIq: "بأشعة البانوراما الحقيقية تفرق بوضوح: في Class I يكون ارتفاع العظم >=21 ملم مع فك علوي Type A فقط. أما في Class II فينزل الارتفاع لـ 16-20 ملم والفك العلوي يصير Type A أو B",
    interactiveParam: {
      labelAr: "مقارنة Class I مع Class II بالتشخيص الشامل",
      minLabel: "Class I",
      maxLabel: "Class II",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v < 50) return { text: "Class I: >=21mm | علوي Type A فقط | سفلي A أو B | بدون أمراض", tone: "ok" };
        return { text: "Class II: 16-20mm | علوي Type A أو B | mild systemic", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.36, y: 0.62 },
      p1: { x: 0.36, y: 0.84 },
      handleLabel: "بدل بين Class I و II"
    },
    targets: [
      {
        id: "t-h-comp",
        posPct: { x: 36, y: 74 },
        labelAr: "ارتفاع العظم (>=21 مقابل 16-20)",
        titleEn: "21+ mm vs 16-20 mm",
        descIq: "في الفئة الكلية الأولى عظم السفلي 21 ملم فأكثر وبس ينزل لمدى 16-20 ملم بالبانوراما ينتقل المريض فوراً للفئة الثانية",
        syncKeywords: ["21 mm", "16 to 20 mm"]
      },
      {
        id: "t-max-comp",
        posPct: { x: 50, y: 29 },
        labelAr: "فخ الفك العلوي (A مقابل A/B)",
        titleEn: "Type A vs Type A or B Maxilla",
        descIq: "هاي أشهر مصيدة بالامتحان: في Class I الفك العلوي يقبل Type A فقط بس في Class II يقبل Type A أو B بينما السفلي يقبل A أو B بالاثنين",
        syncKeywords: ["Type A maxilla", "Type A or B maxilla"]
      },
      {
        id: "t-mod-comp",
        posPct: { x: 65, y: 74 },
        labelAr: "الأمراض الجهازية الخفيفة (Class II)",
        titleEn: "Minor & Mild Systemic Modifiers",
        descIq: "بـ Class II تبدي تظهر العوامل النفسية الخفيفة ونمط حياة المريض والأمراض العامة الخفيفة مثل سكري مسيطر عليه إله أثر بسيط بالفم",
        syncKeywords: ["Minor modifiers", "systemic"]
      }
    ],
    scenarios: [
      {
        labelAr: "الفئة المثالية Class I",
        badgeEn: "All 4 Favorable (Class I)",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.04 },
        highlightTargetId: "t-max-comp",
        defaultParam: 15,
        xraySuggested: false,
        xrayExplainIq: "في أشعة البانوراما لـ Class I يكون ارتفاع العظم ممتاز (21 ملم فأكثر) والفك العلوي Type A فقط",
        seeIq: "اضغط زر أشعة X-Ray أو تشريح ↔ أشعة حتى تقارن الفم السليم سريرياً ويه أشعة البانوراما الحقيقية مالته",
        whyIq: "الطبيب ينجح بـ Class I باستخدام طرق الطقم التقليدية الاعتيادية بدون الحاجة لجراحة ترقيعية أو زرع معقد",
        tipIq: "شروط Class I الأربعة: 21mm+ عظم + علوي A فقط + عضلات A/B + علاقة فكين I",
        tipEn: "Class I: >=21mm + Type A maxilla + Type A/B mandible + MM Class I"
      },
      {
        labelAr: "أشعة Class II ونزول العظم",
        badgeEn: "Class II Real OPG View",
        duration: 8,
        focus: { cx: 0.45, cy: 0.68, scale: 1.2 },
        highlightTargetId: "t-h-comp",
        defaultParam: 80,
        xraySuggested: true,
        xrayExplainIq: "هنا بالبانوراما الحقيقية نقيس أضعف نقطة لتحديد نزول العظم إلى مدى 16-20 ملم بـ Class II وبنفس الوقت تبدي العوامل الجهازية الخفيفة",
        seeIq: "الأشعة الحقيقية تعرض قياس ارتفاع الفك السفلي بالجهتين وتوضح استمرار بقاء علاقة الفكين Class I بعد",
        whyIq: "في Class II يبدأ تآكل مستمر للتراكيب الساندة لكن بعده قابل للعلاج بأطقم كاملة مع مراعاة نفسية المريض وصحته العامة",
        tipIq: "Class II يتميز بـ: Continued physical degradation + mild systemic disease + minor modifiers",
        tipEn: "Class II: 16-20mm + Type A/B maxilla + mild systemic / psychosocial modifiers"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const isII = st.paramVal >= 50;
      const col = isII ? "#FBBF24" : "#2DD4BF";
      drawHeightGauge(ctx, toPx, h2, st, 0.36, isII ? 0.7 : 0.64, 0.85, col, isII ? "Class II: 16-20 mm" : "Class I: >= 21 mm");
      h2.drawFixedGuide(ctx, toPx(0.5, 0.29), toPx(0.65, 0.74), lbl(st, isII ? "علوي Type A/B + mild systemic" : "علوي Type A فقط"), col, true);
    }
  },

  "p8-t1": {
    topicId: "p8-t1",
    simId: "p8-fig14-class1",
    imageUrl: IMG_CLASS1,
    xrayImageUrl: IMG_OPG_GOOD,
    imageAlt: "Figure 14 Class I clinical record with matching real panoramic radiograph",
    hudTitleAr: "السجل السريري والشعاعي لحالة Class I (Figure 14 A-F)",
    hudBadgeEn: "Figure 14 A-F Class I",
    supportsXray: true,
    xrayExplainIq: "صورة Figure 14A هي أشعة بانوراما حقيقية لمريض Class I وتؤكد وجود ارتفاع عظمي سليم يتجاوز 21 ملم بالجانبين مع قوس فكي متكامل",
    interactiveParam: {
      labelAr: "مراجعة صور حالة Figure 14 A إلى F",
      minLabel: "14A: بانوراما",
      maxLabel: "14F: القوالب",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v < 35) return { text: "Fig 14A-B: أشعة البانوراما (>=21mm) + الفك العلوي Type A", tone: "ok" };
        if (v < 70) return { text: "Fig 14C-D: السفلي ويه اللسان بوضع الراحة ثم الرفع (A/B)", tone: "ok" };
        return { text: "Fig 14E-F: حافة سفلية واضحة وقوالب مركبة بعلاقة Class I", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.28, y: 0.32 },
      p1: { x: 0.72, y: 0.32 },
      handleLabel: "تصفح Fig 14 A-F"
    },
    targets: [
      {
        id: "t-14a",
        posPct: { x: 36, y: 74 },
        labelAr: "البانوراما 14A (>=21 mm)",
        titleEn: "Fig 14A Panoramic >=21 mm",
        descIq: "أول خطوة بتوثيق الحالة هي البانوراما 14A اللي تثبت إن أقل نقطة بالعظم السفلي قياسها 21 ملم فأكثر",
        syncKeywords: ["Fig 14", "21 mm"]
      },
      {
        id: "t-14b",
        posPct: { x: 50, y: 29 },
        labelAr: "العلوي Type A (صورة 14B)",
        titleEn: "Fig 14B Maxillary Type A",
        descIq: "صورة 14B تراوينا الفك العلوي المثالي بحافته العريضة ودهاليزه العميقة وخلوه من أي عوائق",
        syncKeywords: ["Type A", "maxilla"]
      },
      {
        id: "t-14cd",
        posPct: { x: 50, y: 65 },
        labelAr: "اللسان بالراحة والرفع (14C-D)",
        titleEn: "Fig 14C-D Tongue Rest & Elevated",
        descIq: "ناخذ صورتين للفك السفلي: وحدة اللسان مرتاح بيها (14C) والثانية رافع لسانه (14D) حتى نختبر عضلات قاع الفم Type A أو B",
        syncKeywords: ["resting", "elevated"]
      }
    ],
    scenarios: [
      {
        labelAr: "الفحص السريري لـ Figure 14",
        badgeEn: "Clinical Views 14B-E",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.06 },
        highlightTargetId: "t-14cd",
        defaultParam: 55,
        xraySuggested: false,
        xrayExplainIq: "عند تفعيل الأشعة تطلعلك صورة Figure 14A البانوراما الحقيقية الموازية لهذه الحافة العظمية الممتازة",
        seeIq: "تشوف الفم النظيف بالصورة السريرية وتقدر تقسم الشاشة ويه البانوراما الحقيقية بأي لحظة عبر زر تشريح ↔ أشعة",
        whyIq: "فحص اللسان بوضعين (الراحة والرفع) ضروري حتى نشوف هل قاع الفم يتحرك لفوك الحافة لو باقي مستقر بمكانه",
        tipIq: "سجل Figure 14 يثبت Class I: بانوراما >=21 + علوي A + لسان راحة ورفع (A/B) + قوالب Class I",
        tipEn: "Fig 14 A-F documents Class I across OPG intraoral views and casts"
      },
      {
        labelAr: "لقطة أشعة Figure 14A الحقيقية",
        badgeEn: "Fig 14A Real OPG",
        duration: 8,
        focus: { cx: 0.45, cy: 0.68, scale: 1.2 },
        highlightTargetId: "t-14a",
        defaultParam: 18,
        xraySuggested: true,
        xrayExplainIq: "في هذه الأشعة الحقيقية لـ Figure 14A ارتفاع العظم وافر جداً وسهل التعامل معه بطقم تقليدي",
        seeIq: "الأشعة الحقيقية تفتحلك القياس الكامل لجسم الفك السفلي والارتفاق وتبين سمك العظم الكبير",
        whyIq: "الطبيب يحتاج البانوراما حتى يطمئن إن ماكو جذور مكسورة باقية جوه اللثة أو أكياس عظمية قبل ما يصنف الحالة Class I",
        tipIq: "في Class I: المريض يمتلك Type A maxilla و Type A or B mandible",
        tipEn: "Fig 14A OPG verifies >=21 mm height with zero pathology"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      drawHeightGauge(ctx, toPx, h2, st, 0.36, 0.64, 0.85, "#2DD4BF", "Fig 14A: >= 21 mm");
      h2.drawShockRings(ctx, toPx(0.5, 0.65).x, toPx(0.5, 0.65).y, t, 24, "#38BDF8");
    }
  },

  "p9-t1": {
    topicId: "p9-t1",
    simId: "p9-fig15-class2",
    imageUrl: IMG_MUSCLES,
    xrayImageUrl: IMG_OPG_GOOD,
    imageAlt: "Figure 15 Class II mandibular exam paired with panoramic radiograph",
    hudTitleAr: "السجل السريري والشعاعي لحالة Class II (Figure 15 A-H)",
    hudBadgeEn: "Figure 15 A-H Class II",
    supportsXray: true,
    xrayExplainIq: "في الشكل 15A تنزل قراءة البانوراما الحقيقية إلى مدى 16-20 ملم عند أضعف نقطة عمودية مما يثبت انتقال المريض من Class I إلى Class II",
    interactiveParam: {
      labelAr: "متابعة صور السجل Fig 15 A إلى H",
      minLabel: "15A: بانوراما 16-20",
      maxLabel: "15H: قوالب Class I",
      defaultVal: 45,
      formatReadout: (v) => {
        if (v < 35) return { text: "15A-B: بانوراما (16-20 ملم) + فك علوي Type A أو B", tone: "warn" };
        if (v < 70) return { text: "15C-F: فحص السفلي بالراحة والرفع (عضلات Type A أو B)", tone: "warn" };
        return { text: "15G-H: قوالب مركبة وعلاقة فكين ما زالت Class I طبيعية", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.32, y: 0.72 },
      p1: { x: 0.66, y: 0.72 },
      handleLabel: "تصفح Fig 15 A-H"
    },
    targets: [
      {
        id: "t-15a",
        posPct: { x: 36, y: 74 },
        labelAr: "هـبوط البانوراما (16-20 mm)",
        titleEn: "Fig 15A Panoramic 16-20 mm",
        descIq: "بالبانوراما 15A ينزل أقل ارتفاع عظمي إلى 16-20 ملم يعني العظم بدا يتآكل بوضوح مقارنة بـ 21+ ملم بـ Class I",
        syncKeywords: ["Fig 15", "16 to 20 mm"]
      },
      {
        id: "t-15b",
        posPct: { x: 49, y: 80 },
        labelAr: "عمق الدهليز والعضلات (A/B)",
        titleEn: "Fig 15C-F Mandibular Vestibule",
        descIq: "بالعيادة نفحص الدهليز الشفوي ورفع اللسان (15C-F) ونشوف إن عضلات الفك السفلي بعدهي Type A أو B وتأثيرها على الثبات محدود",
        syncKeywords: ["Type A or B"]
      },
      {
        id: "t-15h",
        posPct: { x: 51, y: 53 },
        labelAr: "بقاء علاقة الفكين Class I",
        titleEn: "Fig 15H Class I MM Casts",
        descIq: "بالرغم إن المريض صار Class II كلياً إلا إن القوالب المركبة 15H بعدهي بعلاقة Class I طبيعية بدون تقدم أو تأخر فكي",
        syncKeywords: ["Class I maxillomandibular"]
      }
    ],
    scenarios: [
      {
        labelAr: "الفحص السريري لـ Figure 15",
        badgeEn: "Clinical Exam Fig 15",
        duration: 8,
        focus: { cx: 0.5, cy: 0.62, scale: 1.08 },
        highlightTargetId: "t-15b",
        defaultParam: 52,
        xraySuggested: false,
        xrayExplainIq: "بالأشعة الحقيقية لـ 15A نتاكد إن قياس أقل نقطة نزل فعلاً إلى مدى 16 إلى 20 ملم",
        seeIq: "صورة الفم السريرية توضح قصر الحافة شوية عن المثال الأول وياها فحص الشفة ورفع اللسان بنفس الخطوات",
        whyIq: "تغير ارتفاع الحافة وتأثير العضلات المحدود يجبر الطبيب ياخذ طبعة حدودية Border molding أدق حتى يثبت الطقم",
        tipIq: "ركز بالفرق: Figure 14 يخص Class I أما Figure 15 A-H يخص Class II",
        tipEn: "Fig 14 = Class I | Fig 15 A-H = Class II"
      },
      {
        labelAr: "البانوراما الحقيقية لـ 16-20 ملم",
        badgeEn: "Fig 15A Real OPG",
        duration: 8,
        focus: { cx: 0.45, cy: 0.72, scale: 1.24 },
        highlightTargetId: "t-15a",
        defaultParam: 22,
        xraySuggested: true,
        xrayExplainIq: "الأشعة الحقيقية تبين إن الفك بعده يحتفظ بكتلة عظمية جيدة بين 16-20 ملم لكن أقل من عتبة الـ 21 ملم",
        seeIq: "الخط الأصفر على الأشعة الحقيقية يقيس الارتفاع المتوسط 16-20 ملم بالبانوراما",
        whyIq: "هذا الرقم المتوسط يكشف إن المريض دخل مرحلة التدهور المستمر قبل ما يوصل لمراحل الانهيار الجراحية",
        tipIq: "في Class II الشاملة تبقى علاقة الفكين نفسها Class I لا غير",
        tipEn: "Class II still maintains Class I maxillomandibular relationship"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      drawHeightGauge(ctx, toPx, h2, st, 0.36, 0.68, 0.85, "#FBBF24", "Fig 15A: 16-20 mm");
      h2.drawFlowTrack(ctx, [toPx(0.49, 0.8), toPx(0.51, 0.53)], t, "#FBBF24", { width: 2.2, pulseCount: 2 });
    }
  },

  "p10-t1": {
    topicId: "p10-t1",
    simId: "p10-class3",
    imageUrl: IMG_CLASS4,
    xrayImageUrl: IMG_OPG_SEVERE,
    imageAlt: "Clinical resorbed ridge paired with authentic panoramic OPG radiograph for Class III evaluation",
    hudTitleAr: "مختبر Class III الشامل (عظم 11-15 ملم + زرع بدون ترقيع + جفاف الفم)",
    hudBadgeEn: "Class III (11-15 mm)",
    supportsXray: true,
    xrayExplainIq: "على أشعة البانوراما الحقيقية لـ Class III يبين ارتفاع العظم 11-15 ملم (أو 18-20 بالحد الأعلى للمدى) وهو يكفي غالباً لوضع زرعات بسيطة بدون الحاجة لترقيع عظمي",
    interactiveParam: {
      labelAr: "الارتفاع المتبقي وخيار الزرعات البسيطة في Class III",
      minLabel: "11 mm",
      maxLabel: "15-20 mm",
      defaultVal: 45,
      formatReadout: (v) => {
        const mm = Math.round(11 + (v / 100) * 7);
        return { text: `${mm} mm -> Class III: جراحة بسيطة أو زرعات بدون ترقيع`, tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.5, y: 0.72 },
      p1: { x: 0.5, y: 0.86 },
      handleLabel: "اضبط ارتفاع العظم"
    },
    targets: [
      {
        id: "t-c3-bone",
        posPct: { x: 50, y: 78 },
        labelAr: "عظم 11-15 ملم وزراعة بدون ترقيع",
        titleEn: "11-15 mm (No Augmentation)",
        descIq: "شوف دكتور هاي الحافة المتآكلة في Class III يكون عظمها 11 إلى 15 ملم وتحتاج تعديل جراحي بسيط أو زرعات قصيرة بسيطة بدون ترقيع عظم (no augmentation)",
        syncKeywords: ["11 to 15", "augmentation"]
      },
      {
        id: "t-c3-imp",
        posPct: { x: 37, y: 76 },
        labelAr: "فحص الثقبة والـ 18-20 ملم",
        titleEn: "18-20 mm Interarch Space",
        descIq: "المسافة بين الفكين هنا محدودة (18-20 ملم) واحتمال المريض يحتاج جراحة تجميل لثة أو تقليص حدبة متضخمة حتى يصير مجال للأسنان",
        syncKeywords: ["implant", "surgical revision"]
      },
      {
        id: "t-c3-max",
        posPct: { x: 50, y: 39 },
        labelAr: "علوي Type C وعوامل Class III",
        titleEn: "Type C & Xerostomia/TMD",
        descIq: "في Class III يصير الفك العلوي Type C وعضلات السفلي Type C وتظهر العوامل المشهورة: جفاف الفم Xerostomia ولسان كبير ومفصل فكي ومنعكس قيء نشط",
        syncKeywords: ["Type C", "Xerostomia", "large tongue"]
      }
    ],
    scenarios: [
      {
        labelAr: "سريري Class III مقابل أشعته الحقيقية",
        badgeEn: "Clinical vs Real OPG",
        duration: 8,
        focus: { cx: 0.5, cy: 0.54, scale: 1.08 },
        highlightTargetId: "t-c3-bone",
        defaultParam: 45,
        xraySuggested: false,
        xrayExplainIq: "على أشعة البانوراما الحقيقية يظهر العظم منخفضاً لكنه بعده كافٍ لزرعات بسيطة بدون عمليات ترقيع معقدة",
        seeIq: "الصورة السريرية تظهر ضمور الدهليز والحافة والأنف تقدر تقارنها فوراً بالأشعة الحقيقية عبر زر أشعة X-Ray أو الشاشة المقسومة",
        whyIq: "بـ Class III الطقم التقليدي وحده يواجه صعوبة كبيرة بس الجراحة البسيطة أو وضع زرعتين بالسفلي يحولون النتيجة لنجاح ممتاز بدون ترقيع",
        tipIq: "مصيدة امتحان مؤكدة: بـ Class III يكون الزرع Simple implant placement with NO augmentation",
        tipEn: "Class III: 11-15mm + Type C + simple implants without bone augmentation"
      },
      {
        labelAr: "العوامل الجهازية والفموية لـ Class III",
        badgeEn: "Xerostomia Gag & Large Tongue",
        duration: 8,
        focus: { cx: 0.5, cy: 0.52, scale: 1.2 },
        highlightTargetId: "t-c3-max",
        defaultParam: 28,
        xraySuggested: true,
        xrayExplainIq: "توضح هذه الأشعة البانوراما الحقيقية تناقص ارتفاع العظم الفكي والسنخي الذي يرافق مرحلة Class III",
        seeIq: "الحلقات تركز على علاقة الفكين (تصير I أو II أو III) وعلى اللسان وجفاف اللعاب",
        whyIq: "اللعاب هو الصمغ الطبيعي اللي يلصق الطقم بالحنك فمن يصير عند المريض Xerostomia وجفاف شديد يوكع الطقم حتى لو الطبعة ممتازة",
        tipIq: "قائمة Class III: مسافة 18-20mm + جفاف فم + لسان كبير + مفصل فكي + قيء نشط قابل للسيطرة",
        tipEn: "Xerostomia + TMD + large tongue + hyperactive gag (without medication)"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const mm = Math.round(11 + (st.paramVal / 100) * 7);
      drawHeightGauge(ctx, toPx, h2, st, 0.37, 0.72, 0.85, "#FBBF24", `${mm} mm (Class III)`);
      h2.drawShockRings(ctx, toPx(0.5, 0.39).x, toPx(0.5, 0.39).y, t, 26, "#38BDF8");
    }
  },

  "p10-t2": {
    topicId: "p10-t2",
    simId: "p10-class4-intro",
    imageUrl: IMG_CLASS4,
    imageAlt: "Authentic intraoral clinical photo of severe Class IV atrophy with hyperplastic mobile upper tissue and flat lower ridge",
    hudTitleAr: "حالة Class IV المنهكة: الزوائد المترهلة والضمور والموانع الأربعة",
    hudBadgeEn: "Class IV 4 Barriers",
    supportsXray: false,
    interactiveParam: {
      labelAr: "تجمع الموانع الأربعة التي تمنع الطقم بدون جراحة",
      minLabel: "مانع 1-2",
      maxLabel: "4 موانع مجتمعة",
      defaultVal: 78,
      formatReadout: (v) => {
        if (v < 35) return { text: "مانع 1 و 2: فقدان عظم شديد + عضلات تقتلع الطقم", tone: "bad" };
        if (v < 70) return { text: "مانع 3: غياب التناغم الإطباقي بين القوسين", tone: "bad" };
        return { text: "كل الموانع الأربعة: تستلزم إعادة بناء جراحية وإحالة حتمية", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.34, y: 0.22 },
      p1: { x: 0.5, y: 0.78 },
      handleLabel: "افحص الموانع الـ 4"
    },
    targets: [
      {
        id: "t-b1",
        posPct: { x: 50, y: 78 },
        labelAr: "1. ضمور الفك السفلي الشديد",
        titleEn: "Severe Bone Volume Loss",
        descIq: "شوف دكتور الفك السفلي بالصورة الحقيقية صاير مسطح تماماً بنفس مستوى قاع الفم والخد ماكو أي ارتفاع عظمي يسند الطقم السفلي",
        syncKeywords: ["debilitated", "bone volume"]
      },
      {
        id: "t-b2",
        posPct: { x: 34, y: 22 },
        labelAr: "2. انعدام الدهاليز وتداخل العضلات",
        titleEn: "Obliterated Vestibules & Muscles",
        descIq: "انمسح الدهليز بالكامل وصارت أربطة الشفة والخد لازگة بقمة الحافة فبأقل حركة للوجه يوكع الطقم",
        syncKeywords: ["muscle", "reconstruction"]
      },
      {
        id: "t-b3",
        posPct: { x: 50, y: 39 },
        labelAr: "3 و 4. الزوائد المترهلة وخلل القوسين",
        titleEn: "Hyperplastic Tissue & Disharmony",
        descIq: "فوك تشوف الأنسجة الليفية الزائدة المترهلة (flabby ridge) اللي تتحرك مثل الجلي تحت الطقم وياها عدم تناغم القوسين ومشاكل المفصل TMJ",
        syncKeywords: ["disharmony", "temporomandibular"]
      }
    ],
    scenarios: [
      {
        labelAr: "ليش الطقم التقليدي يفشل هنا؟",
        badgeEn: "4 Clinical Barriers",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.06 },
        highlightTargetId: "t-b3",
        defaultParam: 80,
        seeIq: "هذه صورة سريرية حقيقية لحالة Class IV: زوائد لحمية مترهلة بالعلوي مع انعدام الدهليز العلوي وتسطح شبه كامل بالحافة السفلية",
        whyIq: "لو اخذت طبعة مباشرة فوق هاي اللثة المترهلة والعظم الممسوح فالطقم رح يتمايل يمين ويسار ويسبب تقرحات مزمنة ولا يثبت أبداً",
        tipIq: "أربع موانع في Class IV: فقدان عظم شديد + عضلات سلبية + عدم تناغم قوسين + مشاكل TMJ",
        tipEn: "4 barriers prevent conventional therapy: bone loss + muscle interference + disharmony + TMJ"
      },
      {
        labelAr: "متى نحول للجراح إعادة البناء؟",
        badgeEn: "Surgical Reconstruction",
        duration: 8,
        focus: { cx: 0.5, cy: 0.62, scale: 1.2 },
        highlightTargetId: "t-b1",
        defaultParam: 92,
        seeIq: "السهم الأحمر يربط الشوكة الأنفية والأنسجة المترهلة بالأعلى مع الحافة الممسوحة بالأسفل لتحديد نقاط التدخل الجراحي",
        whyIq: "قبل ما نبدي بالتعويضات لازم الجراح يشيل الزوائد المترهلة أو يعمق الدهليز أو يزرع ويرقع العظم حتى يصنع قاعدة ثابتة للطقم",
        tipIq: "أغلب مرضى Class IV هم الأكثر تعباً (Most debilitated) ويحتاجون إعادة بناء جراحية وإحالة",
        tipEn: "Surgical reconstruction almost always indicated before denture fabrication"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const p1 = toPx(0.34, 0.22);
      const p2 = toPx(0.5, 0.39);
      const p3 = toPx(0.5, 0.78);
      h2.drawFlowTrack(ctx, [p1, p2, p3], t, "#F87171", { width: 2.8, pulseCount: 3 });
      h2.drawShockRings(ctx, p3.x, p3.y, t, 28, "#F87171");
      if (st.labelsVisible) h2.drawCanvasPill(ctx, p2.x, p2.y - 26, "زوائد مترهلة + ضمور شديد = جراحة مسبقة", "#F87171");
    }
  },

  "p11-t1": {
    topicId: "p11-t1",
    simId: "p11-class4-details",
    imageUrl: IMG_CLASS4,
    xrayImageUrl: IMG_OPG_SEVERE,
    imageAlt: "Class IV severe resorption clinical view paired with real panoramic radiograph showing <=10mm bone height",
    hudTitleAr: "ضمور 10 ملم فأقل والزوائد المترهلة والتخطيط الجراحي المعقد (Class IV)",
    hudBadgeEn: "Class IV (<=10mm + Aug)",
    supportsXray: true,
    xrayExplainIq: "بأشعة البانوراما الحقيقية لـ Class IV تشوف كارثة العظم واضحة: الفك السفلي صار خيط رفيع بارتفاع 10 ملم أو أقل والثقبة الذقنية طلعت على السطح العلوي والجيوب بالعلوي نازلة فلازم ترقيع عظمي augmentation قبل أي زرع",
    interactiveParam: {
      labelAr: "انحدار ارتفاع العظم تحت 10 ملم وحاجة الترقيع",
      minLabel: "10 mm",
      maxLabel: "4 mm + ترقيع",
      defaultVal: 65,
      formatReadout: (v) => {
        const mm = Math.round(10 - (v / 100) * 6);
        return { text: `${mm} mm -> Class IV: ترقيع عظم + أعراض عصبية + مريض معاند`, tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.37, y: 0.70 },
      p1: { x: 0.37, y: 0.85 },
      handleLabel: "قياس الضمور <=10mm"
    },
    targets: [
      {
        id: "t-c4-10",
        posPct: { x: 50, y: 78 },
        labelAr: "ضمور سفلي 10 ملم فأقل (Type IV)",
        titleEn: "Mandibular <=10 mm & Type D/E",
        descIq: "بالعيادة الفك السفلي مسطح وبالأشعة الحقيقية طوله 10 ملم فأقل وعضلاته Type D أو E يعني لا عظم باقي ولا لثة مثبتة باقية",
        syncKeywords: ["10 mm or less", "Type D or E"]
      },
      {
        id: "t-c4-aug",
        posPct: { x: 50, y: 39 },
        labelAr: "زوائد مترهلة وحاجة للترقيع",
        titleEn: "Flabby Tissue & Bone Augmentation",
        descIq: "فوك تشوف حافة أمامية متضخمة متحركة (Type D maxilla) وأسفلها عظم ممسوح يتطلب إزالة زوائد أو ترقيع عظمي Bone Augmentation قبل الزرع",
        syncKeywords: ["augmentation", "surgical"]
      },
      {
        id: "t-c4-ans",
        posPct: { x: 50, y: 23 },
        labelAr: "الشوكة الأنفية واللسان المنكمش",
        titleEn: "Nasal Spine Paresthesia & Tongue",
        descIq: "تبرز الشوكة الأنفية الأمامية فوك ويصير المريض عنده خدر أو حرقة عصبية (paresthesia/dysesthesia) ولسان منكمش للخلف (retracted) ومنعكس قيء يحتاج أدوية",
        syncKeywords: ["Type D", "retracted", "paresthesia"]
      }
    ],
    scenarios: [
      {
        labelAr: "الواقع السريري vs أشعة <=10 ملم",
        badgeEn: "Clinical vs Real <=10mm OPG",
        duration: 8,
        focus: { cx: 0.5, cy: 0.54, scale: 1.06 },
        highlightTargetId: "t-c4-aug",
        defaultParam: 70,
        xraySuggested: false,
        xrayExplainIq: "على البانوراما الحقيقية الفك السفلي صار نحيفاً جداً <=10mm والثقبة الذقنية مكشوفة على القمة",
        seeIq: "قدامك بالصورة السريرية الحقيقية الزوائد المترهلة بالعلوي والحافة الممسوحة بالسفلي واضغط على تشريح ↔ أشعة حتى تشوف بانوراما الضمور الحقيقية <=10 ملم",
        whyIq: "من يذوب العظم لـ 10 ملم فأقل ما نقدر نخلي زرعات مباشرة لأن البرغي يثقب الفك من جوه أو يكسره فلازم نسوي ترقيع عظمي Augmentation أولاً",
        tipIq: "أشهر مقارنة امتحان: Class III (بدون ترقيع No augmentation) مقابل Class IV (يحتاج ترقيع Bone augmentation)",
        tipEn: "Class IV: <=10mm + Type D maxilla + Type D/E mandible + augmentation needed"
      },
      {
        labelAr: "الأشعة الحقيقية للضمور الشديد",
        badgeEn: "Real Class IV Atrophy OPG",
        duration: 8,
        focus: { cx: 0.48, cy: 0.68, scale: 1.2 },
        highlightTargetId: "t-c4-10",
        defaultParam: 90,
        xraySuggested: true,
        xrayExplainIq: "هذه هي صورة البانوراما الحقيقية لضمور <=10 ملم: لاحظ رقة العظم الشديدة وانخفاض الجيب الفكي وبروز الخطر العصبي",
        seeIq: "الأشعة البانوراما الحقيقية توضح سمك الفك الشريطي الضعيف وتفسر ليش المريض يحس بخدر أو ألم كهربائي من الطقم",
        whyIq: "ضغط الطقم المباشر على العصب الذقني المكشوف يسبب paresthesia (خدر) أو dysesthesia (ألم حارق) وغالباً يكون المريض معاند refractory أو عنده أمراض عصبية مثل ataxia",
        tipIq: "احفظ علامات Class IV الفارقة: خدر paresthesia + ترنح ataxia + لسان retracted + قيء يحتاج medication + مريض refractory",
        tipEn: "Paresthesia/dysesthesia + ataxia + retracted tongue + medicated gag + refractory"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const mm = Math.round(10 - (st.paramVal / 100) * 6);
      drawHeightGauge(ctx, toPx, h2, st, 0.37, 0.74, 0.85, "#F87171", `${mm} mm (<=10mm)`);
      h2.drawShockRings(ctx, toPx(0.5, 0.23).x, toPx(0.5, 0.23).y, t, 22, "#F87171");
      h2.drawFixedGuide(ctx, toPx(0.5, 0.39), toPx(0.5, 0.78), lbl(st, "حاجة لـ Bone Augmentation + جراحة"), "#FBBF24", true);
    }
  },

  "p12-t1": {
    topicId: "p12-t1",
    simId: "p12-integration",
    imageUrl: IMG_MM,
    imageAlt: "Mounted denture casts illustrating worst-criterion classification integration",
    hudTitleAr: "قاعدة الدمج بالـ Checklist (أسوأ معيار يحدد الفئة) والمحاور الثلاثة",
    hudBadgeEn: "Worst-Criterion Rule",
    supportsXray: false,
    interactiveParam: {
      labelAr: "تجربة قاعدة المعيار الأسوأ (Single Worst Criterion)",
      minLabel: "كلها I",
      maxLabel: "معيار واحد IV",
      defaultVal: 60,
      formatReadout: (v) => {
        if (v < 25) return { text: "كل المعايير I -> النتيجة الكلية Class I", tone: "ok" };
        if (v < 50) return { text: "معيار واحد II والباقي I -> يرتفع الكل إلى Class II", tone: "warn" };
        if (v < 75) return { text: "معيار واحد III والباقي I -> يرتفع الكل إلى Class III", tone: "warn" };
        return { text: "معيار واحد IV والباقي I -> يرتفع الكل إلى Class IV", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.43, y: 0.34 },
      p1: { x: 0.76, y: 0.68 },
      handleLabel: "اختبر أسوأ معيار"
    },
    targets: [
      {
        id: "t-diff1",
        posPct: { x: 57, y: 37 },
        labelAr: "1. كمية العظم وبنية الدعم",
        titleEn: "1. Bone Support Available",
        descIq: "أول محور يفرق بين الفئات الأربع هو شكد عندنا عظم وأنسجة تسند الطقم بالعيادة",
        syncKeywords: ["bone support", "worst"]
      },
      {
        id: "t-diff2",
        posPct: { x: 64, y: 52 },
        labelAr: "2. الحاجة للجراحة والزرع",
        titleEn: "2. Surgical & Implant Need",
        descIq: "ثاني محور هو هل الحالة تنحل بطقم تقليدي لو تحتاج جراحة ما قبل التعويض أو ترقيع وزرعات",
        syncKeywords: ["surgical", "implants"]
      },
      {
        id: "t-diff3",
        posPct: { x: 43, y: 48 },
        labelAr: "3. تعقيد إدارة المريض",
        titleEn: "3. Patient Management Complexity",
        descIq: "ثالث محور هو تعقيد التعامل النفسي والسلوكي وصحة المريض العامة مثل السكري أو الترنح العصبي أو العناد",
        syncKeywords: ["patient management", "integration"]
      }
    ],
    scenarios: [
      {
        labelAr: "قاعدة أسوأ معيار بالـ Checklist",
        badgeEn: "Worst Criterion Rule",
        duration: 8,
        focus: { cx: 0.56, cy: 0.48, scale: 1.08 },
        highlightTargetId: "t-diff1",
        defaultParam: 62,
        seeIq: "الخط يربط النقاط التشخيصية حتى يشوفك إن لو المريض مثالي بكل شي بس طلع عنده معيار واحد Class III فالفئة النهائية كلها تصير Class III",
        whyIq: "بالسلسلة الحديدية قوتها تقاس بأضعف حلقة فلو كان العظم 25 ملم بس العضلات Type E ما تقدر تسوي طقم ناجح بمعايير Class I",
        tipIq: "انتبه بالمسائل السريرية: ما ناخذ معدل الحساب للمعايير بل ناخذ أسوأ معيار يسحب المريض لفئته",
        tipEn: "One single criterion in a more severe class moves the entire patient to that class"
      },
      {
        labelAr: "الملامح الثلاثة المختصرة للنظام",
        badgeEn: "3 Differentiating Features",
        duration: 8,
        focus: { cx: 0.54, cy: 0.52, scale: 1.2 },
        highlightTargetId: "t-diff3",
        defaultParam: 85,
        seeIq: "المحاور الثلاثة تلخص كل تصنيف ACP بثلاث نقاط عملية يتفق عليها الطالب والأستاذ والجراح",
        whyIq: "من تفهم هاي النقاط الثلاث يصير اختيار الخطة العلاجية تلقائي وسهل بدون حفظ أعمى",
        tipIq: "ثلاثية صفحة 12: دعم العظم + الحاجة للجراحة + تعقيد إدارة المريض",
        tipEn: "3 features: Bone support + Surgical needs + Patient management complexity"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const col = st.paramVal < 25 ? "#2DD4BF" : st.paramVal < 75 ? "#FBBF24" : "#F87171";
      const outCls = st.paramVal < 25 ? "Class I" : st.paramVal < 50 ? "Class II" : st.paramVal < 75 ? "Class III" : "Class IV";
      h2.drawFlowTrack(ctx, [toPx(0.43, 0.48), toPx(0.57, 0.37), toPx(0.64, 0.52)], t, col, { width: 2.5, pulseCount: 2, showTip: true });
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, toPx(0.56, 0.24).x, toPx(0.56, 0.24).y, `النتيجة بالـ Checklist: ${outCls}`, col);
      }
    }
  },

  "p13-t1": {
    topicId: "p13-t1",
    simId: "p13-synthesis",
    imageUrl: IMG_MAXILLA,
    imageAlt: "Anatomical synthesis map linking Roman numerals and letter classifications",
    hudTitleAr: "خريطة الربط الذهني قبل الجدول النهائي (الأرقام الرومانية مقابل الحروف)",
    hudBadgeEn: "Pre-Table Synthesis",
    supportsXray: false,
    interactiveParam: {
      labelAr: "التمييز السريع بين رموز التصنيف الأربعة",
      minLabel: "أرقام رومانية I-IV",
      maxLabel: "حروف A-D / A-E",
      defaultVal: 45,
      formatReadout: (v) => {
        if (v < 50) return { text: "أرقام رومانية: عظم السفلي (I-IV) + علاقة الفكين (I-III)", tone: "ok" };
        return { text: "حروف إنجليزية: شكل العلوي (A-D) + عضلات السفلي (A-E)", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "arc",
      center: { x: 0.5, y: 0.52 },
      rx: 0.24,
      ry: 0.24,
      startAngle: -Math.PI * 0.8,
      spanAngle: Math.PI * 1.6,
      handleLabel: "افصل الرموز الـ 4"
    },
    targets: [
      {
        id: "t-map-max",
        posPct: { x: 50, y: 17 },
        labelAr: "حروف الفك العلوي (A-D)",
        titleEn: "Maxilla Letter Types A-D",
        descIq: "الحافة العلوية تتصنف بأربعة حروف فقط من A المثالي إلى D فاقد كل الدهاليز والشوكة الأنفية البارزة",
        syncKeywords: ["Type A-D", "Page 13"]
      },
      {
        id: "t-map-man",
        posPct: { x: 50, y: 56 },
        labelAr: "حروف عضلات السفلي (A-E)",
        titleEn: "Mandible Muscle Types A-E",
        descIq: "عضلات الفك السفلي هي الوحيدة اللي عندها 5 حروف وتوصل لـ Type E (انعدام الغشاء المثبت بالكامل)",
        syncKeywords: ["Type A-E", "synthesis"]
      },
      {
        id: "t-map-rom",
        posPct: { x: 78, y: 79 },
        labelAr: "الأرقام الرومانية (عظم وإطباق)",
        titleEn: "Roman Numerals (Height & MM)",
        descIq: "ارتفاع عظم السفلي (I-IV) وعلاقة الفكين (I-III) والتصنيف النهائي الكلي كلها تنكتب بأرقام رومانية",
        syncKeywords: ["Table 1", "Roman"]
      }
    ],
    scenarios: [
      {
        labelAr: "لا تخلط الحروف بالأرقام بالامتحان!",
        badgeEn: "Letters vs Numerals",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.04 },
        highlightTargetId: "t-map-max",
        defaultParam: 30,
        seeIq: "الدائرة المدارية ترتب بذهنك كل رموز المنهج قبل لا تفتح جدول صفحة 14 المزدحم",
        whyIq: "الصفحة 13 بالملف الأصلي كانت فاصلة بيضاء فحولناها لخريطة مراجعة تمنع الخلط بين Type C (عظم) و Type C (عضلات) و Class III",
        tipIq: "احفظها بهالبساطة: شكل علوي A-D | عضلات سفلي A-E | عظم سفلي I-IV | علاقة فكين I-III",
        tipEn: "Maxilla A-D | Mandible muscles A-E | Bone height I-IV | MM Class I-III"
      },
      {
        labelAr: "جاهز لقراءة Table 1 بصفحة 14",
        badgeEn: "Ready for Table 1",
        duration: 8,
        focus: { cx: 0.5, cy: 0.52, scale: 1.18 },
        highlightTargetId: "t-map-man",
        defaultParam: 78,
        seeIq: "الأسهم المدارية توصل المعالم السريرية الأربعة حتى تدخل للجدول الشامل وأنت مسيطر على كل كلمة بيه",
        whyIq: "بس تفرز الرموز بهالطريقة تصير قراءة جدول صفحة 14 واضحة خلال 30 ثانية ليلة الامتحان",
        tipIq: "الفك العلوي حروفه توقف لـ D فقط بينما عضلات الفك السفلي توصل لحرف E",
        tipEn: "Maxilla stops at D while Mandible Muscle attachments extend to E"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const c = toPx(0.5, 0.52);
      h2.drawOrbitPath(ctx, c.x, c.y, w * 0.22, h * 0.26, t, { color: "#2DD4BF", showCursor: true });
      h2.drawFixedGuide(ctx, toPx(0.24, 0.51), toPx(0.76, 0.51), lbl(st, st.paramVal < 50 ? "أرقام رومانية: عظم I-IV وعلاقة I-III" : "حروف: علوي A-D وعضلات A-E"), "#FBBF24", true);
    }
  },

  "p14-t1": {
    topicId: "p14-t1",
    simId: "p14-table1-checklist",
    imageUrl: IMG_CLASS1,
    imageAlt: "Complete Class I edentulous anatomy paired with Table 1 diagnostic checklist verification",
    hudTitleAr: "لوحة التحقق الشاملة لجدول 1 (Table 1) من Class I إلى Class IV",
    hudBadgeEn: "Table 1 Summary",
    supportsXray: false,
    interactiveParam: {
      labelAr: "قراءة أعمدة جدول 1 عموداً بعد عمود",
      minLabel: "عمود Class I",
      maxLabel: "عمود Class IV",
      defaultVal: 18,
      formatReadout: (v) => {
        if (v < 25) return { text: "Class I: >=21 | علوي A | عضلات A/B | علاقة I", tone: "ok" };
        if (v < 50) return { text: "Class II: 16-20 | علوي A/B | عضلات A/B | علاقة I", tone: "warn" };
        if (v < 75) return { text: "Class III: 11-15 | علوي C | عضلات C | علاقة I-III", tone: "warn" };
        return { text: "Class IV: <=10 | علوي D | عضلات D/E | علاقة I-III", tone: "bad" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.25, y: 0.5 },
      p1: { x: 0.75, y: 0.5 },
      handleLabel: "بدل عمود الجدول"
    },
    targets: [
      {
        id: "t-tab-up",
        posPct: { x: 50, y: 29 },
        labelAr: "صف الفك العلوي بالجدول",
        titleEn: "Table 1 Maxilla Row",
        descIq: "بالفك العلوي بالجدول: بـ Class I هي A وبـ II تصير A أو B وبـ III تصير C وبـ IV تصير D",
        syncKeywords: ["Table 1", "Type A", "Type B"]
      },
      {
        id: "t-tab-low",
        posPct: { x: 50, y: 74 },
        labelAr: "صف عظم وعضلات السفلي (22-27)",
        titleEn: "Table 1 Mandible Rows",
        descIq: "الجدول يذكر رقم الأسنان (22-27) بـ Type B و C للعضلات ويكتب بالضبط لـ Type E: no att mucosa and cheek/lip moves tongue",
        syncKeywords: ["21mm", "16-20", "11-15", "10mm"]
      },
      {
        id: "t-tab-mm",
        posPct: { x: 69, y: 45 },
        labelAr: "صف علاقة الفكين والمعدلات",
        titleEn: "Table 1 MM & Modifiers",
        descIq: "لاحظ بجدول 1: علاقة الفكين بـ Class I و II هي Class I فقط أما بـ III و IV فتقبل I أو II أو III",
        syncKeywords: ["Class III", "Class IV", "modifiers"]
      }
    ],
    scenarios: [
      {
        labelAr: "مقارنة أعمدة جدول 1 الأربعة",
        badgeEn: "All 4 Columns",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.04 },
        highlightTargetId: "t-tab-up",
        defaultParam: 15,
        seeIq: "المسار الأخضر يربط صفوف الجدول السريرية الفوق والجوا حتى تتخيل الـ Checklist وإنت تفحص مريض حقيقي بالعيادة",
        whyIq: "جدول 1 بصفحة 14 يجمع كل المحاضرة من صفحة 1 إلى 12 بورقة فحص واحدة تقدر تشيك عليها بالـ Yes",
        tipIq: "نقطة ذهبية: أول فئتين (I و II) تشتركان بعضلات السفلي A/B وعلاقة الفكين Class I فقط",
        tipEn: "Table 1: Class I & II share mandible A/B and MM Class I only"
      },
      {
        labelAr: "أسرار عمود III و IV بجدول 1",
        badgeEn: "Columns III & IV",
        duration: 8,
        focus: { cx: 0.5, cy: 0.56, scale: 1.2 },
        highlightTargetId: "t-tab-mm",
        defaultParam: 85,
        seeIq: "الحلقات الحمراء تلخص الفوارق الحاسمة بين العمود الثالث والرابع من ناحية اللسان والقيء والترقيع العظمي",
        whyIq: "بامتحانات البروسدونتكس دائماً يجيبون خيارات دقيقة من آخر جدول حتى يختبرون اللي قاري الفروقات بين III و IV",
        tipIq: "الـ Gag reflex بالجدول: نشط بدون دواء بـ III ويحتاج دواء بـ IV | اللسان: كبير بـ III ومنكمش بـ IV",
        tipEn: "Table 1 final check: III = large tongue / no aug | IV = retracted tongue / aug"
      }
    ],
    drawOverlay(ctx, w, h, t, st, toPx, h2) {
      const col = st.paramVal < 25 ? "#2DD4BF" : st.paramVal < 75 ? "#FBBF24" : "#F87171";
      const clsStr = st.paramVal < 25 ? "عمود Class I" : st.paramVal < 50 ? "عمود Class II" : st.paramVal < 75 ? "عمود Class III" : "عمود Class IV";
      h2.drawFlowTrack(ctx, [toPx(0.5, 0.29), toPx(0.5, 0.74), toPx(0.69, 0.45)], t, col, { width: 2.5, pulseCount: 2, showTip: true });
      if (st.labelsVisible) {
        h2.drawCanvasPill(ctx, toPx(0.5, 0.16).x, toPx(0.5, 0.16).y, `Table 1 -> ${clsStr}`, col);
      }
    }
  }
};
