import type {
  CityScenario,
  EcoHazard,
  LessonConfig,
  ResourceItem,
  SequenceStep,
  StageId,
  ThreeRScenario,
  ThreeRStrategy,
} from './types';

export const ASSETS = {
  heroExplorer: '/src/assets/images/hero_earth_explorer_1796712138621.jpg',
  guidePortrait: '/src/assets/images/guide_rashid_portrait_1796712142754.jpg',
  ecoNeighborhood: '/src/assets/images/scene_eco_neighborhood_1796712141262.jpg',
  victoryTrophy: '/src/assets/images/victory_planet_trophy_1796712140941.jpg',
} as const;

export const DEFAULT_LESSON_CONFIG: LessonConfig = {
  gameTitle: 'حُماة الكوكب',
  lessonTitle: 'موارد الأرض والحفاظ عليها',
  subject: 'علوم',
  grade: 'الصف السادس الابتدائي',
  teacherName: 'هيثم الشريف',
  schoolName: 'زيد بن عمير الكندي',
  customLogoDataUrl: null,
};

export interface StageMeta {
  id: StageId;
  title: string;
  shortTitle: string;
  mechanicLabel: string;
  objective: string;
  guideIntro: string;
}

export const STAGES_META: StageMeta[] = [
  {
    id: 1,
    title: 'بوابة التصنيف الذكي',
    shortTitle: 'التصنيف',
    mechanicLabel: 'فرز وسحب وإفلات',
    objective: 'صنّف موارد الأرض إلى موارد متجددة وموارد غير متجددة.',
    guideIntro: 'مرحبًا يا بطل! اسحب كل مورد أو انقر عليه لفرزه إلى البوابة الصحيحة.',
  },
  {
    id: 2,
    title: 'مستكشف الأخطاء البيئية',
    shortTitle: 'الاستكشاف',
    mechanicLabel: 'اكتشاف الأخطاء في المشهد',
    objective: 'اكشف الممارسات الخاطئة في الحيّ البيئي وأصلحها فورًا.',
    guideIntro: 'ابحث عن العلامات التحذيرية في الحيّ، وانقر عليها لإصلاح السلوك البيئي الخاطئ!',
  },
  {
    id: 3,
    title: 'معمل التدوير والترشيد',
    shortTitle: 'التدوير',
    mechanicLabel: 'ترتيب خطوات وتطبيق ٣R',
    objective: 'رتّب خطوات دورة التدوير ثم طبّق قواعد الترشيد وإعادة الاستخدام والتدوير.',
    guideIntro: 'لنرتّب خطوات إعادة التدوير بترتيبها العلمي الصحيح، ثم نختار الحل المستدام!',
  },
  {
    id: 4,
    title: 'قرارات المدينة الخضراء',
    shortTitle: 'المحاكاة',
    mechanicLabel: 'محاكاة إدارة الموارد',
    objective: 'اتخذ قرارات علمية ذكية لحفظ التربة والماء والطاقة النظيفة.',
    guideIntro: 'أنت الآن مدير المدينة الخضراء! اختر القرار العلمي الأنسب لرفع مؤشرات الكوكب.',
  },
];

export const STAGE1_RESOURCES: ResourceItem[] = [
  {
    id: 'sun',
    name: 'الطاقة الشمسية',
    subtitle: 'ضوء وحرارة الشمس',
    category: 'renewable',
    icon: 'sun',
    fact: 'الشمس مورد متجدد دائم لا ينفد، ونستخدمها لتوليد كهرباء نظيفة بلا تلوث.',
  },
  {
    id: 'oil',
    name: 'النفط',
    subtitle: 'وقود أحفوري سائل',
    category: 'nonrenewable',
    icon: 'oil',
    fact: 'النفط مورد غير متجدد تكوّن عبر ملايين السنين من بقايا كائنات بحرية دقيقة.',
  },
  {
    id: 'wind',
    name: 'طاقة الرياح',
    subtitle: 'حركة الهواء الطبيعية',
    category: 'renewable',
    icon: 'wind',
    fact: 'الرياح مورد متجدد يُحرّك التوربينات الهوائية لتوليد الكهرباء دون انبعاثات ضارة.',
  },
  {
    id: 'coal',
    name: 'الفحم الحجري',
    subtitle: 'صخر رسوبي عضوي',
    category: 'nonrenewable',
    icon: 'coal',
    fact: 'الفحم الحجري مورد غير متجدد يحتاج إلى ملايين السنين ليتكوّن من بقايا النباتات.',
  },
  {
    id: 'water',
    name: 'المياه الجارية',
    subtitle: 'الأنهار والينابيع',
    category: 'renewable',
    icon: 'water',
    fact: 'الماء مورد متجدد يتجدد باستمرار عبر دورة الماء في الطبيعة، لكنه يحتاج إلى ترشيد.',
  },
  {
    id: 'gas',
    name: 'الغاز الطبيعي',
    subtitle: 'وقود أحفوري غازي',
    category: 'nonrenewable',
    icon: 'gas',
    fact: 'الغاز الطبيعي مورد غير متجدد يُستخرج من باطن الأرض وكمياته محدودة.',
  },
  {
    id: 'trees',
    name: 'الغابات والأشجار',
    subtitle: 'غطاء نباتي طبيعي',
    category: 'renewable',
    icon: 'trees',
    fact: 'الأشجار مورد متجدد يمكن تعويضه بالزراعة، وتحمي التربة وتُنقّي الهواء.',
  },
  {
    id: 'iron',
    name: 'خام الحديد',
    subtitle: 'معدن من باطن الأرض',
    category: 'nonrenewable',
    icon: 'iron',
    fact: 'المعادن مثل الحديد موارد غير متجددة؛ لذا نُعيد تدويرها للحفاظ عليها.',
  },
];

export const STAGE2_HAZARDS: EcoHazard[] = [
  {
    id: 'school-lamps',
    title: 'إنارة الفناء نهارًا',
    problem: 'مصابيح ساحة المدرسة مضاءة بالكامل رغم سطوع الشمس القوي!',
    xPercent: 31,
    yPercent: 46,
    icon: 'lamp',
    options: [
      {
        id: 'turn-off',
        label: 'إطفاء المصابيح نهارًا والاعتماد على ضوء الشمس',
        isCorrect: true,
        feedback: 'أحسنت! ترشيد استهلاك الكهرباء يقلل استنزاف الوقود الأحفوري ويحافظ على الطاقة.',
      },
      {
        id: 'add-more',
        label: 'ترك المصابيح مضاءة طوال اليوم لتزيين الساحة',
        isCorrect: false,
        feedback: 'انتبه! إضاءة المصابيح في وضح النهار تهدر الطاقة الكهربائية دون فائدة.',
      },
    ],
    fixedSummary: 'تم إطفاء المصابيح نهارًا والاستفادة من ضوء الشمس الطبيعي.',
  },
  {
    id: 'garden-faucet',
    title: 'صنبور الحديقة المفتوح',
    problem: 'صنبور المياه في الحديقة يتدفق منه الماء باستمرار ويُهدر على الرصيف.',
    xPercent: 60,
    yPercent: 80,
    icon: 'faucet',
    options: [
      {
        id: 'close-drip',
        label: 'إغلاق الصنبور بإحكام والري بكميات مناسبة صباحًا',
        isCorrect: true,
        feedback: 'ممتاز! إغلاق الصنابير ومنع التسرّب يحفظ المياه العذبة الصالحة للشرب.',
      },
      {
        id: 'leave-open',
        label: 'ترك الماء يجري لتبريد الرصيف في الصيف',
        isCorrect: false,
        feedback: 'هذا يسبّب هدرًا كبيرًا لمورد المياه العذبة الثمين.',
      },
    ],
    fixedSummary: 'أُغلق الصنبور وتم توفير عشرات اللترات من الماء العذب.',
  },
  {
    id: 'river-plastic',
    title: 'نفايات بلاستيكية عند النهر',
    problem: 'تجمّع عبوات بلاستيكية قرب الجسر قد يلوّث مياه النهر والكائنات المائية.',
    xPercent: 51,
    yPercent: 52,
    icon: 'river',
    options: [
      {
        id: 'clean-river',
        label: 'جمع العبوات ونقلها إلى حاوية إعادة تدوير البلاستيك',
        isCorrect: true,
        feedback: 'رائع! حماية الأنهار من النفايات تحافظ على نقاء الماء وسلامة الأسماك.',
      },
      {
        id: 'push-water',
        label: 'دفع العبوات نحو وسط النهر لتختفي بعيدًا',
        isCorrect: false,
        feedback: 'إلقاء البلاستيك في الماء يلوّث النهر ويضر بالكائنات الحية.',
      },
    ],
    fixedSummary: 'أصبحت ضفاف النهر نظيفة والمياه صافية آمنة للكائنات الحية.',
  },
  {
    id: 'hillside-trees',
    title: 'تعرية التربة على المنحدر',
    problem: 'إزالة الأشجار من التلّ المرتفع تجعل التربة الخصبة تنجرف مع الأمطار والرياح.',
    xPercent: 74,
    yPercent: 25,
    icon: 'forest',
    options: [
      {
        id: 'plant-trees',
        label: 'تشجير المنحدر لأن جذور الأشجار تُثبّت التربة',
        isCorrect: true,
        feedback: 'عبقري! جذور النباتات والأشجار تمسك بالتربة وتمنع تعريتها وانجرافها.',
      },
      {
        id: 'cut-more',
        label: 'قطع المزيد من الأشجار لتوسيع المنحدر الترابي',
        isCorrect: false,
        feedback: 'قطع الأشجار يزيد تعرية التربة ويفقد الأرض طبقتها السطحية الخصبة.',
      },
    ],
    fixedSummary: 'تم تشجير التلّ وحماية التربة السطحية الخصبة من التعرية.',
  },
  {
    id: 'recycling-corner',
    title: 'خلط النفايات القابلة للتدوير',
    problem: 'أكياس الورق والزجاج والبلاستيك مبعثرة بجانب حاويات الفرز الملوّنة.',
    xPercent: 20,
    yPercent: 73,
    icon: 'trash',
    options: [
      {
        id: 'sort-bins',
        label: 'فرز الورق والبلاستيك والزجاج في الحاوية المخصّصة لكل نوع',
        isCorrect: true,
        feedback: 'عمل متقن! الفرز من المصدر يُسهّل إعادة التدوير ويقلل حجم النفايات.',
      },
      {
        id: 'burn-waste',
        label: 'حرق جميع النفايات معًا للتخلص منها سريعًا',
        isCorrect: false,
        feedback: 'حرق النفايات يلوّث الهواء بغازات ضارة ويضيع مواد يمكن تدويرها.',
      },
    ],
    fixedSummary: 'تم فرز النفايات بنجاح داخل حاويات التدوير الملوّنة.',
  },
];

export const STAGE3_SEQUENCE_STEPS: SequenceStep[] = [
  {
    id: 'step-clean',
    correctOrder: 3,
    title: 'التنظيف والمعالجة',
    detail: 'تُغسل المواد المفروزة وتُفتّت أو تُصهر في مصنع التدوير.',
    icon: 'recycle-clean',
  },
  {
    id: 'step-sort',
    correctOrder: 1,
    title: 'الفرز من المصدر',
    detail: 'فصل الورق والبلاستيك والمعادن والزجاج في حاويات مخصّصة.',
    icon: 'recycle-sort',
  },
  {
    id: 'step-new',
    correctOrder: 4,
    title: 'التصنيع لمنتج جديد',
    detail: 'تُشكّل المواد المعالجة لتصبح دفاتر أو عبوات جديدة مفيدة.',
    icon: 'recycle-new',
  },
  {
    id: 'step-collect',
    correctOrder: 2,
    title: 'الجمع والنقل',
    detail: 'تجمع الشاحنات المواد المفروزة وتنقلها إلى مركز التدوير.',
    icon: 'recycle-collect',
  },
];

export const THREE_R_LABELS: Record<
  ThreeRStrategy,
  { label: string; subtitle: string; accent: string }
> = {
  reduce: {
    label: 'الترشيد (التقليل)',
    subtitle: 'استهلاك أقل للموارد',
    accent: 'sky',
  },
  reuse: {
    label: 'إعادة الاستخدام',
    subtitle: 'استعمال الشيء أكثر من مرة',
    accent: 'amber',
  },
  recycle: {
    label: 'إعادة التدوير',
    subtitle: 'تصنيع منتج جديد من مواد قديمة',
    accent: 'emerald',
  },
};

export const STAGE3_THREE_R_SCENARIOS: ThreeRScenario[] = [
  {
    id: 'r-bag',
    prompt: 'استخدام حقيبة قماشية قابلة للغسل عند التسوّق بدل الأكياس البلاستيكية.',
    correctStrategy: 'reuse',
    explanation: 'هذه «إعادة استخدام»؛ لأننا نستخدم الحقيبة نفسها مرات عديدة دون رميها.',
  },
  {
    id: 'r-water',
    prompt: 'إغلاق صنبور الماء أثناء تنظيف الأسنان وتقليل زمن الاستحمام.',
    correctStrategy: 'reduce',
    explanation: 'هذا «ترشيد للاستهلاك»؛ لأننا نقلل كمية الماء المستخدمة يوميًا.',
  },
  {
    id: 'r-cans',
    prompt: 'إرسال علب الألمنيوم والورق المستعمل إلى المصنع لصناعة منتجات جديدة.',
    correctStrategy: 'recycle',
    explanation: 'هذه «إعادة تدوير»؛ إذ تُصهر أو تُعالج المواد القديمة لتصبح منتجات جديدة.',
  },
];

export const STAGE4_CITY_SCENARIOS: CityScenario[] = [
  {
    id: 'soil-slope',
    title: 'حماية مزارع المنحدرات الجبلية',
    situation: 'تتعرض تربة المزارع الواقعة على التلال للانجراف عند هطول الأمطار الغزيرة. ما الطريقة العلمية لحفظ التربة؟',
    conceptTag: 'حفظ التربة',
    icon: 'contour',
    options: [
      {
        id: 'terracing',
        title: 'الزراعة بالمصاطب والحراثة الكنتورية',
        description: 'إنشاء مدرّجات وحرث الأرض بخطوط أفقية تبطئ جريان الماء.',
        isOptimal: true,
        impact: { environment: 16, resources: 18, cleanEnergy: 4 },
        feedback: 'اختيار علمي ممتاز! المصاطب والحراثة الكنتورية تبطئ جريان المياه وتحمي التربة من التعرية.',
      },
      {
        id: 'downhill',
        title: 'الحراثة الطولية باتجاه المنحدر',
        description: 'حرث الخطوط من أعلى التل إلى أسفله مباشرة لتسريع تصريف الماء.',
        isOptimal: false,
        impact: { environment: -12, resources: -14, cleanEnergy: 0 },
        feedback: 'الحراثة باتجاه المنحدر تصنع قنوات سريعة تجرف التربة الخصبة مع المطر.',
      },
    ],
  },
  {
    id: 'city-energy',
    title: 'مصدر كهرباء المدرسة والحيّ',
    situation: 'تحتاج المدينة الخضراء إلى محطة كهرباء جديدة تقلل تلوث الهواء وتعتمد على مورد لا ينفد.',
    conceptTag: 'الطاقة البديلة',
    icon: 'solar',
    options: [
      {
        id: 'solar-wind',
        title: 'ألواح الطاقة الشمسية وتوربينات الرياح',
        description: 'توليد كهرباء نظيفة من موارد متجددة متوفرة طوال العام.',
        isOptimal: true,
        impact: { environment: 18, resources: 12, cleanEnergy: 22 },
        feedback: 'رائع! الطاقة الشمسية وطاقة الرياح موارد متجددة ونظيفة تحمي الهواء من الدخان.',
      },
      {
        id: 'coal-plant',
        title: 'محطة تعمل بحرق الفحم الحجري',
        description: 'حرق كميات كبيرة من الفحم لإنتاج الكهرباء يوميًا.',
        isOptimal: false,
        impact: { environment: -16, resources: -12, cleanEnergy: -14 },
        feedback: 'الفحم مورد غير متجدد، وحرقه يطلق غازات ملوثة للهواء تضر بالبيئة.',
      },
    ],
  },
  {
    id: 'smart-irrigation',
    title: 'نظام ريّ الحدائق والمحاصيل',
    situation: 'نريد ريّ حدائق المدينة ومزارعها بأقل فقد للماء بسبب التبخر في الأيام المشمسة.',
    conceptTag: 'حفظ الماء',
    icon: 'drip',
    options: [
      {
        id: 'drip-system',
        title: 'الريّ بالتنقيط المباشر عند الجذور',
        description: 'توصيل قطرات الماء ببطء إلى جذور النباتات مباشرة.',
        isOptimal: true,
        impact: { environment: 12, resources: 20, cleanEnergy: 6 },
        feedback: 'قرار ذكي! الري بالتنقيط يوفّر معظم المياه ويمنع تبخرها وهدرها.',
      },
      {
        id: 'flood-noon',
        title: 'غمر التربة بالماء وقت الظهيرة',
        description: 'رش مساحات واسعة بالماء الغزير تحت أشعة الشمس الحارة.',
        isOptimal: false,
        impact: { environment: -6, resources: -16, cleanEnergy: -2 },
        feedback: 'الري وقت الظهيرة والغمر الزائد يسببان تبخرًا سريعًا وهدرًا للماء العذب.',
      },
    ],
  },
  {
    id: 'wind-erosion',
    title: 'صدّ الرياح عن الحقول المفتوحة',
    situation: 'تهبّ رياح قوية على الحقول المفتوحة وتنقل التربة السطحية الخصبة بعيدًا.',
    conceptTag: 'مصدّات الرياح',
    icon: 'windbreak',
    options: [
      {
        id: 'tree-belt',
        title: 'زراعة مصدّات رياح من الأشجار حول الحقول',
        description: 'صفوف من الأشجار الطويلة تخفف سرعة الرياح وتُثبّت التربة.',
        isOptimal: true,
        impact: { environment: 16, resources: 14, cleanEnergy: 8 },
        feedback: 'إجابة عالم بيئي! مصدّات الرياح والأشرطة المتبادلة تحمي التربة وتنقي الهواء.',
      },
      {
        id: 'clear-all',
        title: 'ترك الحقول مكشوفة دون أشجار محيطة',
        description: 'إزالة النباتات المحيطة بالحقول لتصبح الأرض مكشوفة تمامًا.',
        isOptimal: false,
        impact: { environment: -12, resources: -14, cleanEnergy: -4 },
        feedback: 'الأرض المكشوفة تفقد تربتها السطحية بسرعة بفعل تعرية الرياح.',
      },
    ],
  },
];

export const KEY_SCIENCE_CONCEPTS = [
  {
    title: 'الموارد المتجددة',
    summary: 'موارد تتجدد باستمرار في الطبيعة ولا تنفد بسهولة، مثل الشمس والرياح والماء والأشجار.',
  },
  {
    title: 'الموارد غير المتجددة',
    summary: 'موارد محدودة تحتاج إلى ملايين السنين لتتكون، مثل النفط والفحم الحجري والغاز الطبيعي والمعادن.',
  },
  {
    title: 'طرق حفظ التربة',
    summary: 'تشمل الحراثة الكنتورية، والمصاطب، والأشرطة المتبادلة، وزراعة مصدّات الرياح لمنع التعرية.',
  },
  {
    title: 'قواعد المحافظة الثلاثية',
    summary: 'الترشيد (تقليل الاستهلاك)، وإعادة الاستخدام، وإعادة التدوير لحماية موارد الأرض.',
  },
];
